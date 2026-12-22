import json
import os
import re
import urllib.parse
import urllib.request

OWNER = "gabrielriviere999-commits"
ROOT_REPO = f"{OWNER}.github.io"
OUTPUT_FILE = "docs.js"
TEXT_EXTENSIONS = (".html", ".txt", ".md")
IGNORE_FILES = {OUTPUT_FILE, "search.html", "arbo.html", "404.html"}
IGNORE_DIRS = {"__pycache__"}

TOKEN = os.environ.get("GITHUB_TOKEN", "")


def api_get(url):
    headers = {"User-Agent": "make-search-index"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return json.loads(resp.read().decode("utf-8"))


def raw_get(url):
    headers = {"User-Agent": "make-search-index"}
    if TOKEN:
        headers["Authorization"] = f"Bearer {TOKEN}"
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as resp:
        return resp.read().decode("utf-8", errors="ignore")


def strip_tags(html):
    html = re.sub(r"<style[^>]*>.*?</style>", "", html, flags=re.DOTALL | re.IGNORECASE)
    html = re.sub(r"<script[^>]*>.*?</script>", "", html, flags=re.DOTALL | re.IGNORECASE)
    return re.sub(r"<[^>]*>", " ", html)


def should_ignore(path):
    parts = path.split("/")
    filename = parts[-1]
    if filename in IGNORE_FILES or filename.startswith("."):
        return True
    for folder in parts[:-1]:
        if folder in IGNORE_DIRS or folder.startswith("."):
            return True
    return False


API_BASE = "https://api." + "github.com"
RAW_BASE = "https://raw." + "githubusercontent.com"

docs = []
repos = api_get(f"{API_BASE}/users/{OWNER}/repos?per_page=100&type=owner")

for repo in repos:
    if repo.get("archived") or repo.get("private"):
        continue

    repo_name = repo["name"]
    branch = repo["default_branch"]
    tree_url = f"{API_BASE}/repos/{OWNER}/{repo_name}/git/trees/{branch}?recursive=1"

    try:
        tree = api_get(tree_url).get("tree", [])
    except Exception as e:
        print("Dépôt ignoré", repo_name, e)
        continue

    for item in tree:
        if item.get("type") != "blob":
            continue

        path = item["path"]
        if should_ignore(path):
            continue

        filename = path.split("/")[-1]
        content = ""

        if filename.endswith(TEXT_EXTENSIONS):
            encoded_path = urllib.parse.quote(path, safe="/")
            raw_url = f"{RAW_BASE}/{OWNER}/{repo_name}/{branch}/{encoded_path}"
            try:
                content = raw_get(raw_url)
                if filename.endswith(".html"):
                    content = strip_tags(content)
            except Exception as e:
                print("Erreur lecture", repo_name, path, e)

        safe_content = re.sub(r"\s+", " ", f"{filename} {content}").strip()
        url = f"/{path}" if repo_name == ROOT_REPO else f"/{repo_name}/{path}"

        docs.append({
            "title": filename,
            "url": url,
            "content": safe_content,
        })

docs.sort(key=lambda d: d["title"].lower())

with open(OUTPUT_FILE, "w", encoding="utf-8") as out:
    out.write("var docs = ")
    json.dump(docs, out, ensure_ascii=False, indent=2)
    out.write(";\n")

print(f"Fichier {OUTPUT_FILE} généré ({len(docs)} entrées) !")
