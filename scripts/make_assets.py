"""마스코트 이미지로 webp/OG/파비콘 생성."""
from PIL import Image

im = Image.open("assets/images/mascot.png").convert("RGB")
w, h = im.size
print(w, h)
for s in (640, 1280):
    im.resize((s, round(s * h / w)), Image.LANCZOS).save(f"assets/images/mascot-{s}.webp", quality=85)
im.resize((1200, round(1200 * h / w))).save("assets/images/og.png")
im.crop((150, 40, 950, 840)).resize((96, 96), Image.LANCZOS).save("assets/icons/favicon.png")
