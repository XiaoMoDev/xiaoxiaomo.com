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
| 独立页面源码进入 `site/` | ⬜ 未完成：已有一个预览入口 HTML，但缺少 `assets/`，`<base>` 仍指向 DesignKit 预览域名 |
| 本地 Git 仓库 | ✅ 已初始化（`main` 分支） |
| GitHub 远程仓库 | ⬜ 待创建 / 待推送 |
| Cloudflare Pages 项目 | ⬜ 待创建 |
| 自定义域名 `xiaoxiaomo.com` | ⬜ 待绑定 |

> 在源码进入 `site/` 之前，**不要执行第 3 步之后的部署**：输出目录没有页面，上线会是 404 或空目录页。

## 1. 前置条件

- GitHub 账号：<https://github.com/XiaoMoDev>
- Cloudflare 账号
- 已拥有域名 `xiaoxiaomo.com`
- 本地已安装 Git；用于本地预览的 Python 3（可选）

## 2. 把页面源码导入 `site/`

1. 取得 DesignKit 生成的独立页面源码（至少包含 `index.html`，以及它引用的 CSS / JS / 图片 / 字体等全部本地资源）。
2. 按原相对路径放入 `site/`，例如：

```text
site/
├─ index.html
└─ assets/（或源码实际使用的目录名）
```

3. 确认页面使用**相对路径**引用资源（如 `./assets/...`），不要把资源写成某台机器上的绝对路径。
4. 本地预览验证：

```bash
cd site
python -m http.server 8080
```

打开 <http://localhost:8080> 检查。不要在 `file://` 下判断页面是否正常，部分脚本在本地文件协议下会失效。

> 若暂时拿不到独立源码：不要用 iframe 嵌入在线预览地址冒充源码，也不要把远程预览页另存后当作完整工程直接上线。先保留在线链接，待源码导出后再继续。

## 3. 创建 GitHub 仓库并推送

1. 登录 GitHub，在 `XiaoMoDev` 账号下新建仓库，建议名称 `xiaoxiaomo.com`，可见性 Public 或 Private 均可（Cloudflare Pages 连接 Private 仓库需要授权）。
2. **不要**在 GitHub 端勾选初始化 README / .gitignore / License，避免与本地已提交内容冲突。
3. 在本地仓库根目录执行（当前目录 `D:\data\code\github\XiaoMoDev`）：

```bash
git remote add origin https://github.com/XiaoMoDev/xiaoxiaomo.com.git
git push -u origin main
```

如果使用 SSH，把远程地址换成 `git@github.com:XiaoMoDev/xiaoxiaomo.com.git`。

> 当前文档没有执行过远程创建、`git remote add` 或 `git push`；这些需要你先在 GitHub 创建好仓库并授权。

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
