# SUAT Helper 产品页部署

这是可独立上传到 GitHub 的纯静态站点仓库，不需要构建或安装依赖。页面只读取同目录的 `android-latest.json` 来获取 Android 最新版本。

## 本地预览

```bash
python3 -m http.server 8000
# 打开 http://localhost:8000
```

`android-latest.json` 是从云端更新清单生成的下载快照，Android 下载按钮会在页面加载后自动读取它。云端发布了新的 Android 版本后，可在本目录执行：

```bash
python3 refresh_android_manifest.py
```

脚本只更新本地的 `android-latest.json`，不会修改云端数据。

## GitHub Pages 发布

仓库自带工作流：`.github/workflows/pages.yml`。

1. 把 `web/` 仓库推送到 GitHub。
2. 打开仓库 **Settings → Pages → Build and deployment**，把 **Source** 设为 **GitHub Actions**。
3. 推送到 `main`（或 `master`）后工作流会自动部署；也可以在 **Actions → Deploy product page → Run workflow** 手动触发。
4. 工作流带有每 15 分钟一次的定时任务：部署前执行 `python3 refresh_android_manifest.py`，从云端清单刷新 Android 下载快照后再发布。云端拉取失败时沿用仓库里已有的快照（`continue-on-error`）。
5. 当前正式地址是 <https://suathelper.yanqs.me/>；仓库默认的 GitHub Pages 地址通常为 `https://<用户名>.github.io/<仓库名>/`。

工作流会把当前仓库根目录上传为 Pages 静态站点。如果不使用 Actions，也可以在 Pages 设置里改用「Deploy from a branch」并选择仓库根目录；这种方式不会自动刷新 Android 版本快照，需要发布新版本后手动执行 `python3 refresh_android_manifest.py` 并提交。

## App Store 兜底提示

首页两个 App Store 按钮带有 `data-app-store-download`。点击时 `script.js` 保持链接的默认跳转行为，同时用原生 `<dialog>` 打开「没跳转？」提示：引导用户用默认浏览器访问主页、复制主页链接（`https://suathelper.yanqs.me/`），或在 App Store 搜索「SUAT Helper」。弹窗支持右上角关闭、`知道了`、按 `Esc` 和点击遮罩关闭，复制按钮有成功/失败反馈。

## Android 版本信息

网页不直接读取云端的 `latest.json`，而是读取同源的 `android-latest.json`：

```json
{
  "apkUrl": "https://636c-cloud2-d1gbjipxm9c21dd8d-1464135428.tcb.qcloud.la/SUATHelper_Android/SUATHelper-3.0.1-vc30001.apk",
  "schema": 1,
  "sizeBytes": 3669866,
  "versionCode": 30001,
  "versionName": "3.0.1"
}
```

- 来源：<https://636c-cloud2-d1gbjipxm9c21dd8d-1464135428.tcb.qcloud.la/SUATHelper_Android/latest.json>（与 Android 客户端使用同一份更新清单）。
- 生成：`python3 refresh_android_manifest.py`。脚本带防缓存参数读取云端清单，校验 `versionCode`、`versionName`、`apkUrl`、`sizeBytes` 后原子写入快照，并保留 `schema`。
- 字段：只保留网页需要的字段。云端清单里的 `releaseNotes`（更新日志）不会被写入快照，页面也不会显示更新日志。
- 页面：`script.js` 在页面加载时读取快照，把 Android 下载按钮指向 `apkUrl`，并显示「最新版本 x.y.z · 大小」。`apkUrl` 指向带版本号的文件，响应含 `Content-Disposition: attachment`，点击即直接下载 APK。
- 为什么用快照：云存储响应目前没有 CORS 头，浏览器不能直接跨域读取 `latest.json`；同源快照让静态页无需后端或第三方代理也能显示最新版本。
- 延迟：云端发布新 APK 后，GitHub Actions 下一次定时运行（每 15 分钟，可能有调度延迟）会自动更新；也可在 Actions 里手动运行工作流。本地预览则手动运行刷新脚本。

## 内容与资源

- `index.html` / `privacy.html` / `styles.css` / `script.js`：页面、隐私政策、样式、移动端菜单、年份、Android 下载按钮与 App Store 兜底弹窗。
- `refresh_android_manifest.py` / `android-latest.json`：从云端更新清单生成网页使用的 Android 下载版本快照。
- `assets/screens/`：900px 宽的 WebP 界面截图（课表、考试、成绩、学籍、登录、日历同步、校园巴士），使用虚构示例数据，来自 App 模拟器。
- `assets/search-assets/`：README 使用的 21:9 产品页头图，来自 `screenshots/zh-Hans/search-assets/` 的 3840 × 1646 中文版本。
- `assets/widgets/`：四种尺寸的主屏幕小组件 WebP 预览（`small`、`medium`、`large`、`xlarge`），课程与考试以待办清单形式显示，使用 DEMO 虚构数据。
- `CNAME`：自定义域名 `suathelper.yanqs.me`。
- `assets/apple-touch-icon.png`、`assets/favicon-32.png`、`assets/favicon.ico`：来自 App Icon。
- `assets/og-cover.png`：1200×630 社交分享封面。
- iOS 安装按钮都指向 <https://apps.apple.com/us/app/suat-helper/id6850269451>。Android 下载按钮的 `href` 由 `script.js` 根据 `android-latest.json` 填入，初始禁用并在加载成功后启用。
- 安装入口统一为 App Store 与 Android APK，不再包含测试分发平台的邀请链接。

`index.html` 的 `og:image`、`og:url` 和 canonical 已使用正式域名 `https://suathelper.yanqs.me/`。更换域名时需要同步修改这些地址，以及 App 内隐私政策的在线版本链接。
