# Transparent Icon Workflow

這套流程用來把「為網站製作的小怪物 icon」整理成透明背景資產。

## 重要前提

目前專案裡的 `public/assets/怪物插畫*.png` 與 `public/assets/怪物光球*.png` 是 **RGB PNG**，背景棋盤格已經被烘進圖片內容裡，不是真正的 alpha 透明。

這代表：

- 它們不適合直接拿來做穩定去背。
- 最穩的做法是先重新產生一版「單一平色底」來源圖，再跑去背。
- 如果要做真透明、邊緣乾淨的 icon，建議從這套流程重新出一版來源圖。

## 資料夾用途

- `incoming/`
  放剛生成好的平色底 icon 原稿。
- `output/`
  放去背完成後的透明 PNG。
- `prompts/`
  放每次生成 icon 可直接重用的 prompt 模板。

## 推薦流程

1. 先用影像生成工具產生 icon 原稿，背景一定要是單一色塊。
2. 把原稿放進 `workflows/icon-transparent/incoming/`。
3. 單張處理時執行：

```bash
npm run icon:cutout -- --input workflows/icon-transparent/incoming/icon-source.png --out workflows/icon-transparent/output/icon-transparent.png --auto-key border --force
```

4. 整批處理時執行：

```bash
npm run icon:batch
```

5. 完成後到 `workflows/icon-transparent/output/` 檢查邊緣是否乾淨，再手動挑選要搬到 `public/assets/` 的版本。

## 這套流程適合的來源圖

最適合：

- 單一純色背景
- 沒有投影
- 沒有地板陰影
- 主體四周有留白
- 主體本身不要使用背景同色

不適合：

- 棋盤格背景
- 漸層背景
- 多色背景
- 有半透明煙霧、玻璃、液體、髮絲、絨毛

## 預設去背參數

這個專案已經把預設參數包成腳本：

- `--soft-matte`
- `--transparent-threshold 12`
- `--opaque-threshold 220`
- `--spill-cleanup`
- `--edge-contract 1`
- `--edge-feather 0.2`

這組設定比較適合插畫式 icon，能保留柔和邊緣，同時減少色溢出。

## 如果你想重製目前這批小怪物 icon

建議做法：

1. 以現有小怪物作為風格參考。
2. 重新生成一版「單色背景」來源圖。
3. 再跑這套 `icon:cutout` / `icon:batch`。

不要直接拿現在的棋盤格版本去切，會很容易把背景紋理一起留在邊緣。
