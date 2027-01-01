"""Download lesson photos from Wikimedia Commons (run by GitHub Actions).
Reads tools/photo-manifest.json: {lessonId: "File:Title.jpg"}; saves lp/<lessonId>.jpg (max 1200px wide)
and writes tools/photo-report.json with licence and author for each file."""
import json, os, re, time, urllib.parse, urllib.request
UA = {"User-Agent": "IGCSE-History-study-app/1.0 (educational project; GitHub Actions)"}
man = json.load(open("tools/photo-manifest.json"))
os.makedirs("lp", exist_ok=True)
old = {}
if os.path.exists("tools/photo-report.json"):
    old = json.load(open("tools/photo-report.json"))
report = {}

def api(titles):
    q = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "prop": "imageinfo",
        "iiprop": "url|extmetadata|size", "iiurlwidth": 1200,
        "iiextmetadatafilter": "LicenseShortName|Artist|ImageDescription", "titles": "|".join(titles)})
    r = urllib.request.urlopen(urllib.request.Request("https://commons.wikimedia.org/w/api.php?" + q, headers=UA), timeout=60)
    return json.load(r)["query"]["pages"]

def norm(t):
    return "File:" + t.split(":", 1)[1].replace("_", " ")

strip = lambda s: re.sub(r"<[^>]+>", "", s or "").strip()
items = list(man.items())
info = {}
for i in range(0, len(items), 40):
    for p in api([t for _, t in items[i:i + 40]]):
        info[p["title"]] = p

for lid, title in items:
    p = info.get(norm(title))
    if not p or "imageinfo" not in p:
        report[lid] = {"title": title, "error": "missing"}
        continue
    ii = p["imageinfo"][0]
    md = ii.get("extmetadata", {})
    rec = {"title": p["title"], "license": strip(md.get("LicenseShortName", {}).get("value")),
           "artist": strip(md.get("Artist", {}).get("value"))[:160],
           "desc": strip(md.get("ImageDescription", {}).get("value"))[:240], "page": ii.get("descriptionurl")}
    out = f"lp/{lid}.jpg"
    same = old.get(lid, {}).get("title") == p["title"]
    if not (os.path.exists(out) and same):
        try:
            url = ii.get("thumburl") or ii["url"]
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=90).read()
            open(out, "wb").write(data)
            time.sleep(0.4)
        except Exception as e:
            rec["error"] = str(e)
    report[lid] = rec

json.dump(report, open("tools/photo-report.json", "w"), indent=1, ensure_ascii=False)
print(json.dumps(report, indent=1, ensure_ascii=False)[:3000])
