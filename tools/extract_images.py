"""
IMMAGINI – estrae le illustrazioni dai PDF dell'avventura e compone gli sfondi delle scene.

    python tools/extract_images.py <starter.pdf> <enhanced.pdf>

Richiede PyMuPDF e Pillow. Scrive in assets/ (art, token, scene e miniature in WebP).
Le immagini sono © Felix Isaacs / Mythworks: restano per uso personale nel proprio Foundry
e non vanno ridistribuite (vedi README).
"""
import io
import sys
from pathlib import Path

import pymupdf
from PIL import Image, ImageDraw, ImageFilter, ImageFont

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "assets"
FONT = "C:/Windows/Fonts/BOOKOSB.TTF"

# (pdf, xref immagine) individuati con un inventario delle immagini dei due PDF
ART = {
    "hanging-manor": ("starter", 1261),
    "pinwolf": ("starter", 27),
    "librico-ray": ("starter", 78),
    "jackalbone-marauder": ("starter", 87),
    "jackalbone-raider": ("enhanced", 2318),
    "spielographer": ("enhanced", 140),
    "still-life-charts": ("starter", 51),
    "still-life-lantern": ("enhanced", 63),
    # acquerelli usati come fondali delle scene composte
    "wash-yellow": ("starter", 4),
    "wash-blue": ("starter", 76),
    "wash-orange": ("enhanced", 68),
    "wash-purple": ("enhanced", 136),
}


def extract(doc, xref):
    """Immagine con la sua maschera alfa (soft mask) applicata."""
    smask = next((im[1] for page in doc for im in page.get_images(full=True) if im[0] == xref), 0)
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n - pix.alpha > 3:
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    if smask:
        pix = pymupdf.Pixmap(pix, pymupdf.Pixmap(doc, smask))
    return Image.open(io.BytesIO(pix.tobytes("png"))).convert("RGBA")


def trim(img):
    """Ritaglia i bordi completamente trasparenti."""
    box = img.getchannel("A").point(lambda a: 255 if a > 8 else 0).getbbox()
    return img.crop(box) if box else img


def save(img, path, max_side=None, quality=86):
    path.parent.mkdir(parents=True, exist_ok=True)
    if max_side and max(img.size) > max_side:
        img = img.copy()
        img.thumbnail((max_side, max_side), Image.LANCZOS)
    img.save(path, "WEBP", quality=quality, method=6)
    return img


def token(img, size=512):
    """Token quadrato trasparente con l'illustrazione centrata."""
    art = trim(img)
    art.thumbnail((int(size * 0.94), int(size * 0.94)), Image.LANCZOS)
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    canvas.alpha_composite(art, ((size - art.width) // 2, (size - art.height) // 2))
    return canvas


def scene_card(title, subtitle, wash, feature=None, size=(2400, 1600), base=(26, 32, 28)):
    """Fondale per scene "a teatro della mente": acquerello, illustrazione e titolo."""
    w, h = size
    bg = Image.new("RGBA", size, base + (255,))
    wash = wash.copy().resize(size, Image.LANCZOS)
    wash.putalpha(wash.getchannel("A").point(lambda a: int(a * 0.85)))
    bg.alpha_composite(wash)
    # vignettatura per leggibilità
    vignette = Image.new("L", size, 0)
    ImageDraw.Draw(vignette).ellipse((-w * 0.2, -h * 0.25, w * 1.2, h * 1.25), fill=255)
    vignette = vignette.filter(ImageFilter.GaussianBlur(160))
    dark = Image.new("RGBA", size, (10, 14, 12, 255))
    bg = Image.composite(bg, dark, vignette)
    if feature is not None:
        art = trim(feature)
        art.thumbnail((int(w * 0.55), int(h * 0.55)), Image.LANCZOS)
        shadow = Image.new("RGBA", art.size, (0, 0, 0, 0))
        shadow.putalpha(art.getchannel("A").filter(ImageFilter.GaussianBlur(18)).point(lambda a: int(a * 0.6)))
        x, y = (w - art.width) // 2, int(h * 0.40) - art.height // 2
        bg.alpha_composite(shadow, (x + 14, y + 22))
        bg.alpha_composite(art, (x, y))
    draw = ImageDraw.Draw(bg)
    big, small = ImageFont.truetype(FONT, 150), ImageFont.truetype(FONT, 56)
    for text, font, yy, fill in ((title, big, h * 0.76, (244, 236, 214)), (subtitle, small, h * 0.88, (214, 222, 196))):
        tw = draw.textlength(text, font=font)
        draw.text(((w - tw) / 2 + 4, yy + 5), text, font=font, fill=(0, 0, 0, 170))
        draw.text(((w - tw) / 2, yy), text, font=font, fill=fill)
    return bg.convert("RGB")


def main(starter, enhanced):
    docs = {"starter": pymupdf.open(starter), "enhanced": pymupdf.open(enhanced)}
    art = {name: extract(docs[src], xref) for name, (src, xref) in ART.items()}

    for name in ("hanging-manor", "pinwolf", "librico-ray", "jackalbone-marauder", "jackalbone-raider",
                 "spielographer", "still-life-charts", "still-life-lantern"):
        save(trim(art[name]), OUT / "art" / f"{name}.webp", max_side=2000)
    for name in ("pinwolf", "librico-ray", "jackalbone-marauder", "jackalbone-raider", "spielographer"):
        save(token(art[name]), OUT / "tokens" / f"{name}.webp")

    scenes = {
        "three-masks": scene_card("Three Masks", "Una lingua di terra a tema letterario", art["wash-yellow"], art["still-life-charts"]),
        "waves": scene_card("Le onde circostanti", "Il mare selvaggio attorno a Three Masks", art["wash-blue"], art["pinwolf"]),
        "scissor": scene_card("La One-Armed Scissor", "La nave-biblioteca perduta", art["wash-orange"], art["still-life-lantern"]),
        "fyzeo": scene_card("Port Fyzeo", "Il porto-pallone dei mercanti di libri", art["wash-purple"], art["spielographer"]),
    }
    manor = art["hanging-manor"].convert("RGB")
    scenes["manor"] = manor
    for name, img in scenes.items():
        full = save(img, OUT / "scenes" / f"{name}.webp", max_side=2400)
        thumb = full.copy()
        thumb.thumbnail((300, 200), Image.LANCZOS)
        save(thumb, OUT / "scenes" / f"{name}-thumb.webp", quality=80)
        print(f"scene {name}: {full.size}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
