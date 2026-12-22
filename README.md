# SUAT Helper

**深理工助手**

给深圳理工大学同学用的 iOS 校园助手。课表、考试、成绩、学籍信息和系统日历，都整理成干净、顺手的页面。

[**通过 TestFlight 下载 →**](https://testflight.apple.com/join/JnzJgz7x)  
iPhone · iOS 17 及以上 · TestFlight 内测中

<p align="center">
  <img src="assets/og-cover.png" alt="SUAT Helper 产品介绍：把这一学期，放进一屏" width="820">
</p>

## 四个页面，四个每天都要看的入口

- **课表**：一周的课程按星期和节次排开，时间、地点、教师都在手边。左右滑动切换周次，点按课程查看完整详情。
- **考试**：未结束和已结束的考试分开显示，日期、时间、考场、座位号与倒计时一张卡片看全。
- **成绩**：按学期查看官方成绩、学分和绩点；学期概览直接显示本地计算的加权 GPA。
- **我的**：只展示姓名、学号、院系、专业、书院五项学籍信息，刷新数据、退出登录和日历同步也收在这里。

## 把课表，变成日程

在「我的」里选择学期和提前提醒时间，就能把课表或考试写进 iPhone 的系统日历。

- 默认选择最新学期，也可以回看其他学期
- 提前提醒默认「无」，可选提前 5 / 15 / 30 分钟、1 小时或 1 天
- 课表写入 **SUAT课表**，考试写入 **SUAT考试**
- 重复同步只替换本应用生成的旧日程，不重复堆积，也不影响你手动添加的日程

## 打开就有，没网也能看

成功读取后，课表、考试、成绩与学籍信息会保存为一份本地快照。

- 打开 App、切换标签、切换学期和周次都只读本地快照，不自动联网
- 只有下拉刷新或点「我的 → 刷新数据」时，才会重新读取教务系统
- 刷新失败时保留上一份内容
- 登录失效时，可以选择重新登录，也可以先继续浏览之前保存的内容

## 只读访问，数据留在本机

- 教务请求全部为只读获取，不提供选课、退课、申请或修改成绩的入口
- 手机号与短信验证码只提交给学校统一认证，不保存密码；登录会话保存在系统钥匙串
- 只有主动同步日历才会请求日历权限
- 退出登录会清除本机保存的会话与快照

SUAT Helper 是独立开发的第三方工具，非深圳理工大学官方产品。课表、考试与成绩信息以学校教务系统为准。

## 界面一览

<table>
  <tr>
    <td align="center"><img src="assets/screens/timetable.webp" width="190" alt="SUAT Helper 课表界面"><br><sub>课表</sub></td>
    <td align="center"><img src="assets/screens/exams.webp" width="190" alt="SUAT Helper 考试安排界面"><br><sub>考试安排</sub></td>
    <td align="center"><img src="assets/screens/grades.webp" width="190" alt="SUAT Helper 成绩界面"><br><sub>成绩</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/profile.webp" width="190" alt="SUAT Helper 我的页面"><br><sub>我的</sub></td>
    <td align="center"><img src="assets/screens/calendar.webp" width="190" alt="SUAT Helper 日历同步弹窗"><br><sub>日历同步</sub></td>
    <td align="center"><img src="assets/screens/login.webp" width="190" alt="SUAT Helper 登录界面"><br><sub>登录</sub></td>
  </tr>
</table>

以上界面均为示意，数据为虚构示例。

## 安装

1. 点击 [TestFlight 邀请链接](https://testflight.apple.com/join/JnzJgz7x)
2. 按提示在 iPhone 上安装 Apple TestFlight 与测试版
3. 使用学校统一身份认证的手机号和短信验证码登录

需要 iOS 17 或更新版本。测试版持续更新，可能会带上尚未完成的功能。

## 关于这个产品页

本目录就是 SUAT Helper 的 GitHub Pages 产品页源码，一个零依赖的静态站点：`index.html`、`styles.css`、`script.js`，以及 `assets/` 里的界面截图、应用图标和分享封面。页面适配手机与桌面，支持移动菜单、锚点导航和 FAQ 展开。

本地预览与 GitHub Pages 部署方式见 [DEPLOYMENT.md](DEPLOYMENT.md)。

---

[在 TestFlight 中体验 SUAT Helper →](https://testflight.apple.com/join/JnzJgz7x)
