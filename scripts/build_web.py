"""Package only the browser UI and shared Python sources for static hosting."""
from pathlib import Path
import hashlib
import json
import base64
import os
import re
import shutil
import sys
import tempfile
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "dist"
PYTHON_SOURCES = (
    "hangman_model.py", "keyboard_model.py", "dodge_model.py", "chaos_dodge.py", "boss_crush.py",
    "pumpkin_king.py", "pumpkin_king_view.py", "kings_wrath.py", "wrath_attacks.py",
    "singularity_core.py", "singularity_core_view.py", "singularity_practice.py",
    "arcade_effects.py",
    "geomayhem.py", "geomayhem_bosses.py", "geomayhem_weapons.py", "geomayhem_view.py", "geomayhem_arenas.py",
)


def leaderboard_config():
    """Only browser-safe project configuration may enter the public build."""
    url = os.environ.get("SUPABASE_URL", "").strip().rstrip("/")
    key = os.environ.get("SUPABASE_PUBLISHABLE_KEY", "").strip()
    # Keep local builds and Pages on the same backend without requiring shell
    # variables on every machine. A complete environment pair can override it.
    if not url and not key:
        source = ROOT / "leaderboard-config.json"
        if source.exists():
            try:
                config = json.loads(source.read_text())
            except (ValueError, OSError) as error:
                raise ValueError("Could not read leaderboard-config.json as JSON.") from error
            if (not isinstance(config, dict) or set(config) != {"url", "key"}
                    or not all(isinstance(value, str) for value in config.values())):
                raise ValueError("leaderboard-config.json must contain only string fields url and key.")
            url, key = config["url"].strip().rstrip("/"), config["key"].strip()
    if not url and not key:
        return {"url": "", "key": ""}
    parsed = urlsplit(url)
    if (not url or not key or parsed.scheme != "https" or not parsed.hostname
            or parsed.username or parsed.password or parsed.path or parsed.query or parsed.fragment):
        raise ValueError("Set SUPABASE_URL to an HTTPS project URL and SUPABASE_PUBLISHABLE_KEY to its public key.")
    public = key.startswith("sb_publishable_")
    if not public:
        try:
            payload = key.split(".")[1]
            public = json.loads(base64.urlsafe_b64decode(payload + "=" * (-len(payload) % 4)))["role"] == "anon"
        except (IndexError, KeyError, ValueError, TypeError):
            public = False
    if not public:
        raise ValueError("The leaderboard needs a publishable or legacy anon key. Never publish a secret/service-role key.")
    return {"url": url, "key": key}


def language_chart(output, html_source):
    """Measure first-party source shipped to browsers; omit assets and vendors.

    Use the HTML template rather than the generated chart to avoid counting the
    chart's own output. Reading the built files includes newly shipped modules.
    """
    languages = {".py": ("Python", "#66b9ff"), ".js": ("JavaScript", "#f4d66c"),
                 ".css": ("CSS", "#b39aff"), ".html": ("HTML", "#ff937c")}
    counts = {suffix: 0 for suffix in languages}
    counts[".html"] = len(html_source.encode("utf-8"))
    for path in output.rglob("*"):
        if path.is_file() and path.suffix in counts and path.name != "index.html":
            counts[path.suffix] += path.stat().st_size
    total = sum(counts.values())
    if not total:
        return ""
    stops, rows, start = [], [], 0
    for suffix, (name, color) in languages.items():
        amount = counts[suffix]
        share = amount / total * 100
        end = start + share
        stops.append(f"{color} {start:.6f}% {end:.6f}%")
        rows.append(f'<li data-language="{name}" data-bytes="{amount}">'
                    f'<span class="language-swatch" style="--language-color:{color}"></span>'
                    f'<span>{name}</span><strong>{share:.1f}%</strong></li>')
        start = end
    return ('<section class="language-breakdown" aria-labelledby="language-heading">'
            '<h3 id="language-heading">Behind the games</h3>'
            '<div class="language-pie" aria-hidden="true" style="background:conic-gradient('
            + ','.join(stops) + ')"></div><ul class="language-legend">' + ''.join(rows)
            + '</ul><p>Website source by file size. Recalculated every build. '
            'Images, videos, and third-party libraries excluded.</p></section>')


def build():
    config = leaderboard_config()  # Validate before replacing the last good build.
    if not config["url"]:
        print("Global leaderboards are disconnected: configure leaderboard-config.json "
              "with a Supabase project URL and publishable key. Local scores still work.")
    # Build away from the live preview so a failed or slow copy cannot take it offline.
    with tempfile.TemporaryDirectory(dir=OUTPUT.parent) as temp:
        staged = Path(temp)
        package_assets(staged, config)
        OUTPUT.mkdir(exist_ok=True)
        if os.name == "posix":
            import fcntl
            lock = os.open(OUTPUT, os.O_RDONLY)
            try:
                fcntl.flock(lock, fcntl.LOCK_EX)
                publish_assets(staged, OUTPUT)
            finally:
                os.close(lock)
        else:
            publish_assets(staged, OUTPUT)
    print(f"Built browser game in {OUTPUT}")


def publish_assets(staged, output):
    paths = {path.relative_to(staged) for path in staged.rglob("*")}
    # Replace each asset atomically and publish the entry pages last.
    for relative in sorted(paths, key=lambda path: (path.suffix == ".html", len(path.parts), path)):
        source, target = staged / relative, output / relative
        if target.is_symlink():
            target.unlink()
        if source.is_dir():
            if target.is_file():
                target.unlink()
            target.mkdir(exist_ok=True)
        else:
            if target.is_dir():
                shutil.rmtree(target)
            source.replace(target)
    for path in sorted(output.rglob("*"), key=lambda path: len(path.parts), reverse=True):
        if path.relative_to(output) not in paths:
            if path.is_dir() and not path.is_symlink():
                path.rmdir()
            else:
                path.unlink()


def package_assets(output, config):
    html = (ROOT / "web" / "index.html").read_text()
    # Publish the same weighted block catalog before the browser engine loads.
    sys.path.insert(0, str(ROOT))
    try:
        from chaos_dodge import catalog as chaos_catalog
        bootstrap = json.dumps(chaos_catalog()).replace("<", "\\u003c")
    finally:
        sys.path.pop(0)
    html = html.replace('<!-- CHAOS_BOOTSTRAP -->', bootstrap)
    for name in ("exclusive-polish.js", "exclusive-polish.css", "game-dialog.js", "game-dialog.css", "settings.js", "settings.css", "news.js", "news.css", "autumn-room.js", "autumn-room.css", "tearesseract-theme.mp3", "tearesseract-prelude.mp3", "tearesseract-death.js", "jukebox-archive.js", "jukebox-search.js", "tearesseract-icon.js", "tearesseract.html", "tearesseract.js", "tearesseract-progress.js", "style.css", "crown-packs.js", "treasure-trove.js", "treasure-trove.css", "collections.js", "app.js", "coin-drop.js", "coin-drop-nanogames.js", "coin-drop-expansion.js", "coin-drop-frontier.js", "coin-drop-nano-music.js", "coin-drop-lessons.js", "coin-drop.css", "geomayhem-progress.js", "chaos-art.js", "chaos-preview.js", "achievements.js", "customs-expansion.js", "customs.js", "jackpot-slots.js", "shop.js", "music.js", "effects.js", "core-origin.js", "core-origin.css", "geomayhem-bosses.js", "playtest-progress.html", "boss-film.js", "boss-defeat.js", "boss-audio.js", "boss-arena.js", "regent-art.js", "trails.js", "turtle-customs.js", "trails.css", "leaderboards.js", "usage.js", "favicon.svg"):
        shutil.copy2(ROOT / "web" / name, output / name)
        version = hashlib.sha256((output / name).read_bytes()).hexdigest()[:12]
        html = html.replace(f'"./{name}"', f'"./{name}?v={version}"')
    shutil.copy2(ROOT / "shared" / "account-rules.js", output / "account-rules.js")
    account_names = ("store.js", "session.js", "sync.js", "app.js", "welcome.js", "profile.css")
    (output / "accounts").mkdir()
    for name in account_names:
        shutil.copy2(ROOT / "web" / "accounts" / name, output / "accounts" / name)
    for name in ("account-rules.js", *(f"accounts/{name}" for name in account_names)):
        version = hashlib.sha256((output / name).read_bytes()).hexdigest()[:12]
        html = html.replace(f'"./{name}"', f'"./{name}?v={version}"')
    shutil.copytree(ROOT / "web" / "accounts" / "tours", output / "accounts" / "tours")
    # The operator dashboard ships unlinked: nothing in the arcade references it.
    (output / "ops").mkdir()
    for name in ("usage.html", "usage.css", "usage.js"):
        shutil.copy2(ROOT / "web" / "ops" / name, output / "ops" / name)
    ops_html = (output / "ops" / "usage.html").read_text()
    for name in ("usage.css", "usage.js"):
        version = hashlib.sha256((output / "ops" / name).read_bytes()).hexdigest()[:12]
        ops_html = ops_html.replace(f'"./{name}"', f'"./{name}?v={version}"')
    (output / "ops" / "usage.html").write_text(ops_html)
    # Standalone encounter assets must refresh together after deployment.
    encounter_path = output / "tearesseract.html"
    encounter_html = encounter_path.read_text()
    for name in (*re.findall(r'src="\./([^"?]+)"', encounter_html), "tearesseract-theme.mp3", "tearesseract-prelude.mp3"):
        version = hashlib.sha256((output / name).read_bytes()).hexdigest()[:12]
        encounter_html = encounter_html.replace(f'"./{name}"', f'"./{name}?v={version}"')
    encounter_path.write_text(encounter_html)
    (output / "leaderboard-config.json").write_text(json.dumps(config) + "\n")
    # Announcement clips may be public while unreleased game sources stay local.
    media = ROOT / "web" / "media"
    if media.exists():
        (output / "media").mkdir()
        for asset in media.iterdir():
            if asset.is_file() and asset.suffix in (".mp4", ".jpg"):
                shutil.copy2(asset, output / "media" / asset.name)
    python_dir = output / "python"
    python_dir.mkdir()
    for name in PYTHON_SOURCES:
        shutil.copy2(ROOT / name, python_dir / name)
    shutil.copy2(ROOT / "web" / "bridge.py", python_dir / "bridge.py")
    (output / "python-files.json").write_text(json.dumps([*PYTHON_SOURCES, "bridge.py"]) + "\n")
    chart = language_chart(output, (ROOT / "web" / "index.html").read_text())
    html = html.replace("<!-- LANGUAGE_BREAKDOWN -->", chart)
    # Released games ship in workspace and CI builds.
    for slug, number, title, accent in (("balloon-pop",16,"Balloon Pop","#f5a5c7"),("pool",17,"Penguin Pool","#69e8be")):
        source = ROOT / "web" / slug
        if (source / "index.html").exists():
            (output / slug).mkdir()
            for asset in ("index.html", "game.js", "model.js", "style.css", "progress.js"):
                if (source / asset).exists():
                    shutil.copy2(source / asset, output / slug / asset)
            sub_path = output / slug / "index.html"
            sub_html = sub_path.read_text()
            output_root = output.resolve()
            for ref in dict.fromkeys(re.findall(r'(?:src|href)="([^"?#]+)"', sub_html)):
                if ref.startswith(("http://", "https://")) or ref.endswith("/"):
                    continue
                target = (output / slug / ref).resolve()
                if target.is_file() and (target == output_root or output_root in target.parents):
                    version = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
                    sub_html = re.sub(rf'((?:src|href)="){re.escape(ref)}"', rf'\g<1>{ref}?v={version}"', sub_html)
            sub_path.write_text(sub_html)
            art = (source / ("card-balloon.svg" if number == 16 else "card-ice.svg")).read_text()
            card = f'<a class="game-card" href="./{slug}/index.html" style="--accent:{accent};text-decoration:none" data-card-kind="microgame"><span class="card-kind-label" data-label="MICROGAME"><span>MICROGAME</span></span><span class="card-top">{number} / {title.upper()}</span><span class="card-art" aria-hidden="true">{art}</span><span class="card-title">{title} ↗</span><span class="card-description">Billiards and Balloons · mmu1.5</span></a>'
            html = html.replace('<button id="news-open"', card + '<button id="news-open"')
    (output / "index.html").write_text(html)
    (output / ".nojekyll").touch()


if __name__ == "__main__":
    build()
