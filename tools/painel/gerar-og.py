"""Gera <slug>/og.png (1200x630) de cada painel: marca Owen (coruja) + nome do prospect.
Sem logo do prospect. Uso:  python tools/painel/gerar-og.py [slug ...]
Requer Pillow. Fontes: Segoe UI / Georgia do Windows, com Arial como reserva."""
import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

TOOLS = Path(__file__).resolve().parent
REPO = TOOLS.parent.parent
W, H = 1200, 630
BG_TOP, BG_BOTTOM = (11, 58, 45), (6, 35, 29)   # verdes do site (#06231d)
LIME, CREAM, MUTED = (227, 239, 38), (235, 230, 220), (167, 190, 180)
FONTS = Path("C:/Windows/Fonts")


def font(names, size):
    for name in names:
        try:
            return ImageFont.truetype(str(FONTS / name), size)
        except OSError:
            continue
    return ImageFont.load_default()


BOLD = ["segoeuib.ttf", "arialbd.ttf"]
SEMI = ["segoeuisl.ttf", "segoeui.ttf", "arial.ttf"]
SERIF = ["georgiab.ttf", "georgia.ttf", "arialbd.ttf"]


def wrap(draw, text, fnt, max_width):
    lines, line = [], ""
    for word in text.split():
        test = (line + " " + word).strip()
        if draw.textlength(test, font=fnt) <= max_width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def background():
    img = Image.new("RGB", (W, H))
    px = img.load()
    for y in range(H):
        t = y / (H - 1)
        row = tuple(round(BG_TOP[i] + (BG_BOTTOM[i] - BG_TOP[i]) * t) for i in range(3))
        for x in range(W):
            px[x, y] = row
    return img


def render(name, out_path):
    img = background()
    owl = Image.open(REPO / "owl-know.png").convert("RGBA")
    scale = 700 / owl.height
    owl = owl.resize((round(owl.width * scale), 700), Image.LANCZOS)
    img.paste(owl, (W - owl.width + 20, H - 700 + 70), owl)

    d = ImageDraw.Draw(img)
    left, max_w = 80, 560
    d.text((left, 70), "OWEN", font=font(BOLD, 34), fill=LIME)
    d.text((left, 118), "Plano de dezembro", font=font(SEMI, 30), fill=MUTED)

    size = 82
    while True:
        fnt = font(SERIF, size)
        lines = wrap(d, name, fnt, max_w)
        if len(lines) <= 3 and all(d.textlength(l, font=fnt) <= max_w for l in lines):
            break
        size -= 4
    line_h = round(size * 1.12)
    y = 185
    for line in lines:
        d.text((left, y), line, font=fnt, fill=CREAM)
        y += line_h
    d.text((left, y + 26), "30 nov a 31 dez 2026", font=font(BOLD, 28), fill=LIME)
    d.text((left, H - 70), "Pautas propostas para revisão", font=font(SEMI, 26), fill=MUTED)

    out_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(out_path, "PNG", optimize=True)


def main():
    wanted = set(sys.argv[1:])
    count = 0
    for file in sorted((TOOLS / "dados").glob("*.json")):
        data = json.loads(file.read_text(encoding="utf-8-sig"))
        if wanted and data["slug"] not in wanted:
            continue
        render(data["name"], REPO / data["slug"] / "og.png")
        count += 1
    print(f"{count} og.png gerados")


if __name__ == "__main__":
    main()
