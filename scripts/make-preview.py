"""Build a self-contained review copy of the static site in ../preview: relative links, no client scripts,
assets folder renamed (artifact hosting reserves names starting with "_")."""
import os, re, shutil, subprocess, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
out = root.parent / "preview"
shutil.rmtree(root / "out", ignore_errors=True); shutil.rmtree(root / ".next", ignore_errors=True)
subprocess.run(["npm", "run", "build"], cwd=root, env={**os.environ, "PREVIEW": "1"}, check=True, capture_output=True)
shutil.rmtree(out, ignore_errors=True); shutil.copytree(root / "out", out)
shutil.move(out / "_next", out / "next-assets")
for dp, dn, fn in os.walk(out):
    for f in fn:
        p = pathlib.Path(dp) / f
        if f.endswith(".css"):
            p.write_text(p.read_text().replace("url(/_next/static/media/", "url(../media/"))
        if not f.endswith(".html"):
            continue
        depth = len(p.relative_to(out).parts) - 1
        pre = "../" * depth or "./"
        s = p.read_text(encoding="utf-8").replace("/_next/", "/next-assets/")
        def fix(m):
            attr, q, path = m.groups()
            if path.startswith("/"):
                return m.group(0)
            base = path.split("#")[0]; frag = path[len(base):]
            if base == "" or base.endswith("/"):
                base += "index.html"
            elif "." not in base.split("/")[-1]:
                base += "/index.html"
            return f"{attr}={q}{pre}{base}{frag}"
        s = re.sub(r'(href|src)=(["\'])/([^"\']*)', fix, s)
        s = re.sub(r'<script[^>]*src="[^"]*next-assets[^"]*"[^>]*></script>', "", s)
        s = re.sub(r"<script>\(self\.__next_f[\s\S]*?</script>", "", s)
        s = re.sub(r'<script id="_R_">[\s\S]*?</script>', "", s)
        s = re.sub(r'<link rel="(preload|modulepreload)"[^>]*as="script"[^>]*/?>', "", s)
        p.write_text(s, encoding="utf-8")
shutil.rmtree(root / "out", ignore_errors=True); shutil.rmtree(root / ".next", ignore_errors=True)
subprocess.run(["npm", "run", "build"], cwd=root, check=True, capture_output=True)
print("preview ready:", out)
