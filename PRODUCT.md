# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

清大學生會的公開資源使用者，需要快速找到學生會發布的品牌素材與其他靜態文件。

## Product Purpose

static.nthusa.tw 是公開靜態資源的入口。使用者可以瀏覽資料夾、搜尋檔案、開啟或下載目前部署的資產。

## Positioning

內容本身來自 Cloudflare Pages 部署輸出的 `public/` 目錄；每次 build 都會直接產生最新索引，不需要額外資料庫、CMS 或後端服務。

## Operating Context

- 使用者透過桌面或行動裝置訪問公開網址。
- 維護者把公開檔案放入 `public/`，Cloudflare Pages 執行 `npm run build` 後部署 `dist/`。
- 檔案可直接以穩定網址分享；網站只負責搜尋與導覽。

## Capabilities and Constraints

- 自動索引 `public/` 內的所有發布檔案。
- 點擊檔案會在新分頁開啟，並提供獨立下載操作。
- 僅使用 Vite 與原生 JavaScript，部署為純靜態網站。
- 不提供上傳、刪除、權限或伺服器端檔案列舉。

## Brand Commitments

- 使用清大學生會官方橫式紫色標誌。
- 遵循 Neutral Tool UI：白底、中性灰文字、紫調灰表面、單一紫色強調色與細邊框。
- 介面文案使用繁體中文。

## Evidence on Hand

- 品牌素材位於 `brand/`（本專案將部署為 `public/brand/`）。
- 使用者已確認 Cloudflare Pages 為目前部署平台。

## Product Principles

1. 讓內容與檔案網址比介面更重要。
2. 以 build-time 索引維持部署簡單、執行快速。
3. 任何新增公開檔案都能透過既有目錄流程自動出現。
4. 以鍵盤、觸控與直接連結皆可完成主要操作。

