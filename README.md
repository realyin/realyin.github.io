# realyin.github.io

个人作品主页，介绍：

- [Scope Lineage](https://github.com/realyin/scope-lineage)
- [阅见 Gist](https://github.com/realyin/yuejian-reader)（仓库目前私有，页面上暂不放链接）
- [鲸醒 WhaleUp](https://github.com/realyin/whale-up)

纯静态页面，没有构建步骤，由 GitHub Pages 直接托管：

- `index.html`：中文版
- `en/index.html`：英文版（`/en/`）
- `assets/site.css`：两个页面共用的样式
- `assets/whaleup/`：图片

本地预览：

```bash
python3 -m http.server 8765
```

然后打开 http://localhost:8765 。

加新项目：在 `index.html` 顶部的 `.cards` 里加一张卡片，再照着现有的 `<section class="project">` 复制一段；`en/index.html` 同样改一遍（英文页里的图片路径要加 `../`）。
