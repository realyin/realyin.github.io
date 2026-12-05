# realyin.github.io

个人作品主页，介绍：

- [Scope Lineage](https://github.com/realyin/scope-lineage)
- [阅见 Gist](https://github.com/realyin/yuejian-reader)（仓库目前私有，页面上暂不放链接）
- [鲸醒 WhaleUp](https://github.com/realyin/whale-up)

纯静态页面（`index.html` + `assets/`），没有构建步骤，由 GitHub Pages 直接托管。

本地预览：

```bash
python3 -m http.server 8765
```

然后打开 http://localhost:8765 。

加新项目：在 `index.html` 顶部的 `.cards` 里加一张卡片，再照着现有的 `<section class="project">` 复制一段。
