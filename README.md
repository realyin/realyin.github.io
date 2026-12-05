# realyin.github.io

个人作品主页，介绍：

- [Scope Lineage](https://github.com/realyin/scope-lineage)
- [阅见 Gist](https://github.com/realyin/yuejian-reader)（仓库目前私有，页面上暂不放链接）
- [鲸醒 WhaleUp](https://github.com/realyin/whale-up)

纯静态页面，没有构建步骤，由 GitHub Pages 直接托管：

- `index.html`：中文版
- `en/index.html`：英文版（`/en/`）
- `assets/site.css`：两个页面共用的样式
- `assets/site.js`：三个互动演示（血缘图、阅读工具、刷视频滑块），文字写在 HTML 里，中英文共用
- `assets/whaleup/`：图片

本地预览：

```bash
python3 -m http.server 8765
```

然后打开 http://localhost:8765 。

加新项目：在首屏 `.qs` 里加一个问题，再照着现有的 `<section class="proj">` 复制一段；`en/index.html` 同样改一遍（英文页里的图片路径要加 `../`）。

改了 `assets/site.css` 或 `assets/site.js` 后，把两个页面里引用它们的 `?v=` 版本号改成新的值（比如当前时间），否则访客的浏览器可能最多 10 分钟内还在用旧文件，页面会错乱。
