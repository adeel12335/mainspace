#!/usr/bin/env python3
"""
One-off: lift the page copy out of the static-site generator as structured data,
so the Next.js build can hold it as typed content instead of HTML strings.

doc_page() is swapped for a recorder before the page modules are imported, so
the sections arrive as data rather than already rendered.
"""

import json
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)

import build  # noqa: E402

captured = []


def recorder(sections, cta, rail_extra=""):
    captured.append({"sections": sections, "cta": cta, "rail_extra": rail_extra})
    return "@@BODY:%d@@" % (len(captured) - 1)


build.doc_page = recorder

import pages            # noqa: E402
import pages_audience   # noqa: E402
import pages_company    # noqa: E402
import pages_faq        # noqa: E402
import pages_guides     # noqa: E402
import pages_misc       # noqa: E402

out = {"pages": [], "faq": pages_faq.QA, "services": pages.SERVICE_ROWS,
       "guides_index": pages_misc.GUIDES}

for mod in (pages, pages_audience, pages_company, pages_faq, pages_guides, pages_misc):
    for p in mod.PAGES:
        entry = {k: v for k, v in p.items() if k not in ("body", "schema")}
        body = p["body"]
        if isinstance(body, str) and body.startswith("@@BODY:"):
            entry["doc"] = captured[int(body[7:-2])]
        else:
            entry["custom"] = True
        out["pages"].append(entry)

path = os.path.join(os.path.dirname(HERE), "content-export.json")
with open(path, "w", encoding="utf-8") as fh:
    json.dump(out, fh, indent=1, ensure_ascii=False)

print("pages captured:", len(out["pages"]))
print("with structured sections:", sum(1 for p in out["pages"] if "doc" in p))
print("custom bodies:", sum(1 for p in out["pages"] if p.get("custom")))
print("wrote", path)
