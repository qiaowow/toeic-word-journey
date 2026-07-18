from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]

def font(size: int):
    for candidate in (
        Path("C:/Windows/Fonts/msyhbd.ttc"),
        Path("C:/Windows/Fonts/msyh.ttc"),
        Path("C:/Windows/Fonts/simhei.ttf"),
    ):
        if candidate.exists():
            return ImageFont.truetype(str(candidate), size)
    return ImageFont.load_default()

def create_icon(size: int):
    image = Image.new("RGB", (size, size), "#173b5f")
    pixels = image.load()
    for y in range(size):
        for x in range(size):
            t = (x + y) / (size * 2)
            pixels[x, y] = (
                int(23 + 18 * t),
                int(59 + 51 * t),
                int(95 + 29 * t),
            )
    draw = ImageDraw.Draw(image)
    pad = int(size * 0.16)
    draw.rounded_rectangle(
        (pad, pad, size - pad, size - pad),
        radius=int(size * 0.19),
        fill="#f7f4ec",
    )
    accent = int(size * 0.055)
    draw.rounded_rectangle(
        (pad, size - pad - accent, size - pad, size - pad),
        radius=accent // 2,
        fill="#62c3a5",
    )
    label = "航"
    label_font = font(int(size * 0.38))
    box = draw.textbbox((0, 0), label, font=label_font)
    width, height = box[2] - box[0], box[3] - box[1]
    draw.text(
        ((size - width) / 2, (size - height) / 2 - size * 0.035),
        label,
        font=label_font,
        fill="#173b5f",
    )
    image.save(ROOT / "public" / f"icon-{size}.png", optimize=True)

for icon_size in (192, 512):
    create_icon(icon_size)

