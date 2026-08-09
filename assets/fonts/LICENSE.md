# 字型授權聲明 Font Licenses

本目錄下的 `.sub.woff2` 檔案為原始字型的**子集化版本**(僅保留本網站實際用到的字元),
用於減少載入量。所有字型均採 **SIL Open Font License 1.1**,允許嵌入、修改與再散布。

| 檔案 | 原始字型 | 版權 | 授權 |
|------|----------|------|------|
| `NotoSerifTC-600.sub.woff2` | Noto Serif TC | © Google LLC | SIL OFL 1.1 |
| `NotoSansTC-400.sub.woff2`<br>`NotoSansTC-500.sub.woff2` | Noto Sans TC | © Google LLC | SIL OFL 1.1 |
| `EBGaramond-500.sub.woff2` | EB Garamond | © Georg Duffner, Octavio Pardo | SIL OFL 1.1 |
| `IBMPlexMono-400.sub.woff2` | IBM Plex Mono | © IBM Corp. | SIL OFL 1.1 |

原始字型取自 [Google Fonts](https://github.com/google/fonts)。
SIL Open Font License 1.1 全文:<https://scripts.sil.org/OFL>

## 重新產生子集

原始字型檔未納入版本控制(數十 MB)。若需重跑子集化,請先下載原始字型,
再依 `tools/subset_fonts.py` 內 `SRC` 路徑放置:

```
NotoSerifTC.ttf   https://github.com/google/fonts/raw/main/ofl/notoseriftc/NotoSerifTC%5Bwght%5D.ttf
NotoSansTC.ttf    https://github.com/google/fonts/raw/main/ofl/notosanstc/NotoSansTC%5Bwght%5D.ttf
EBGaramond.ttf    https://github.com/google/fonts/raw/main/ofl/ebgaramond/EBGaramond%5Bwght%5D.ttf
IBMPlexMono-Regular.ttf  https://github.com/google/fonts/raw/main/ofl/ibmplexmono/IBMPlexMono-Regular.ttf
```

然後執行 `python tools/subset_fonts.py`。
