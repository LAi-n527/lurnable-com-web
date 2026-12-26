"""Turn the marketing agent's /decision-intelligence copy decks (PR 428) into src/content/pages-di.ts.

Usage: python3 scripts/build-di-pages.py <decks folder>
Sections marked "Founder to confirm" are left out and listed on stdout.
"""
import json, re, sys, pathlib

src = pathlib.Path(sys.argv[1])
ORDER = ["hub", "careers", "education", "for-students", "for-parents", "for-schools", "for-colleges", "for-universities"]
CRUMB = {"hub": "Decision Intelligence", "careers": "Careers", "education": "Education", "for-students": "For Students",
         "for-parents": "For Parents", "for-schools": "For Schools", "for-colleges": "For Colleges", "for-universities": "For Universities"}
held = []


def clean(s):
    s = re.sub(r"\s*\(Counts? read live\.?\)", "", s)
    s = s.replace("`", "").strip()
    return re.sub(r"\*\*(.+?)\*\*", r"\1", s)


def link(s):
    m = re.search(r"→\s*`([^`]+)`", s)
    return m.group(1) if m else None


def btn(line):
    m = re.match(r"-?\s*(?:Button|Text link):\s*\*?\*?(.+?)\*?\*?\s*→\s*`([^`]+)`", line.strip())
    return {"label": clean(m.group(1)).strip("*").strip(), "href": m.group(2)} if m else None


def parse(name):
    text = (src / f"{name}.md").read_text()
    meta = lambda k: re.search(rf"\*\*{k}[^:]*:\*\*\s*(.+)", text).group(1).strip()
    path = re.sub(r"`?\s*\(new\)$", "", meta("Path")).strip("`").lstrip("/")
    page = {"path": path, "crumb": CRUMB[name], "metaTitle": meta("Meta title"), "description": meta("Meta description"), "blocks": []}
    sections = re.split(r"\n## \d+\.\s*", text)[1:]
    tint = False
    for sec in sections:
        head, _, body = sec.partition("\n")
        body = re.split(r"\n## ", body)[0]
        # Founder approved "Three Directions" on 21 Dec 2026, with Entrepreneurship in place of Enterprise.
        # Founder approved "Working With Universities" on 21 Dec 2026: labelled university profiles can be shown.
        if head.strip().startswith(("Three Directions", "Working With Universities")):
            body = re.sub(r"\n>.*Founder to confirm.*", "", body).replace("Enterprise", "Entrepreneurship")
        if "Founder to confirm" in body:
            held.append(f"{path}: {head.strip()}")
            continue
        lines = [l for l in body.split("\n")]
        kv = {}
        for l in lines:
            m = re.match(r"-?\s*(Kicker|Heading|H1|Lead[^:]*|Intro|Text under|Text|Small print|Line under|Link):\s*(.+)", l.strip())
            if m:
                kv[{"Text under": "Under"}.get(m.group(1), m.group(1).split(" ")[0])] = m.group(2)
        h = head.strip()
        if h.startswith("Hero"):
            page["hero"] = {"eyebrow": clean(kv["Kicker"]),
                            "title": clean(kv["H1"]), "lead": clean(kv["Lead"]),
                            "buttons": [b for b in (btn(l) for l in lines) if b]}
            continue
        if h.startswith("FAQ"):
            qs = re.findall(r"^\d+\.\s*\*\*(.+?)\*\*\s*\n\s+(.+?)(?=\n\d+\.|\n\s*\n|\Z)", body, re.S | re.M)
            title = clean(h.split(":", 1)[1]) if ":" in h else "Common Questions"
            items = []
            for q, a in qs:
                # "Link → `url`" inside an answer becomes a Read More link after it.
                m = re.search(r"Link\s*→\s*`([^`]+)`", a)
                a2 = re.sub(r"Link\s*→\s*`[^`]+`", "", a)
                href = m.group(1) if m else ("https://lurnable.ai/evidence/gatsby" if "Gatsby" in q else None)  # marketing, 26 Dec 10:34
                items.append([clean(q), clean(" ".join(a2.split()))] + ([href] if href else []))
            page["blocks"].append({"k": "faq", "title": title, "items": items})
            continue
        if h.startswith("Closing"):
            bs = [b for b in (btn(l) for l in lines) if b]
            cta = {"k": "cta", "title": clean(kv["Heading"]), "button": bs[0]}
            if len(bs) > 1:
                cta["secondary"] = bs[1]
            page["blocks"].append(cta)
            continue
        if h.startswith(("Cross", "Structured")):
            continue
        title = clean(kv.get("Heading", h))
        eyebrow = clean(kv.get("Kicker", re.sub(r"\s*\(.*?\)", "", h).replace("Definition Block", "Definitions")))
        paras = [clean(l) for l in lines if l.strip() and not re.match(r"\s*(-|\||\d+\.|>|[A-Z][a-z]+( [a-z]+)?:)", l)]
        bullets = [clean(l.strip()[2:]) for l in lines if l.strip().startswith("- ") and not re.match(r"-\s*[A-Z][a-z]+( [a-z]+)?:", l.strip())]
        pairs = []
        for k in ("Line", "Small", "Link", "Under"):
            for lab, name, url in re.findall(r"([^·→]+?)\s*→\s*(?:([^`·,]+),\s*)?`([^`]+)`", kv.get(k, "")):
                # "How we read these rules → Data Sources, `url`": the named page is the link (PR 795).
                pairs.append({"label": clean(name or lab).rstrip(".").strip(), "href": url})
        intro = " ".join([clean(kv["Intro"])] if "Intro" in kv else []) or None
        text_p = " ".join(paras + ([clean(kv["Text"])] if "Text" in kv else []))
        small = " ".join(clean(kv[k]) for k in ("Small", "Under", "Line") if k in kv and "→" not in kv[k])
        first = pairs[0] if pairs else None
        rows = [l for l in lines if l.strip().startswith("|") and not re.match(r"\|\s*-", l.strip())]
        steps = re.findall(r"^\d+\.\s*\*\*(.+?)\*\*\s*(.+)$", body, re.M)
        lead = " ".join(x for x in [intro, text_p, small] if x) or None
        if rows:
            hdr = [c.strip() for c in rows[0].strip("|").split("|")]
            items = []
            for r in rows[1:]:
                cells = [c.strip() for c in r.strip("|").split("|")]
                it = {"title": clean(cells[0]), "text": clean(cells[1])}
                if len(cells) > 2 and link(cells[2]):
                    it["href"] = link(cells[2])
                    it["link"] = "Read More"
                items.append(it)
            blk = {"k": "cards", "eyebrow": eyebrow, "title": title, "items": items, "min": {4: 240, 6: 300}.get(len(items), 280)}
            if hdr[0].lower() == "term":
                blk = {"k": "defs", "eyebrow": eyebrow, "title": title, "items": [[it["title"], it["text"]] for it in items]}
            if lead:
                blk["intro"] = lead
            if first:
                blk["button"] = first
        elif False:
            pass
        elif bullets:
            blk = {"k": "bullets", "eyebrow": eyebrow, "title": title, "items": bullets}
            if lead:
                blk["text"] = lead
            if first:
                blk["button"] = first
        elif steps:
            blk = {"k": "process", "eyebrow": eyebrow, "title": title,
                   "items": [{"title": clean(a).rstrip("."), "text": clean(b)} for a, b in steps]}
            if lead:
                blk["intro"] = lead
            if first:
                blk["button"] = first
        else:
            blk = {"k": "text", "eyebrow": eyebrow, "title": title, "text": lead or ""}
            if first:
                blk["link"] = first
        b = blk.get("button") or blk.get("link")
        if b and len(b["label"]) > 40:
            blk["intro" if blk["k"] != "text" else "text"] = ((blk.get("intro") or blk.get("text") or "") + " " + b["label"] + ".").strip()
            b["label"] = "How We Use AI" if "how-we-use-ai" in b["href"] else "Read More"
        if tint:
            blk["tint"] = True
        tint = not tint
        page["blocks"].append(blk)
    return page


pages = [parse(n) for n in ORDER]
readme = (src / "README.md").read_text()
defs = re.findall(r"^\| ([^|]+?) \| ([^|]+?) \|$", readme.split("## Shared Definitions")[1].split("##")[0], re.M)[1:]
# Category terms (brief approved 25 Dec 2026): every term with its word-for-word definition; "Held." terms are left out.
cat = readme.split("### Category Terms to Own")[1].split("###")[0] if "### Category Terms to Own" in readme else ""
for row in re.findall(r"^\| ([^|]+?) \| ([^|]+?) \| [^|]*\| [^|]*\|$", cat, re.M)[1:]:
    term, definition = row
    if definition.strip().startswith("**Held"):
        continue
    for name in [n.strip() for n in term.split(";")]:
        defs.append((name[:1].upper() + name[1:], definition))
# One entry per name; the category-term sentence (word for word) wins over the shorter shared definition.
_seen = {}
for t_, d_ in defs:
    _seen[clean(t_).lower()] = (t_, d_)
defs = list(_seen.values())
pages[0]["ld"] = [{"@context": "https://schema.org", "@type": "DefinedTermSet", "name": "Lurnable Decision Intelligence",
                  "hasDefinedTerm": [{"@type": "DefinedTerm", "name": clean(t), "description": clean(d)} for t, d in defs]}]
# Links out to other sites (lurnable.ai included) carry Lurnable campaign tags (founder rule, 23 Dec 2026); they open in a new tab when rendered.
def _tag(obj, slug):
    if isinstance(obj, dict):
        for k, v in obj.items():
            if k == "href" and isinstance(v, str) and re.match(r"https?://", v) and "utm_source=" not in v and "lurnable.com" not in v:
                obj[k] = v + ("&" if "?" in v else "?") + f"utm_source=lurnable.com&utm_medium=referral&utm_campaign={slug}"
            else:
                _tag(v, slug)
    elif isinstance(obj, list):
        for v in obj:
            _tag(v, slug)
for _p in pages:
    _tag({k: v for k, v in _p.items() if k != "ld"}, _p["path"].replace("/", "-"))
    for _b in _p.get("blocks", []):
        if _b.get("k") == "faq":
            for _it in _b["items"]:
                if len(_it) > 2 and "utm_source=" not in _it[2] and "lurnable.com" not in _it[2]:
                    _it[2] += ("&" if "?" in _it[2] else "?") + "utm_source=lurnable.com&utm_medium=referral&utm_campaign=" + _p["path"].replace("/", "-")
out = pathlib.Path("src/content/pages-di.ts")
out.write_text('import type { Page } from "./types";\n\n'
               "/** Generated by scripts/build-di-pages.py from docs/marketing/copy/lurnable-com/decision-intelligence (PR 428). Edit the decks, not this file. */\n"
               f"export const DI_PAGES: Page[] = {json.dumps(pages, indent=2, ensure_ascii=False)};\n"
               # The decks name /institutions-governments; on the site that page is /governments-investors.
               .replace('"/institutions-governments"', '"/governments-investors"')
               # Founder, 21 Dec 2026: no upper age cap (lurnable.ai also serves colleges and universities).
               .replace("helping young people aged 11 to 21 make", "helping young people, from age 11 through school, college and university, make")
               .replace("Students aged 11 to 21, their parents,", "Students from age 11 through school, college and university, their parents,")
               .replace("gives students aged 11 to 21", "gives students from age 11")
               .replace("Ages 11 to 21", "Age 11+"))
print("pages:", len(pages))
for h in held:
    print("held:", h)
