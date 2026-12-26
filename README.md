# SUAT Helper（深理工助手）

产品页：<https://suathelper.yanqs.me/>

在 iOS 与 Android 手机上查看深圳理工大学的课表、考试安排、成绩、学籍信息，以及深理工校园巴士 A/B 线实时到站。课程和考试可以添加到系统日历，也可以显示在主屏幕小组件里。未登录也能查看巴士到站。

iPhone 用户可前往 [App Store](https://apps.apple.com/us/app/suat-helper/id6850269451) 下载，需要 iOS 17 或更新版本。点击 App Store 按钮后，页面还会弹出「没跳转？」提示，提供用默认浏览器打开主页、复制主页链接和在 App Store 搜索「SUAT Helper」的兜底方法。Android 用户可在[产品页下载区](https://suathelper.yanqs.me/#download)下载最新版 APK，需要 Android 8.0 或更新版本；页面会自动读取当前最新版本并直接下载。

<p align="center">
  <img src="assets/search-assets/product-page-header-21x9-3840x1646.png" alt="SUAT Helper 功能介绍：查课表、考试和成绩，未登录也能查看校园巴士实时到站" width="820">
</p>

## 功能

- **课表**按星期和节次显示。左右滑动可以换周，点开课程可查时间、教室和任课老师。
- **考试**可按学期查看，分为「未结束」和「已结束」。考试卡片显示时间、考场和座位号。
- **成绩**可按学期查看。学分、绩点和过程成绩来自教务系统，学期 GPA 由 App 按学分加权计算。
- **巴士**展示深理工校园巴士 A/B 线实时到站。进入页面后自动定位并选中最近的校园巴士站，也可以手动换站；显示还有几站、约几分钟和预计到站时间。
- **我的**显示姓名、学号、院系、专业和书院，也可以刷新数据、同步日历或退出登录。

未登录时五个标签页都可以打开：巴士页正常工作，课表、考试、成绩显示空态；「我的」页提供登录入口。

## 主屏幕小组件

提供小号、中号、大号和超大号四种尺寸。小组件把接下来的课程与考试排成待办清单：小号显示下一节课和下一场考试，中号、大号和超大号按时间列出更多项目。

小组件跟随 App 当前选择的学期，读取 App 保存在本机的课表和考试，不单独联网。iPhone 的 4×6 超大号需要 iOS 27 或更新版本，iPad 也提供超大号；Android 版也提供四种尺寸。

<p align="center">
  <img src="assets/widgets/xlarge.webp" width="240" alt="SUAT Helper 超大号小组件：课程与考试以待办清单形式显示">
</p>

## 日历同步

在「我的」里点「同步课表到日历」或「同步考试到日历」，选好学期和提醒时间后授权同步。课程和考试分别写入「SUAT课表」和「SUAT考试」。

提醒默认关闭，可选提前 5、15 或 30 分钟、1 小时或 1 天。再次同步同一类日程时，App 会用所选学期的内容替换之前导入的日程。手动添加的日程会保留。

## 刷新与离线查看

登录后首次打开时会联网读取教务信息。之后打开 App 或切换学期、周次时显示上次保存的内容，需要更新时下拉页面或在「我的」里点「刷新数据」。

如果刷新时提示登录过期，App 会清除本地教务缓存并回到登录页；重新登录即可恢复。退出登录也会清除本机保存的登录状态和教务信息。

## 数据与隐私

App 只读取教务信息和校园巴士到站信息。手机号和短信验证码只提交给学校统一身份认证，登录会话在 iOS 上保存在系统钥匙串，在 Android 上使用 Android Keystore 加密后保存在 App 私有存储中。主动同步日历时，App 会请求日历权限。巴士页的定位只在手机本机用于选择最近站点，查询时只发送所选站点坐标。

SUAT Helper 由第三方独立开发，与学校无隶属关系。教务信息以学校教务系统为准。

完整隐私政策见 [privacy.html](privacy.html)。

## 界面一览

<table>
  <tr>
    <td align="center"><img src="assets/screens/timetable.webp" width="190" alt="SUAT Helper 课表界面"><br><sub>课表</sub></td>
    <td align="center"><img src="assets/screens/exams.webp" width="190" alt="SUAT Helper 考试安排界面"><br><sub>考试安排</sub></td>
    <td align="center"><img src="assets/screens/grades.webp" width="190" alt="SUAT Helper 成绩界面"><br><sub>成绩</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/bus.webp" width="190" alt="SUAT Helper 校园巴士页面"><br><sub>校园巴士</sub></td>
    <td align="center"><img src="assets/screens/profile.webp" width="190" alt="SUAT Helper 我的页面"><br><sub>我的</sub></td>
    <td align="center"><img src="assets/screens/calendar.webp" width="190" alt="SUAT Helper 日历同步弹窗"><br><sub>日历同步</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screens/login.webp" width="190" alt="SUAT Helper 登录界面"><br><sub>登录</sub></td>
    <td></td>
    <td></td>
  </tr>
</table>

以上界面均为示意，数据为虚构示例。

## 网站源码

本目录包含 GitHub Pages 所需的 HTML、CSS、JavaScript 和图片。本地预览和部署步骤见 [DEPLOYMENT.md](DEPLOYMENT.md)。
