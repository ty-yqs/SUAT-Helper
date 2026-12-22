# SUAT Helper 产品页部署

这个目录是可直接部署到 GitHub Pages 的纯静态站点，不需要构建或安装依赖。

## 本地预览

```bash
cd web
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## 上传到 GitHub 后发布

仓库已带一个可选工作流：[`../.github/workflows/pages.yml`](../.github/workflows/pages.yml)。

1. 把整个仓库（包括 `web/` 和 `.github/workflows/pages.yml`）推送到 GitHub。
2. 打开仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。
3. 推送到 `main`（或 `master`）后工作流会自动运行；也可以到 **Actions → Deploy product page → Run workflow** 手动触发。
4. 发布地址通常是 `https://<你的用户名>.github.io/<仓库名>/`。

如果你不使用 Actions，也可以把 `web/` 里的全部文件复制到仓库根目录（或 `docs/`），然后在 Pages 设置里选择对应目录。

## 内容与资源

- `index.html` / `styles.css` / `script.js`：页面、样式、移动端菜单与年份。
- `assets/screens/`：900px 宽的 WebP 界面截图，使用 DEMO 虚构数据，来自 App 模拟器。
- `assets/apple-touch-icon.png`、`assets/favicon-32.png`、`assets/favicon.ico`：来自 App Icon。
- `assets/og-cover.png`：1200×630 社交分享封面。
- 所有下载按钮都指向 <https://testflight.apple.com/join/JnzJgz7x>。

部署到自定义域名或 `用户名.github.io/仓库名/` 之后，可以把 `index.html` 中 `og:image` 的 `content="assets/og-cover.png"` 改成对应的绝对 URL，以获得更稳定的社交卡片预览。
