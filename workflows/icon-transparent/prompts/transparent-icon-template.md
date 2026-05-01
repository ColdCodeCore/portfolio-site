# Transparent Icon Prompt Template

把 `<...>` 替換成每次要生成的內容。

```text
Use case: background-extraction
Asset type: mobile website icon asset
Primary request: create one illustrated monster icon matching the existing portfolio monster world
Subject: <describe the monster pose or orb type>
Style: hand-painted children's-book illustration, bold outline, soft texture, whimsical proportions
Composition: centered single subject, full body visible, generous padding on all sides
Scene/backdrop: perfectly flat solid <#00ff00 or #ff00ff> chroma-key background for background removal
Color direction: keep palette consistent with the current monster set
Constraints:
- background must be one totally uniform color
- no checkerboard
- no gradient
- no floor plane
- no cast shadow
- no contact shadow
- no reflection
- no watermark
- no text
- keep the silhouette crisp and readable at small icon sizes
- do not use the background color anywhere inside the character
Output intent: clean transparent PNG after chroma-key removal
```

## Key color choice

- 預設用 `#00ff00`
- 如果主體本身偏綠，改用 `#ff00ff`
- 避免用到主體內部會大量出現的背景色
