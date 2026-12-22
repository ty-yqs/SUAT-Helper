# SUAT Helper 产品页部署

这是可独立上传到 GitHub 的纯静态站点仓库，不需要构建或安装依赖。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

## GitHub Pages 发布

仓库自带工作流：`.github/workflows/pages.yml`。

1. 把 `web/` 仓库推送到 GitHub。
2. 打开仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。
3. 推送到 `main`（或 `master`）后工作流会自动部署；也可以在 **Actions → Deploy product page → Run workflow** 手动触发。
4. 发布地址通常是 `https://<用户名>.github.io/<仓库名>/`。

工作流会把当前仓库根目录上传为 Pages 静态站点。如果不使用 Actions，也可以在 Pages 设置里改用「Deploy from a branch」并选择仓库根目录。

## 内容与资源

- `index.html` / `styles.css` / `script.js`：页面、样式、移动端菜单与年份。
- `assets/screens/`：900px 宽的 WebP 界面截图，使用 DEMO 虚构数据，来自 App 模拟器。
- `assets/widgets/`：四种尺寸的主屏幕小组件 WebP 预览（`small`、`medium`、`large`、`xlarge`），课程与考试以待办清单形式显示，使用 DEMO 虚构数据。
- `assets/apple-touch-icon.png`、`assets/favicon-32.png`、`assets/favicon.ico`：来自 App Icon。
- `assets/og-cover.png`：1200×630 社交分享封面。
- 所有安装按钮都指向 <https://testflight.apple.com/join/JnzJgz7x>。

部署到自定义域名或 `用户名.github.io/仓库名/` 之后，可以把 `index.html` 中 `og:image` 的 `content="assets/og-cover.png"` 改成对应的绝对 URL，以获得更稳定的社交卡片预览。
