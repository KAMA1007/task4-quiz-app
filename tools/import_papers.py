# Usage: python import_papers.py <past-papers-folder>   ->  past-papers.json (keep it out of git)
import sys, re, io, os, glob, json, base64, pdfplumber
from PIL import Image, ImageOps
DPI = 110; S = DPI / 72

def answers(path):
    with pdfplumber.open(path) as p:
        pg = p.pages[0]; im = pg.to_image(resolution=150).original.convert("RGB"); k = 150 / 72
        words = pg.extract_words(); out = {}
        for w in words:
            if not w["text"].isdigit() or not 1 <= int(w["text"]) <= 60: continue
            row = sorted((c for c in pg.chars if c["text"] in "abcde" and abs(c["top"] - w["top"]) < 5 and 0 < c["x0"] - w["x1"] < 135), key=lambda c: c["x0"])[:5]
            ok = []
            for i, c in enumerate(row):
                x, y = (c["x0"] + c["x1"]) / 2 * k, (c["top"] + c["bottom"]) / 2 * k
                px = list(im.crop((int(x) - 6, int(y) - 5, int(x) + 6, int(y) + 5)).getdata())
                if sum(min(v) < 150 for v in px) / len(px) > .65: ok.append(i)
            if len(row) == 5 and ok: out[int(w["text"])] = ok
        return out

def questions(path):
    with pdfplumber.open(path) as p:
        marks, n = [], 1
        cid = lambda m: str(int(m[1]) - 4) if 4 <= int(m[1]) <= 13 else "."   # papers with broken font maps
        for i, pg in enumerate(p.pages):
            for w in pg.extract_words():
                t = re.sub(r"\(cid:(\d+)\)", cid, w["text"])
                broken = w["x0"] < 70 and re.fullmatch(r"(\(cid:(?!3\))\d+\)){1,2}\(cid:[24]\)\(cid:1\)", w["text"])
                if w["x0"] < 110 and (broken or re.match(rf"0?{n}[).]", t)): marks.append((i, w["top"])); n += 1
        imgs = [pg.to_image(resolution=DPI).original.convert("L") for pg in p.pages]
    out = []
    for q, (pi, top) in enumerate(marks):
        end = marks[q + 1] if q + 1 < len(marks) else (pi, None)
        parts = []
        for i in range(pi, end[0] + 1):
            im = imgs[i]
            a = int((top - 6) * S) if i == pi else int(im.height * .06)
            b = int((end[1] - 6) * S) if i == end[0] and end[1] else int(im.height * .91)
            if b - a < 8: continue
            c = im.crop((0, a, im.width, b)); box = ImageOps.invert(c).point(lambda v: 255 if v > 40 else 0).getbbox()
            if box: parts.append(c.crop((max(box[0] - 8, 0), box[1], min(box[2] + 8, c.width), min(box[3] + 6, c.height))))
        m = Image.new("L", (max(x.width for x in parts), sum(x.height for x in parts)), 255); y = 0
        for x in parts: m.paste(x, (0, y)); y += x.height
        b = io.BytesIO(); m.save(b, "WEBP", quality=70)
        out.append("data:image/webp;base64," + base64.b64encode(b.getvalue()).decode())
    return out

def front_text(path):
    with pdfplumber.open(path) as p: return " ".join((pg.extract_text() or "") for pg in p.pages[:2]).lower()

papers = []
for qp in sorted(glob.glob(os.path.join(sys.argv[1], "IT[125][245]06", "*.pdf"))):
    name = os.path.basename(qp)[:-4]
    if not re.fullmatch(r"IT\d{4}_\d{4}", name): continue
    base = qp[:-4]; ap = base + "_Ans_After comments.pdf"
    if not os.path.exists(ap): ap = base + "_Ans.pdf"
    qs, ans = questions(qp), answers(ap)
    good = [{"img": img, "ok": ans[i + 1], "no": i + 1} for i, img in enumerate(qs) if i + 1 in ans]
    print(name, "questions", len(qs), "answers", len(ans), "used", len(good), "multi", sum(len(g["ok"]) > 1 for g in good))
    first = front_text(qp)
    if good: papers.append({"n": 4 if "4(four)" in re.sub(r"\s", "", first) else 5, "multi": "oneormore" in re.sub(r"\s", "", first),"id": name, "title": name.replace("_", " "), "qs": good})
json.dump(papers, open("past-papers.json", "w"))
