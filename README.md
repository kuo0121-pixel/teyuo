# 德毓印刷 TEYUO — 新官方網站

德毓有限公司(TEYUO PISCES CO., LTD.)的新版官方網站,以舊站考古史料為基準重建,
採「紙白墨韻 Paper & Ink」設計系統,中英雙語、純靜態、無需後端。

---

## 目錄結構

```
site/                      網站本體(可直接上傳到任何主機)
├─ index.html              首頁
├─ about.html              關於德毓(品牌故事、沿革、公司資訊)
├─ craft.html              印刷工藝(五大工藝 + 比較表)
├─ products.html           產品中心(五大分類、48+ 品項)
├─ oem.html                OEM/ODM 代工(流程、規則、FAQ)
├─ contact.html            聯絡我們(資訊 + 詢價表單)
├─ en/                     英文版同結構六頁
└─ assets/
   ├─ css/style.css        設計系統(全站唯一樣式表)
   ├─ js/main.js           互動(進場動畫、計數、選單、詢價表單)
   └─ fonts/*.sub.woff2    子集化字型(僅含站內用字,596 KB)

archive/                   舊站考古史料(永久保存)
├─ archaeology/            2002–2008 第一代網站原始檔 + UTF-8 轉碼
├─ archaeology2/           2016 第二代、2018 第三代網站存檔與圖片
└─ reports/                六份研究報告(考古 ×2、商情、印刷、美學、藍圖)

tools/subset_fonts.py      字型子集化腳本
```

---

## 線上網址

| | 網址 |
|---|---|
| 中文版 | <https://kuo0121-pixel.github.io/teyuo/> |
| 英文版 | <https://kuo0121-pixel.github.io/teyuo/en/> |
| 倉庫 | <https://github.com/kuo0121-pixel/teyuo> |

## 部署方式

目前由 **GitHub Pages 從 `gh-pages` 分支發佈**。網站本體在 `site/`,
而 Pages 從分支發佈時只接受倉庫根目錄或 `/docs`,因此用 `git subtree`
把 `site/` 推成 `gh-pages` 分支的根目錄——如此專案結構(site / archive / tools)
不必為了配合 Pages 而打亂。

### 更新網站

改完 `site/` 內容後:

```bash
git add -A && git commit -m "更新內容"
git push origin main                              # 原始碼
git subtree push --prefix site origin gh-pages    # 部署網站
```

第二行是實際讓線上網站更新的指令,別漏掉。

### 改用自動部署(選用)

`.github/workflows/pages.yml` 已備妥 GitHub Actions 部署流程,可省去手動 subtree push。
啟用需要 token 具備 `workflow` 權限(建立倉庫時的 OAuth token 沒有):

```bash
gh auth refresh -s workflow      # 重新授權,會再給一次裝置驗證碼
git add .github && git commit -m "啟用 Actions 部署" && git push
```

推上去後到 Settings > Pages 把 Source 改成 "GitHub Actions" 即可,
之後每次 push 到 main 就自動部署。

### 其他主機

網站是純靜態檔案,把 `site/` 內容丟到任何主機都能跑:
Cloudflare Pages、Netlify,或傳統虛擬主機 FTP 都可以。

> **網域注意**:舊網域 `teyuo.com` 已被無關的境外網站占用,不可再使用,
> 名片與型錄上的舊網址亦應更新。建議改用 `teyuo.com.tw`(公司曾持有,現況待查)
> 或 `teyuo.tw` / `teyuopisces.com`。
>
> 自訂網域設定後,記得把 12 頁 head 內標記 `TODO-canonical` 的 hreflang
> 改成絕對網址,並補上 canonical(目前是相對路徑,Google 可能忽略)。

---

## 維護

### 修改文字或新增品項
直接編輯對應的 `.html` 檔案。**若新增了站內原本沒有的中文字**,必須重跑字型子集化,
否則新字會退回系統預設字體:

```bash
python tools/subset_fonts.py
```

(腳本會掃描 `site/` 下所有 HTML 與 main.js 的用字,重新裁切五個字型檔。
原始字型來源見腳本內 `SRC` 路徑,重裝環境時需先下載 Noto Serif TC、Noto Sans TC、
EB Garamond、IBM Plex Mono。)

### 設計系統速查

| 角色 | 色碼 | 用途 |
|------|------|------|
| 暖紙白 | `#F7F4EF` | 頁面底色 |
| 淺卡紙 | `#EDE9E1` | 區塊底、卡片 hover |
| 油墨黑 | `#1C1B18` | 主文字 |
| 石墨灰 | `#6E6A62` | 次要文字 |
| 印泥朱紅 | `#C0442B` | 強調色,**僅限小面積**(連結、hover、小標記、方印) |
| 紙纖維灰 | `#DBD6CC` | 1px 分隔線 |
| 碳墨黑 / 燙金 | `#131210` / `#C9A961` | **僅用於工藝頁燙金段**,全站唯一深色段落 |

字體:標題 Noto Serif TC 600、內文 Noto Sans TC 400/500、英文標題 EB Garamond、
規格數字 IBM Plex Mono。一律直角、無陰影、以 1px 細線與底色差分隔。

### 詢價表單
表單透過使用者的郵件軟體寄至 `teyuo@ms72.hinet.net`(靜態網站免後端)。
若日後要改為伺服器收信,替換 `assets/js/main.js` 內 `inquiry-form` 的送出邏輯即可。

---

## 待業主確認事項

新站內容以考古史料為基準撰寫,以下項目建議上線前與業主核對:

**聯絡資訊**
- 電話 02-2857-6467 / 02-2857-5803、傳真 02-2857-7972 是否仍有效
- `teyuo@ms72.hinet.net` 是否仍在使用(舊信箱 philipshsu@yahoo.com、
  philipshsu@gigigaga.com 已假定停用,全站未使用)
- 業務窗口是否仍為徐光第(Philip Hsu);負責人對外顯示「林福源」(登記名為林楅源)

**成交關鍵數字**(目前全站一律寫「依品項而異,詢價時告知」,未虛構任何數字)
- 各品項 MOQ 區間、打樣天數與費用政策、量產標準交期
- 設備清單(網版印刷檯數、移印機、熱轉印/熱昇華機台)

**產品現況**
- 五大分類 48+ 品項中,哪些仍承製、哪些已停產
- 熱轉印設備銷售是否仍為業務
- 是否新增了史料未載的能力(UV 印刷、數位直噴等)

**其他**
- 品牌年資敘事採「1984 創業、1991 設立公司、對外講四十年」是否正確
- 客戶實績目前全部匿名表述(「國際玩具通路」「歐洲藥廠」等),
  若取得授權可改為具名並附照片
- 新網域決定後,須同步更新 TTNET、工商快訊、Taiwantrade 等 B2B 平台的舊資料

---

## 舊站考古摘要

| 世代 | 期間 | 概況 |
|------|------|------|
| 第一代 | 2002–2008 | 純英文外銷型錄站,7 頁靜態 HTML,Dreamweaver 製作,深紫底螢光字 |
| — | 2009 | 網域過期停放,經營中斷 |
| 第二代 | ~2010–2016 | osCommerce 中文型錄站,38 分類約 200 筆商品,訪客計數逾 26 萬 |
| 第三代 | 2017–2019 | SaaS RWD 站,上傳 logo 後即停擺,**從未完工** |
| — | 2021 至今 | 網域遭無關境外網站占用 |

第一代官網自載創業年為 1984(早於 1991 年公司登記),員工 20 人,
1999–2000 年出口額 35–40 萬美元,主攻德、英、法、俄、日市場。
完整史料見 `archive/reports/blueprint.md`。
