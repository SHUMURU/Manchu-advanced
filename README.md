# 满语进阶自学（manchu-advanced）

一个纯静态网站，只用 HTML、CSS 和 JS，没有后端，也不需要构建工具。手机优先，字号大。所有满文都用穆麟德（Möllendorff）转写，配汉语讲解。圈点满文由浏览器竖排显示，可以随时开关。

**在线阅读**：https://shumuru.github.io/Manchu-advanced/ —— 手机浏览器打开即可，也可以添加到主屏幕。

- **对话篇**（`dialogue/`）：18 课 / 269 句。选自《清文启蒙》《满蒙消遣》《庸言知旨》《满洲实录》，另有 2 课自拟。
- **档案篇**（`archive/`）：13 课 / 175 句，包括真实奏折、朱批套语、5 篇自拟范文、《满洲实录》中的交涉文书、“七大恨”、上谕，以及三田渡碑。
- **词表篇**（`vocab/`）：分 9 个主题，共 7465 条（不重复的有 7346 条）。支持转写、无附加符号的转写、汉字三种搜索方式。
- **语法速查**（`grammar.html`），以及**资料来源与许可**（`sources.html`）。

## 本地预览

```bash
cd manchu-advanced
python3 -m http.server 8000
# 浏览器打开 http://localhost:8000
```
直接双击 `index.html` 也能看。不过有的浏览器在 file:// 下会限制本地字体，建议用上面的方法。

## 部署到 GitHub Pages（浏览器操作，不用命令行）

1. 登录 GitHub，点右上角 **+ → New repository**。名字随意，比如 `manchu-advanced`；选 **Public**（免费账号的 Pages 需要公开仓库）；然后点 **Create repository**。
2. 在新仓库页面点 **uploading an existing file**（或者 **Add file → Upload files**）。
3. 解压 `manchu-advanced.zip`，把**里面的全部内容**拖进上传框：`index.html`、`assets/`、`dialogue/`、`archive/`、`vocab/` 等，`.nojekyll` 也要带上。注意不要把外层文件夹本身拖进去，`index.html` 必须在仓库根目录。拖完点 **Commit changes**。
4. 打开仓库的 **Settings → Pages**。在 **Build and deployment → Source** 里选 **Deploy from a branch**，Branch 选 **main**，文件夹选 **/ (root)**，然后 **Save**。
5. 等 1–2 分钟，刷新这个页面，顶部会出现网址，形如 `https://<用户名>.github.io/manchu-advanced/`。在 iPhone 的 Safari 里打开后，可以“添加到主屏幕”。

要更新内容时，重复第 2–3 步上传，覆盖同名文件即可。

### 用命令行（可选）
```bash
cd manchu-advanced
git init && git add . && git commit -m "init"
git branch -M main
git remote add origin https://github.com/<用户名>/manchu-advanced.git
git push -u origin main
```
之后照第 4 步打开 Pages。

## 内容来源

详见站内的 `sources.html`。简单说：
- 原典都是清代作品，已进入公有领域。维基文库录文的许可是 CC BY-SA 4.0，改正后的录文同样按 CC BY-SA 4.0 提供。
- 译文、注释、讲解、自拟课文都是本稿自己写的。没有使用任何现代出版物的课文、译文或注释。
- 没有把握的地方标了【待核】：对话篇 28 处，档案篇 44 处，词表 47 条。逐条编号列在 [待核清单](待核清单.md)，并已按篇开成总览 Issue（#1 对话篇、#2 档案篇、#3 词表篇），欢迎懂满文的朋友认领核对。

## 发现错误？想参与？

- **转写错了、译文不对**：请到 [Issues](https://github.com/SHUMURU/Manchu-advanced/issues) 提一个，有现成的模板（转写勘误 / 译文商榷 / 待核核对 / 新课建议），照着填位置、原文和依据就行。
- **想帮忙核对【待核】**：看 [待核清单](待核清单.md)，或三个总览 Issue（#1、#2、#3），挑一条回复结论和依据即可。
- 具体规矩见 [参与说明](CONTRIBUTING.md)。

## 文件结构

```
index.html  grammar.html  sources.html  .nojekyll
assets/css/style.css   assets/js/app.js（开关、字号）  assets/js/mnc.js（转写→满文）
assets/fonts/NotoSansMongolian-Regular.woff2（SIL OFL 1.1）
dialogue/d01–d18.html  archive/a01–a13.html  vocab/index.html + data.js
```
