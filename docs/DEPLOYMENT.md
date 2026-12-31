# 部署手册：GitHub + Cloudflare Pages

主站是纯静态单页，不需要服务器、数据库、登录或构建工具。最终链路：

```text
本地修改 → git commit → push 到 GitHub（XiaoMoDev/xiaoxiaomo.com）
        → Cloudflare Pages 自动拉取 main 分支
        → 发布 site/ 目录 → 绑定 xiaoxiaomo.com
```

## 0. 当前进度

| 步骤 | 状态 |
| --- | --- |
| 主页设计首版 | ✅ 已生成：<https://aipage.designkit.com/0bmcy1b1a5lazf0b/index.html> |
| 独立页面源码进入 `site/` | ✅ 已完成：从 DesignKit「XiaoMo个人网站.zip」解压，`index.html` + `assets/` 共 6 个资源，全部本地相对引用 |
| 本地静态访问检查 | ✅ `/`、JS、CSS、logo、icon 均返回 200（仅 HTTP 检查，交互未实测） |
| 本地 Git 仓库 | ✅ 已初始化（`main` 分支） |
| GitHub 远程仓库 | ✅ 已创建并同步：`git@github.com:XiaoMoDev/xiaoxiaomo.com.git` |
| Cloudflare Pages 项目 | ⬜ 待创建（现在可以开始） |
| 自定义域名 `xiaoxiaomo.com` | ⬜ 待绑定 |

> 源码已完整进入 `site/`，可以从第 4 步开始配置 Cloudflare Pages 与域名。

## 1. 前置条件

- GitHub 账号：<https://github.com/XiaoMoDev>
- Cloudflare 账号
- 已拥有域名 `xiaoxiaomo.com`
- 本地已安装 Git；用于本地预览的 Python 3（可选）

## 2. 页面源码进入 `site/`（已完成）

`site/` 当前已经是可直接部署的完整构建产物：

```text
site/
├─ index.html
├─ assets/
│  ├─ index-7qkiHsci.js
│  ├─ index-DqbxCrng.css
│  ├─ logo.png
│  ├─ icon.png
│  ├─ polyfills-legacy-CEUjClrj.js
│  └─ index-legacy-BOmlRXs6.js
└─ README.md
```

来源：DesignKit 文件面板中的 `XiaoMo个人网站.zip`（290,281 字节，已校验归档完整）。`index.html` 使用 `./assets/...` 相对引用，不含 `<base>`，不依赖预览域名；旧的 1.9 KB 预览入口已从仓库移除。

如需本地复查：

```bash
cd site
python -m http.server 8080
```

打开 <http://localhost:8080> 检查。不要在 `file://` 下判断页面是否正常，部分模块脚本在本地文件协议下会失效。静态文件与引用已通过本地 HTTP 访问检查；浏览器交互尚未实测。

> 如果以后重新从 DesignKit 导出，请确认拿到的是「XiaoMo个人网站.zip」这类包含 `index.html` 和 `assets/` 的完整包，而不是只带 `<base href="https://aipage.designkit.com/...">` 的单个预览入口 HTML。

## 3. GitHub 仓库与推送（已完成）

- 仓库已创建：<https://github.com/XiaoMoDev/xiaoxiaomo.com>
- 本地 `origin` 已配置为 `git@github.com:XiaoMoDev/xiaoxiaomo.com.git`（SSH）。
- 本地 `main` 已跟踪 `origin/main`，包含主页源码与文档的最新提交已推送到 GitHub。

后续日常更新只需：

```bash
git add <改动文件>
git commit -m "说明本次改动"
git push
```

如果换一台机器重新克隆，使用 `git clone git@github.com:XiaoMoDev/xiaoxiaomo.com.git`（需先配置该机器的 GitHub SSH Key），无需再次 `git remote add`。

## 4. 创建 Cloudflare Pages 项目

入口：Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**。

| 设置项 | 填写值 | 说明 |
| --- | --- | --- |
| 连接仓库 | `XiaoMoDev/xiaoxiaomo.com` | 授权 Cloudflare 读取该仓库 |
| Project name | `xiaoxiaomo-home`（可自定） | 会生成 `*.pages.dev` 预览域名 |
| Production branch | `main` | 与本地主分支一致 |
| Framework preset | `None` | 纯静态 HTML，不依赖框架 |
| Build command | 留空 | 不需要构建 |
| Build output directory | `site` | 页面源码所在目录 |
| Root directory | 留空（仓库根目录） | 除非以后调整了仓库结构 |

保存并部署。成功后 Cloudflare 会给出一个 `https://<project>.pages.dev` 地址，先打开它验证：

- 页面能正常加载，样式、主视觉、脚本无缺失；
- GitHub 入口指向 <https://github.com/XiaoMoDev>；
- 三个模块卡片显示「筹备中」，没有假跳转；
- 手机宽度下文字与卡片不横向溢出。

## 5. 绑定自定义域名 `xiaoxiaomo.com`

1. 进入 Cloudflare Pages 项目 → **Custom domains** → **Set up a custom domain**。
2. 输入 `xiaoxiaomo.com`，按向导确认 DNS 记录。
3. 如域名尚未接入 Cloudflare：先把 `xiaoxiaomo.com` 添加到 Cloudflare，按 Cloudflare 分配的 nameserver 到域名注册商处修改 DNS 服务器，等待生效后再完成自定义域名绑定。
4. 建议同时添加 `www.xiaoxiaomo.com`，并把其中一个 301 跳转到另一个（通常把 `www` 跳转到裸域 `xiaoxiaomo.com`）；可在 Cloudflare 的 Redirect Rules / Bulk Redirects 中配置。
5. 在 SSL/TLS 设置中使用 **Full (strict)**；等待证书状态变为 Active。
6. 验证：`https://xiaoxiaomo.com` 打开正常，`http://` 自动跳转到 `https://`。

> 域名绑定、DNS 生效和证书签发由 Cloudflare 完成，本仓库和 DesignKit 不能代为完成，也不承诺生效时间。

## 6. 后续更新与回滚

- **日常更新**：修改 `site/` → `git add` → `git commit` → `git push`；Production 分支 `main` 的新提交会自动触发部署。
- **预览部署**：向非 `main` 分支推送或开 Pull Request，Cloudflare Pages 通常会生成预览地址，用于上线前检查。
- **回滚**：Cloudflare Pages 项目 → Deployments，选择上一个成功版本执行 Rollback。
- **改完内容后**：同步更新 `docs/PROJECTS.md` 和本手册里的状态表。

## 7. 常见问题

| 现象 | 优先检查 |
| --- | --- |
| 部署成功但打开 404 | Build output directory 是否填 `site`；`site/` 下是否存在 `index.html`（小写、无拼写错误） |
| 页面无样式 / 无脚本 | 资源是否完整导入；源码是否使用相对路径；构建输出目录是否包含了资源文件夹 |
| 首页模块卡片点不动 | 这是当前有意行为：子模块尚未上线，不应出现假链接；上线后按 `docs/SITE_MAP.md` 切换 |
| 自定义域名一直 Pending | 域名 NS 是否已切到 Cloudflare；DNS 记录是否与 Pages 向导一致；证书是否仍在签发 |
| `www` 能开但裸域不能开（或相反） | 两个主机名是否都添加并绑定；跳转规则是否配置正确 |
| 更新后看到的还是旧页面 | 确认新提交已推到 `main` 且部署成功；检查浏览器 / Cloudflare 缓存 |

## 8. 安全与边界

- 不把 API Key、Token、Cloudflare 凭据写入仓库、前端代码或聊天文档。
- 前端保持纯静态：没有表单提交、支付、登录或数据收集，除非后续有独立授权和能力。
- Cloudflare Pages 的 Git 连接授权在 Cloudflare 控制台完成，不存入本仓库。
