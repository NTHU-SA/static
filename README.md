# NTHU SA Static

清大學生會的公開靜態資源目錄，使用 Vite 建置為純靜態網站，適合部署到 Cloudflare Pages。

## 新增資源

把要公開的檔案放進 `public/` 內的資料夾即可。每次 development server 啟動或 production build 時，`scripts/generate-manifest.mjs` 會自動掃描並產生檔案索引。

## 本機執行

```bash
npm install
npm run dev
```

## Cloudflare Pages

| 設定 | 值 |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `20` 或以上 |

部署後，`https://static.nthusa.tw/brand/...` 的公開路徑會維持不變。

