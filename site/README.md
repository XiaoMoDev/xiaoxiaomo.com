# site/ — 主站静态页面源码

这个目录是主站的可部署根目录，也是 Cloudflare Pages 的 **Build output directory**。

## 当前状态

> **源码不完整，仍不可部署。** 目录里已有一个从 DesignKit 在线预览保存的入口 HTML `XiaoMo · xiaoxiaomo.com _ 个人导航门户.html`（约 1.9 KB），但它不是完整离线源码：
>
> 1. 它引用 `./assets/index-7qkiHsci.js`、`./assets/index-DqbxCrng.css`、`./assets/polyfills-legacy-CEUjClrj.js` 等本地资源，这些 `assets/` 文件目前不在 `site/` 里，页面主体只是 `<div id="root"></div>`，缺 JS/CSS 会显示空白或丢失样式。
> 2. 文件内带有 `<base href="https://aipage.designkit.com/0bmcy1b1a5lazf0b/">`，即使补齐资源，也会继续从 DesignKit 预览域名加载 JS/CSS。
> 3. 文件名含空格、中点和中文，且不是入口名 `index.html`，Cloudflare Pages 默认不会把它当作首页。
>
> 因此不要把它直接改名成 `index.html` 就上线。需要拿到完整导出包：`index.html` + 完整的 `assets/` 资源，并去掉 / 改写 `<base>` 为本地相对路径。
>
> 已检查本机 `Downloads`、`Desktop`、工作区和 WorkBuddy 缓存：只找到两份相同的入口 HTML，没有可用的 `assets` 导出文件。入口中写明的 JS/CSS 位于 DesignKit 预览站的 `.../0bmcy1b1a5lazf0b/assets/` 下，需要由 DesignKit 提供完整下载包后才能本地自托管。

在线预览（不是本目录源码）：<https://aipage.designkit.com/0bmcy1b1a5lazf0b/index.html>

### 当前目录里已有什么

```text
site/
├─ README.md                                      # 本说明
└─ XiaoMo · xiaoxiaomo.com _ 个人导航门户.html    # 在线预览入口页（缺 assets、base 指向预览站，暂不可部署）
```

## 源码到位后，这里应该有什么

```text
site/
├─ index.html                 # 必需：页面入口
├─ README.md                  # 本说明
└─ assets/ 或实际资源目录     # 页面引用的 CSS、JS、图片、字体等本地资源
```

要求：

- 全部资源用相对路径引用（例如 `./assets/...`），不依赖本机绝对路径。
- 主视觉 XM、图标等优先本地 / 内联资源；若源码引用了外部资源，导入后逐一确认可访问。
- 纯静态：不包含后端代码、密钥、Token、`.env` 或需要构建的依赖。
- 不要用 iframe 嵌入 DesignKit 在线预览地址来冒充源码；不要把远程预览页另存后当成完整工程。

## 导入后本地预览

```bash
cd site
python -m http.server 8080
```

打开 <http://localhost:8080>。不要直接双击 `index.html` 判断全部功能，浏览器在 `file://` 下可能限制脚本或模块加载。

## 页面验收清单

导入源码后逐项检查，再把状态改为「可部署」：

- [ ] 首屏可见 `XiaoMo / XiaoMoDev`、`xiaoxiaomo.com` 和大 XM 主视觉，XM 未拉伸、未裁坏。
- [ ] 顶部导航能定位到对应区块，手机端也能操作。
- [ ] 三张模块卡片分别为博客、投资、AI，状态显示「筹备中 / COMING SOON」，没有 `href="#"`、空链接、假按钮或假跳转。
- [ ] GitHub 入口指向 <https://github.com/XiaoMoDev>，新标签页打开并带 `rel="noopener noreferrer"`。
- [ ] 页面没有未提供的邮箱、电话、微信、社交账号、表单、统计数字或履历。
- [ ] 桌面宽度与约 390px 手机宽度下无横向溢出、文字遮挡或卡片重叠。
- [ ] 键盘 Tab 焦点可见；开启「减少动态效果」后内容仍完整可读。
- [ ] 全页不含密钥、内部文档内容或「已上线到 xiaoxiaomo.com」等不实描述。

> 当前只能确认在线预览的可见文案；上述交互与响应式表现需在源码导入后于真实浏览器中实测，尚未实测。

## 模块上线后怎么改

1. 从 [SITE_MAP.md](../docs/SITE_MAP.md) 查到该模块已确认的线上地址。
2. 在 `index.html` 找到对应卡片，去掉「筹备中 / COMING SOON / PENDING RELEASE / STANDBY」等占位状态，把卡片改成真实 `<a>` 链接：
   `<a href="https://blog.xiaoxiaomo.com" target="_blank" rel="noopener noreferrer">…</a>`
3. 同步更新 [PROJECTS.md](../docs/PROJECTS.md) 和根 [README.md](../README.md) 的状态。
4. 本地重新检查：可点击卡片能打开真实子站，未上线卡片仍不假跳转。
