"""
FLOW — generate apothecary can imagery via Gemini (Nano Banana Pro).
Reads GEMINI_API_KEY from .env, writes JPGs into public/assets/.
"""
import os, sys, json, base64, time, urllib.request, urllib.error

# --- load key from .env ---
KEY = None
with open(os.path.join(os.path.dirname(__file__), ".env"), encoding="utf-8") as f:
    for line in f:
        if line.startswith("GEMINI_API_KEY="):
            KEY = line.split("=", 1)[1].strip()
if not KEY:
    sys.exit("GEMINI_API_KEY not found in .env")

OUT = os.path.join(os.path.dirname(__file__), "public", "assets")
os.makedirs(OUT, exist_ok=True)

# model fallback order: best quality first
MODELS = ["gemini-3-pro-image-preview", "gemini-2.5-flash-image"]

STYLE = ("Soft diffused natural window light from the left, gentle long shadow, "
         "deep negative space, premium apothecary wellness aesthetic, shot on "
         "medium format film, photorealistic, ultra clean, no extra text or logos.")

CANS = {
    "can-sleep":    ('solid dusty lavender', 'soft cream'),
    "can-focus":    ('muted sage green',    'warm ivory'),
    "can-gut":      ('soft ochre',          'deep espresso brown'),
    "can-immunity": ('warm terracotta',     'soft cream'),
    "can-energy":   ('muted clay rose',     'deep plum'),
}

def can_prompt(can_color, word_color):
    return (f"A single slim matte aluminium beverage can standing centered on a warm "
            f"bone-white seamless background. The can body is {can_color}. The single "
            f'word "FLOW" is printed in the exact vertical center of the can in a clean '
            f"minimal serif wordmark, in a contrasting {word_color} tone, and nothing "
            f"else appears on the label. {STYLE} Vertical 4:5 portrait composition.")

HERO_PROMPT = (
    "Five slim matte aluminium beverage cans arranged in a loose elegant row on a "
    "warm bone-white surface. From left to right the can colours are dusty lavender, "
    "muted sage green, soft ochre, warm terracotta, and muted clay rose. Each can has "
    'the single word "FLOW" printed in its exact vertical center in a minimal serif '
    "wordmark in a soft contrasting tone. " + STYLE + " Wide 4:5 editorial still life."
)

def generate(prompt, outfile):
    body = json.dumps({
        "contents": [{"parts": [{"text": prompt}]}],
        "generationConfig": {
            "responseModalities": ["TEXT", "IMAGE"],
            "imageConfig": {"aspectRatio": "4:5"},
        },
    }).encode()

    last_err = None
    for model in MODELS:
        url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
        req = urllib.request.Request(
            url, data=body,
            headers={"Content-Type": "application/json", "x-goog-api-key": KEY},
            method="POST",
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                data = json.load(r)
            parts = data["candidates"][0]["content"]["parts"]
            for p in parts:
                if "inlineData" in p:
                    img = base64.b64decode(p["inlineData"]["data"])
                    with open(outfile, "wb") as fo:
                        fo.write(img)
                    print(f"  OK  [{model}] -> {os.path.basename(outfile)}  ({len(img)//1024} KB)")
                    return True
            last_err = f"no image in response from {model}: {json.dumps(data)[:300]}"
        except urllib.error.HTTPError as e:
            last_err = f"{model} HTTP {e.code}: {e.read().decode()[:300]}"
        except Exception as e:
            last_err = f"{model} ERR: {e}"
        print(f"  .. {model} failed, trying next ({last_err[:120]})")
    print(f"  FAIL {os.path.basename(outfile)}: {last_err}")
    return False

if __name__ == "__main__":
    print("Generating hero...")
    generate(HERO_PROMPT, os.path.join(OUT, "hero.jpg"))
    for name, (cc, wc) in CANS.items():
        print(f"Generating {name} ({cc})...")
        generate(can_prompt(cc, wc), os.path.join(OUT, f"{name}.jpg"))
        time.sleep(1)
    print("Done.")
