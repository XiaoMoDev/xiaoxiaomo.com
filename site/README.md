# site/ — 主站静态页面源码

这个目录是主站的部署根目录，也是 Cloudflare Pages 的 **Build output directory**。

## 当前状态

✅ **源码已补齐，可直接部署。**

页面源码来自 DesignKit 文件面板中的 `XiaoMo个人网站.zip`（290,281 字节，已校验压缩包完整）；已解压为以下结构，旧的预览入口 HTML（`XiaoMo · xiaoxiaomo.com _ 个人导航门户.html`）已移除。

```text
site/
├─ index.html                         # 页面入口（1,841 字节）
├─ assets/
│  ├─ index-7qkiHsci.js               # 现代浏览器主脚本（257,464 字节）
│  ├─ index-DqbxCrng.css              # 样式表（28,444 字节）
│  ├─ logo.png                        # 首屏大 XM 主视觉（96,952 字节）
│  ├─ icon.png                        # 浏览器标签图标（864 字节）
│  ├─ polyfills-legacy-CEUjClrj.js    # 旧浏览器 polyfill（227,164 字节）
│  └─ index-legacy-BOmlRXs6.js        # 旧浏览器兼容脚本（359,698 字节）
└─ README.md                          # 本说明
```

`index.html` 已使用 `./assets/...` 相对路径，不含 `<base>`，也不依赖 `aipage.designkit.com` 预览域名；GitHub 主页链接已确认是 <https://github.com/XiaoMoDev>，带 `target="_blank"` 和 `rel="noopener noreferrer"`。

## 本地预览

```bash
cd site
python -m http.server 8080
```

打开 <http://localhost:8080>。不要直接双击 `index.html` 判断全部功能，浏览器在 `file://` 下可能限制模块脚本。

已完成的本地检查：

- `/`、`index.html` 引用的 JS / CSS、`assets/logo.png`、`assets/icon.png` 经本地静态服务访问均返回 200；
- 页面入口引用的 4 个本地文件均存在，资源内无预览域名残留；
- 未发现 `mailto:` 或编造的联系方式。

## 部署设置

Cloudflare Pages 连接仓库 `XiaoMoDev/xiaoxiaomo.com` 后：

| 设置项 | 填写值 |
| --- | --- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | 留空 |
| Build output directory | `site` |

完整步骤见 [docs/DEPLOYMENT.md](../docs/DEPLOYMENT.md)。

## 页面验收清单

以下交互项**尚未在浏览器中实测**（当前没有已授权的宿主浏览器工具），部署到 Cloudflare Pages 后请在真实浏览器中逐项确认：

- [ ] 首屏可见 `XiaoMo / XiaoMoDev`、`xiaoxiaomo.com` 和大 XM 主视觉，XM 未拉伸、未裁坏。
- [ ] 顶部导航能定位到对应区块，手机端也能操作。
- [ ] 三张模块卡片分别为博客、投资、AI，状态显示「筹备中 / COMING SOON」，没有假跳转或无效链接。
- [ ] GitHub 入口指向 <https://github.com/XiaoMoDev>，新标签页打开。
- [ ] 桌面宽度与约 390px 手机宽度下无横向溢出、文字遮挡或卡片重叠。
- [ ] 键盘 Tab 焦点可见；开启「减少动态效果」后内容仍完整可读。
- [ ] 浏览器控制台无资源 404 或脚本报错。

## 模块上线后怎么改

1. 从 [SITE_MAP.md](../docs/SITE_MAP.md) 查到该模块已确认的线上地址。
2. 修改 `index.html` 所引用的页面源码，将对应卡片的「筹备中 / COMING SOON」占位状态换成真实 `<a>` 链接（建议 `target="_blank" rel="noopener noreferrer"`）。
3. 同步更新 [PROJECTS.md](../docs/PROJECTS.md) 和根 [README.md](../README.md) 的状态。
4. 本地重新检查：可点击卡片能打开真实子站，未上线卡片仍不假跳转。

## 备份说明

DesignKit 另外提供了 `XiaoMo个人网站-单文件版.html`（约 417 KB，脚本、样式、logo、图标全部内嵌），适合离线保存或作为备用；本仓库当前不重复存放该文件，主站以 `site/` 的 `index.html + assets/` 完整版为准。
