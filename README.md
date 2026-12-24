# Shop｜商品交易平台

繁體中文商品交易網站。前端採用 React、TypeScript、Vite；後端規劃使用 Cloudflare Workers、D1、R2。

## 目前版本

**第一階段：商城前台 MVP**

- 響應式商城首頁
- 商品分類、搜尋與排序
- 商品詳情彈窗
- 購物車增減與數量統計
- 收藏商品（目前存在瀏覽器狀態）
- 示範商品資料，方便先預覽介面

後續階段會加入會員驗證、商品上架、訂單、聊天、評價、管理後台與正式金流。

## 網站預覽

正式預覽網址：https://shop.bols.dpdns.org/

## GitHub Pages 部署

推送至 `main` 後，`.github/workflows/pages.yml` 會自動安裝依賴、建置 Vite `dist`，並發布至 GitHub Pages。此站使用自訂網域根目錄，因此 Vite `base` 設為 `/`。

## 本機開發

需要 Node.js 20 或更新版本。

```bash
npm install
npm run dev
```

## 建置

```bash
npm run build
npm run preview
```

## Cloudflare

Worker 與 D1/R2 綁定會在後續階段完成。請勿將正式密碼、API Token 或金流密鑰提交到 GitHub。

## 安全與交易聲明

目前為開發中的展示型 MVP，商品為示範資料，尚未處理真實付款或物流。正式公開營運前，必須完成身分驗證、權限控管、輸入驗證、圖片上傳限制、交易紀錄與安全測試。
