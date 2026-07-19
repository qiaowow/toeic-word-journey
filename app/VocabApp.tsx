"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { buildSession, calculateStreak, createProgress, localDateKey, scheduleReview } from "./scheduler";
import { tierLabels, topics, vocabulary } from "./vocabulary";

type Tab = "today" | "study" | "library" | "profile";
type Rating = "again" | "hard" | "good" | "easy";
type Progress = ReturnType<typeof createProgress>;
type ProgressMap = Record<string, Progress>;
type StudyHistory = Record<string, { studied: number; newWords: number }>;
type Settings = { dailyGoal: 10 | 20 | 30; sound: boolean };
type Word = (typeof vocabulary)[number];

const KEYS = {
  progress: "toeic-word-journey:v1:progress",
  settings: "toeic-word-journey:v1:settings",
  history: "toeic-word-journey:v1:history",
  favorites: "toeic-word-journey:v1:favorites",
};

const defaultSettings: Settings = { dailyGoal: 20, sound: true };

function safeLoad<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function save(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing can block storage. The current session still works.
  }
}

function tierClass(tier: string) {
  return tier === "foundation" ? "tier-foundation" : tier === "core" ? "tier-core" : "tier-stretch";
}

function masteryLabel(progress?: Progress) {
  if (!progress || progress.status === "new") return "未学习";
  if (progress.status === "mastered") return "已掌握";
  return "学习中";
}

function SpeakerIcon() {
  return <span aria-hidden="true" className="speaker-glyph">))</span>;
}

export default function VocabApp() {
  const [activeTab, setActiveTab] = useState<Tab>("today");
  const [progressMap, setProgressMap] = useState<ProgressMap>({});
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [history, setHistory] = useState<StudyHistory>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [session, setSession] = useState<Word[]>([]);
  const [sessionIndex, setSessionIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [sessionDone, setSessionDone] = useState(false);
  const [query, setQuery] = useState("");
  const [topicFilter, setTopicFilter] = useState("all");
  const [tierFilter, setTierFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedWord, setSelectedWord] = useState<Word | null>(null);
  const [mounted, setMounted] = useState(false);
  const [toast, setToast] = useState("");
  const [voicesReady, setVoicesReady] = useState(true);
  const [installPrompt, setInstallPrompt] = useState<Event | null>(null);
  const [showInstallHelp, setShowInstallHelp] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [updateReady, setUpdateReady] = useState(false);

  useEffect(() => {
    const requestedTab = new URLSearchParams(window.location.search).get("tab");
    if (requestedTab === "study" || requestedTab === "library") setActiveTab(requestedTab);
    setProgressMap(safeLoad(KEYS.progress, {}));
    setSettings(safeLoad(KEYS.settings, defaultSettings));
    setHistory(safeLoad(KEYS.history, {}));
    setFavorites(safeLoad(KEYS.favorites, []));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    save(KEYS.progress, progressMap);
  }, [mounted, progressMap]);
  useEffect(() => {
    if (!mounted) return;
    save(KEYS.settings, settings);
  }, [mounted, settings]);
  useEffect(() => {
    if (!mounted) return;
    save(KEYS.history, history);
  }, [mounted, history]);
  useEffect(() => {
    if (!mounted) return;
    save(KEYS.favorites, favorites);
  }, [mounted, favorites]);

  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const baseUrl = new URL("./", document.baseURI);
    const serviceWorkerUrl = new URL("sw.js", baseUrl);
    navigator.serviceWorker.register(serviceWorkerUrl.pathname, { scope: baseUrl.pathname }).then((registration) => {
      if (registration.waiting) setUpdateReady(true);
      registration.addEventListener("updatefound", () => {
        registration.installing?.addEventListener("statechange", () => {
          if (registration.waiting && navigator.serviceWorker.controller) setUpdateReady(true);
        });
      });
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const onInstall = (event: Event) => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener("beforeinstallprompt", onInstall);
    return () => window.removeEventListener("beforeinstallprompt", onInstall);
  }, []);

  useEffect(() => {
    if (!("speechSynthesis" in window)) {
      setVoicesReady(false);
      return;
    }
    const check = () => setVoicesReady(window.speechSynthesis.getVoices().some((voice) => voice.lang.startsWith("en")));
    check();
    window.speechSynthesis.addEventListener("voiceschanged", check);
    return () => window.speechSynthesis.removeEventListener("voiceschanged", check);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 2200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const now = new Date();
  const todayKey = localDateKey(now);
  const today = history[todayKey] ?? { studied: 0, newWords: 0 };
  const dueCount = useMemo(
    () => vocabulary.filter((word) => {
      const progress = progressMap[word.id];
      return progress && progress.status !== "new" && new Date(progress.dueAt).getTime() <= Date.now();
    }).length,
    [progressMap],
  );
  const learnedCount = Object.values(progressMap).filter((item) => item.status !== "new").length;
  const masteredCount = Object.values(progressMap).filter((item) => item.status === "mastered").length;
  const mastery = learnedCount ? Math.round((masteredCount / learnedCount) * 100) : 0;
  const streak = calculateStreak(history, now);
  const goalProgress = Math.min(100, Math.round((today.newWords / settings.dailyGoal) * 100));

  const speak = useCallback((word: string) => {
    if (!settings.sound || !voicesReady || !("speechSynthesis" in window)) {
      setToast("当前设备没有可用的英文语音");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(word);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    const voice = window.speechSynthesis.getVoices().find((item) => item.lang === "en-US")
      ?? window.speechSynthesis.getVoices().find((item) => item.lang.startsWith("en"));
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  }, [settings.sound, voicesReady]);

  const startSession = useCallback(() => {
    const next = buildSession(vocabulary, progressMap, settings.dailyGoal, history, new Date(), 10) as Word[];
    if (!next.length) {
      setToast("今日新词已完成，暂时没有到期复习");
      setActiveTab("today");
      return;
    }
    setSession(next);
    setSessionIndex(0);
    setRevealed(false);
    setSessionDone(false);
    setActiveTab("study");
  }, [history, progressMap, settings.dailyGoal]);

  const rateWord = (rating: Rating) => {
    const word = session[sessionIndex];
    if (!word) return;
    const existing = progressMap[word.id] ?? createProgress(word.id);
    const wasNew = existing.status === "new";
    const updated = scheduleReview(existing, rating, new Date()) as Progress;
    setProgressMap((current) => {
      const next = { ...current, [word.id]: updated };
      save(KEYS.progress, next);
      return next;
    });
    setHistory((current) => {
      const value = current[todayKey] ?? { studied: 0, newWords: 0 };
      const next = {
        ...current,
        [todayKey]: { studied: value.studied + 1, newWords: value.newWords + (wasNew ? 1 : 0) },
      };
      save(KEYS.history, next);
      return next;
    });
    if (sessionIndex >= session.length - 1) {
      setSessionDone(true);
      setRevealed(false);
    } else {
      setSessionIndex((index) => index + 1);
      setRevealed(false);
    }
  };

  const toggleFavorite = (id: string) => {
    setFavorites((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      save(KEYS.favorites, next);
      return next;
    });
  };

  const updateSettings = (next: Settings) => {
    setSettings(next);
    save(KEYS.settings, next);
  };

  const filteredWords = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return vocabulary.filter((word) => {
      const matchesQuery = !normalized
        || word.word.toLowerCase().includes(normalized)
        || word.senses.some((sense) => sense.meaningZh.includes(query.trim()));
      const matchesTopic = topicFilter === "all" || word.topic === topicFilter;
      const matchesTier = tierFilter === "all" || word.tier === tierFilter;
      const status = masteryLabel(progressMap[word.id]);
      const matchesStatus = statusFilter === "all"
        || (statusFilter === "favorite" && favorites.includes(word.id))
        || (statusFilter === "new" && status === "未学习")
        || (statusFilter === "learning" && status === "学习中")
        || (statusFilter === "mastered" && status === "已掌握");
      return matchesQuery && matchesTopic && matchesTier && matchesStatus;
    });
  }, [favorites, progressMap, query, statusFilter, tierFilter, topicFilter]);

  const currentWord = session[sessionIndex];
  const currentProgress = currentWord ? progressMap[currentWord.id] : undefined;

  const installApp = async () => {
    if (installPrompt && "prompt" in installPrompt) {
      await (installPrompt as Event & { prompt: () => Promise<void> }).prompt();
      setInstallPrompt(null);
    } else {
      setShowInstallHelp(true);
    }
  };

  const resetProgress = () => {
    setProgressMap({});
    setHistory({});
    setFavorites([]);
    save(KEYS.progress, {});
    save(KEYS.history, {});
    save(KEYS.favorites, []);
    setSession([]);
    setSessionDone(false);
    setShowResetConfirm(false);
    setToast("学习记录已清空");
  };

  const renderToday = () => (
    <section className="view today-view" aria-labelledby="today-title">
      <header className="topbar">
        <div>
          <p className="eyebrow">TOEIC WORD JOURNEY</p>
          <h1 id="today-title">今天，向 800 分靠近一点</h1>
        </div>
        <button className="profile-dot" aria-label="打开我的设置" onClick={() => setActiveTab("profile")}>航</button>
      </header>

      <article className="hero-card">
        <div className="hero-copy">
          <span className="soft-pill">DAY {Math.max(1, streak)}</span>
          <h2>{today.newWords >= settings.dailyGoal ? "今日目标已完成" : "用 10 分钟，记住下一组词"}</h2>
          <p>{dueCount ? `有 ${dueCount} 个词等待复习，先把记忆接上。` : `先复习，再学习新词；每天 ${settings.dailyGoal} 个刚刚好。`}</p>
          <button className="primary-button" onClick={startSession} data-testid="continue-study">
            {dueCount ? "开始复习" : "继续学习"}<span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="progress-orbit" style={{ "--progress": `${goalProgress * 3.6}deg` } as React.CSSProperties}>
          <div className="progress-core">
            <strong>{today.newWords}</strong>
            <span>/ {settings.dailyGoal} 新词</span>
          </div>
        </div>
      </article>

      <div className="section-heading">
        <div><p className="eyebrow">TODAY</p><h2>今日概览</h2></div>
        <span className="date-chip">{new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric", weekday: "short" }).format(now)}</span>
      </div>
      <div className="stat-grid">
        <article className="stat-card mint"><span className="stat-icon">复</span><strong>{dueCount}</strong><p>待复习</p></article>
        <article className="stat-card blue"><span className="stat-icon">焰</span><strong>{streak}</strong><p>连续天数</p></article>
        <article className="stat-card sand"><span className="stat-icon">准</span><strong>{mastery}%</strong><p>掌握率</p></article>
      </div>

      <div className="section-heading compact">
        <div><p className="eyebrow">SCENARIOS</p><h2>从真实商务场景记忆</h2></div>
        <button className="text-button" onClick={() => setActiveTab("library")}>全部 30 类</button>
      </div>
      <div className="topic-strip" aria-label="热门学习场景">
        {topics.slice(0, 6).map((topic, index) => {
          const count = vocabulary.filter((word) => word.topic === topic.id && progressMap[word.id] && progressMap[word.id].status !== "new").length;
          return (
            <button key={topic.id} className="topic-card" onClick={() => { setTopicFilter(topic.id); setActiveTab("library"); }}>
              <span className={`topic-number tone-${index + 1}`}>{String(index + 1).padStart(2, "0")}</span>
              <strong>{topic.name}</strong>
              <small>{count} / 20 已学习</small>
              <span className="mini-track"><i style={{ width: `${count * 5}%` }} /></span>
            </button>
          );
        })}
      </div>

      <aside className="trust-note">
        <span aria-hidden="true">i</span>
        <p><strong>关于词库</strong> 600 个词按 TOEIC 常见职场场景原创整理，并非 ETS 官方频率排名，也不复制商业词书。</p>
      </aside>
    </section>
  );

  const renderStudy = () => {
    if (sessionDone) {
      return (
        <section className="view centered-view" aria-live="polite">
          <div className="completion-mark">10</div>
          <p className="eyebrow">SESSION COMPLETE</p>
          <h1>这一组，已经记下来了</h1>
          <p className="muted-copy">你完成了 {session.length} 个词。记忆会在合适的时间再次出现。</p>
          <button className="primary-button wide" onClick={() => { setSessionDone(false); startSession(); }}>再学一组</button>
          <button className="secondary-button wide" onClick={() => setActiveTab("today")}>返回今日</button>
        </section>
      );
    }
    if (!currentWord) {
      return (
        <section className="view empty-study">
          <span className="empty-symbol">Aa</span>
          <p className="eyebrow">SPACED REVIEW</p>
          <h1>从一组 10 个词开始</h1>
          <p>到期词优先，新词随后补上。每次评分都会决定它何时再次出现。</p>
          <button className="primary-button" onClick={startSession}>开始学习</button>
        </section>
      );
    }
    return (
      <section className="study-shell" aria-label="单词学习">
        <header className="study-header">
          <button className="icon-button" aria-label="退出本组学习" onClick={() => setActiveTab("today")}>×</button>
          <div className="session-progress"><i style={{ width: `${((sessionIndex + (revealed ? 0.6 : 0)) / session.length) * 100}%` }} /></div>
          <span>{sessionIndex + 1}/{session.length}</span>
        </header>
        <div className="card-stage">
          <article
            className={`flashcard ${revealed ? "revealed" : ""}`}
            onClick={() => setRevealed(true)}
            onKeyDown={(event) => { if ((event.key === "Enter" || event.key === " ") && !revealed) setRevealed(true); }}
            role="button"
            tabIndex={0}
            aria-label={revealed ? `${currentWord.word} 的释义` : `显示 ${currentWord.word} 的释义`}
            data-testid="flashcard"
          >
            <div className="word-meta">
              <span className={`tier-badge ${tierClass(currentWord.tier)}`}>{tierLabels[currentWord.tier as keyof typeof tierLabels]}</span>
              <button
                className={`favorite-button ${favorites.includes(currentWord.id) ? "active" : ""}`}
                aria-label={favorites.includes(currentWord.id) ? "取消收藏" : "收藏单词"}
                onClick={(event) => { event.stopPropagation(); toggleFavorite(currentWord.id); }}
              >☆</button>
            </div>
            <div className="word-face">
              <p className="topic-caption">{currentWord.topicName}</p>
              <h1>{currentWord.word}</h1>
              <div className="phonetic-row">
                <span>{currentWord.phonetic}</span>
                <button
                  className="sound-button"
                  aria-label={`播放 ${currentWord.word} 的发音`}
                  disabled={!settings.sound || !voicesReady}
                  onClick={(event) => { event.stopPropagation(); speak(currentWord.word); }}
                ><SpeakerIcon /></button>
              </div>
              {!revealed && <p className="reveal-hint">轻点卡片查看释义</p>}
            </div>
            {revealed && (
              <div className="answer-face" data-testid="card-answer">
                <div className="meaning-row"><span>{currentWord.senses[0].pos}</span><strong>{currentWord.senses[0].meaningZh}</strong></div>
                <div className="collocation-box"><small>高频搭配</small><strong>{currentWord.collocations[0].en}</strong><span>{currentWord.collocations[0].zh}</span></div>
                <blockquote><p>{currentWord.exampleEn}</p><footer>{currentWord.exampleZh}</footer></blockquote>
              </div>
            )}
          </article>
        </div>
        {revealed ? (
          <div className="rating-area" aria-label="记忆评分">
            <p>你对这个词记得怎么样？</p>
            <div className="rating-grid">
              <button className="rating again" onClick={() => rateWord("again")}><strong>忘记</strong><span>10 分钟</span></button>
              <button className="rating hard" onClick={() => rateWord("hard")}><strong>模糊</strong><span>{Math.max(1, Math.round((currentProgress?.intervalDays || 1) * 1.2))} 天</span></button>
              <button className="rating good" onClick={() => rateWord("good")}><strong>记得</strong><span>{currentProgress?.repetitions === 1 ? 3 : 1} 天</span></button>
              <button className="rating easy" onClick={() => rateWord("easy")}><strong>熟练</strong><span>4 天+</span></button>
            </div>
          </div>
        ) : (
          <button className="reveal-button" onClick={() => setRevealed(true)}>查看答案</button>
        )}
      </section>
    );
  };

  const renderLibrary = () => (
    <section className="view library-view">
      <header className="page-header">
        <p className="eyebrow">VOCABULARY LIBRARY</p>
        <h1>600 个核心词，按场景逐个掌握</h1>
        <p>搜索英文或中文，也可以按场景、难度与掌握状态筛选。</p>
      </header>
      <label className="search-box">
        <span aria-hidden="true">⌕</span>
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="搜索单词或中文释义" aria-label="搜索词库" />
        {query && <button aria-label="清空搜索" onClick={() => setQuery("")}>×</button>}
      </label>
      <div className="filter-grid">
        <label>场景<select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option value="all">全部 30 类</option>{topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.name}</option>)}</select></label>
        <label>难度<select value={tierFilter} onChange={(event) => setTierFilter(event.target.value)}><option value="all">全部难度</option><option value="foundation">基础</option><option value="core">核心</option><option value="stretch">进阶</option></select></label>
        <label>状态<select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option value="all">全部状态</option><option value="new">未学习</option><option value="learning">学习中</option><option value="mastered">已掌握</option><option value="favorite">已收藏</option></select></label>
      </div>
      <div className="result-heading"><strong>{filteredWords.length} 个词</strong><span>点击词条查看详情</span></div>
      <div className="word-list">
        {filteredWords.slice(0, 120).map((word) => (
          <article className="word-row" key={word.id}>
            <button className="word-main" onClick={() => setSelectedWord(word)}>
              <span className="rank">{String(word.rank).padStart(3, "0")}</span>
              <span className="word-copy"><strong>{word.word}</strong><small>{word.phonetic} · {word.senses[0].pos}</small></span>
              <span className="word-meaning">{word.senses[0].meaningZh}<small>{word.topicName}</small></span>
              <span className={`status-dot ${progressMap[word.id]?.status ?? "new"}`} aria-label={masteryLabel(progressMap[word.id])} />
            </button>
            <button className={`favorite-button row-favorite ${favorites.includes(word.id) ? "active" : ""}`} aria-label={favorites.includes(word.id) ? `取消收藏 ${word.word}` : `收藏 ${word.word}`} onClick={() => toggleFavorite(word.id)}>☆</button>
          </article>
        ))}
      </div>
      {filteredWords.length > 120 && <p className="list-note">当前显示前 120 条，请继续缩小搜索范围。</p>}
      {!filteredWords.length && <div className="empty-results"><span>⌕</span><strong>没有找到匹配的词</strong><p>试试清空筛选或换一个关键词。</p></div>}
    </section>
  );

  const renderProfile = () => (
    <section className="view profile-view">
      <header className="profile-hero">
        <div className="profile-monogram">航</div>
        <div><p className="eyebrow">YOUR JOURNEY</p><h1>我的学习</h1><p>记录只保存在当前设备，不上传云端。</p></div>
      </header>
      <div className="profile-stats">
        <div><strong>{learnedCount}</strong><span>已学习</span></div>
        <div><strong>{favorites.length}</strong><span>已收藏</span></div>
        <div><strong>{streak}</strong><span>连续天</span></div>
      </div>
      <section className="settings-card">
        <div className="settings-title"><p className="eyebrow">DAILY PLAN</p><h2>每日新词量</h2></div>
        <div className="segmented-control" role="group" aria-label="每日新词量">
          {[10, 20, 30].map((goal) => <button key={goal} aria-pressed={settings.dailyGoal === goal} className={settings.dailyGoal === goal ? "active" : ""} onClick={() => updateSettings({ ...settings, dailyGoal: goal as 10 | 20 | 30 })}>{goal}<small>词</small></button>)}
        </div>
        <label className="setting-row">
          <span><strong>英文发音</strong><small>{voicesReady ? "使用设备上的 en-US 语音" : "未检测到可用英文语音"}</small></span>
          <input type="checkbox" checked={settings.sound} disabled={!voicesReady} onChange={(event) => updateSettings({ ...settings, sound: event.target.checked })} />
        </label>
        <button className="setting-row button-row" onClick={installApp}>
          <span><strong>添加到主屏幕</strong><small>像 App 一样打开，也支持离线复习</small></span><span aria-hidden="true">→</span>
        </button>
      </section>
      <section className="settings-card slim">
        <div className="setting-row"><span><strong>词库版本</strong><small>TOEIC 核心词汇 · 600 词</small></span><span className="version-pill">v1</span></div>
        <button className="setting-row button-row danger" onClick={() => setShowResetConfirm(true)}><span><strong>重置学习记录</strong><small>清空进度、收藏与连续学习天数</small></span><span aria-hidden="true">×</span></button>
      </section>
      <p className="privacy-note">本应用不需要账号，不收集个人信息。清除浏览器数据会同时清除学习记录。</p>
    </section>
  );

  return (
    <main className={`app-shell tab-${activeTab}${activeTab === "study" && currentWord && !sessionDone ? " is-study-session" : ""}`}>
      <div className="ambient-shape shape-one" aria-hidden="true" />
      <div className="ambient-shape shape-two" aria-hidden="true" />
      <div className="content-shell">
        {activeTab === "today" && renderToday()}
        {activeTab === "study" && renderStudy()}
        {activeTab === "library" && renderLibrary()}
        {activeTab === "profile" && renderProfile()}
      </div>

      <nav className="bottom-nav" aria-label="主导航">
        {[
          ["today", "今", "今日"], ["study", "学", "学习"], ["library", "词", "词库"], ["profile", "我", "我的"],
        ].map(([tab, icon, label]) => (
          <button key={tab} data-testid={`nav-${tab}`} className={activeTab === tab ? "active" : ""} aria-current={activeTab === tab ? "page" : undefined} onClick={() => setActiveTab(tab as Tab)}>
            <span>{icon}</span><small>{label}</small>
          </button>
        ))}
      </nav>

      {selectedWord && (
        <div className="modal-backdrop" role="presentation" onClick={() => setSelectedWord(null)}>
          <article className="word-modal" role="dialog" aria-modal="true" aria-labelledby="word-detail-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="关闭单词详情" onClick={() => setSelectedWord(null)}>×</button>
            <span className={`tier-badge ${tierClass(selectedWord.tier)}`}>{tierLabels[selectedWord.tier as keyof typeof tierLabels]} · {selectedWord.topicName}</span>
            <h2 id="word-detail-title">{selectedWord.word}</h2>
            <div className="modal-pronunciation"><span>{selectedWord.phonetic}</span><button className="sound-button" onClick={() => speak(selectedWord.word)} aria-label={`播放 ${selectedWord.word} 的发音`}><SpeakerIcon /></button></div>
            <p className="modal-meaning"><small>{selectedWord.senses[0].pos}</small>{selectedWord.senses[0].meaningZh}</p>
            <div className="collocation-box"><small>高频搭配</small><strong>{selectedWord.collocations[0].en}</strong><span>{selectedWord.collocations[0].zh}</span></div>
            <blockquote><p>{selectedWord.exampleEn}</p><footer>{selectedWord.exampleZh}</footer></blockquote>
            <button className="secondary-button wide" onClick={() => toggleFavorite(selectedWord.id)}>{favorites.includes(selectedWord.id) ? "★ 已收藏" : "☆ 收藏这个词"}</button>
          </article>
        </div>
      )}

      {showInstallHelp && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowInstallHelp(false)}>
          <article className="install-modal" role="dialog" aria-modal="true" aria-labelledby="install-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="关闭安装说明" onClick={() => setShowInstallHelp(false)}>×</button>
            <span className="install-icon">航</span><h2 id="install-title">把词航放到主屏幕</h2>
            <ol><li><strong>iPhone / iPad</strong><span>在 Safari 点“分享”，选择“添加到主屏幕”。</span></li><li><strong>Android</strong><span>在浏览器菜单中选择“安装应用”或“添加到主屏幕”。</span></li></ol>
            <button className="primary-button wide" onClick={() => setShowInstallHelp(false)}>知道了</button>
          </article>
        </div>
      )}

      {showResetConfirm && (
        <div className="modal-backdrop" role="presentation" onClick={() => setShowResetConfirm(false)}>
          <article className="install-modal reset-modal" role="dialog" aria-modal="true" aria-labelledby="reset-title" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" aria-label="取消重置" onClick={() => setShowResetConfirm(false)}>×</button>
            <span className="reset-icon">!</span>
            <h2 id="reset-title">清空全部学习记录？</h2>
            <p>进度、收藏和连续学习天数都会被清除，此操作无法撤销。</p>
            <button className="danger-button wide" onClick={resetProgress}>确认清空</button>
            <button className="secondary-button wide" onClick={() => setShowResetConfirm(false)}>保留记录</button>
          </article>
        </div>
      )}

      {updateReady && <aside className="update-banner"><span>词库有新版本</span><button onClick={() => window.location.reload()}>立即刷新</button></aside>}
      {toast && <div className="toast" role="status">{toast}</div>}
    </main>
  );
}
