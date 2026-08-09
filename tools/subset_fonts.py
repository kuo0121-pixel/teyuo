# -*- coding: utf-8 -*-
"""德毓官網字型子集化:掃描全站用字,從原始字型裁出輕量 woff2。

用法: python tools/subset_fonts.py
輸入: scratchpad 下載的原始字型(路徑見 SRC)
輸出: site/assets/fonts/*.sub.woff2

注意:日後新增頁面文字若含新字,需重跑本腳本,否則新字會退回系統字型。
"""
import io
import re
import sys
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
OUT = SITE / "assets" / "fonts"
SRC = Path(r"C:/Users/danny.kuo/AppData/Local/Temp/claude/d--Personal---/46e3f8b0-10be-4af3-b25a-b67ba4f9992c/scratchpad/fonts")

# 全站掃字:HTML 全文 + main.js(表單中文字串)
def collect_chars() -> str:
    chars = set()
    for p in list(SITE.rglob("*.html")) + [SITE / "assets" / "js" / "main.js"]:
        chars.update(p.read_text(encoding="utf-8"))
    # 基本保險:可列印 ASCII、常用標點與符號
    for ch in (
        "".join(chr(c) for c in range(0x20, 0x7F))
        + "「」『』、,。;:?!()《》〈〉—–…・‧·×→©®™°"
        + "\u2018\u2019\u201C\u201D\u00A0\uFF0C\uFF1B\uFF1A\uFF1F\uFF01\uFF08\uFF09"
    ):
        chars.add(ch)
    chars.discard("\n"); chars.discard("\r"); chars.discard("\t")
    return "".join(sorted(chars))


# 彎引號自 CJK 字型剔除:讓 “ ” ‘ ’ 回落到歐文字型,避免英文引號變全形寬
CURLY_QUOTES = "‘’“”"


def make_subset(src: Path, out_name: str, text: str, wght: int | None = None,
                drop: str = ""):
    for ch in drop:
        text = text.replace(ch, "")
    font = TTFont(str(src))
    if wght is not None and "fvar" in font:
        font = instantiateVariableFont(font, {"wght": wght})
    buf = io.BytesIO()
    font.save(buf)
    buf.seek(0)

    options = subset.Options()
    options.flavor = "woff2"
    options.desubroutinize = True
    options.hinting = False
    options.layout_features = ["*"]
    options.name_IDs = [1, 2]
    options.notdef_outline = True
    ss = subset.Subsetter(options=options)
    ss.populate(text=text)
    sub_font = subset.load_font(buf, options)
    ss.subset(sub_font)
    out_path = OUT / out_name
    subset.save_font(sub_font, str(out_path), options)
    print(f"  {out_name:32s} {out_path.stat().st_size/1024:8.1f} KB")


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    text = collect_chars()
    cjk = len([c for c in text if ord(c) > 0x2E7F])
    print(f"unique chars: {len(text)} (CJK: {cjk})")
    print("subsetting:")
    make_subset(SRC / "NotoSerifTC.ttf", "NotoSerifTC-600.sub.woff2", text, wght=600, drop=CURLY_QUOTES)
    make_subset(SRC / "NotoSansTC.ttf", "NotoSansTC-400.sub.woff2", text, wght=400, drop=CURLY_QUOTES)
    make_subset(SRC / "NotoSansTC.ttf", "NotoSansTC-500.sub.woff2", text, wght=500, drop=CURLY_QUOTES)
    make_subset(SRC / "EBGaramond.ttf", "EBGaramond-500.sub.woff2", text, wght=500)
    make_subset(SRC / "IBMPlexMono-Regular.ttf", "IBMPlexMono-400.sub.woff2", text)
    print("done.")


if __name__ == "__main__":
    sys.exit(main())
