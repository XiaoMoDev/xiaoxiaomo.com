# 部署手册：GitHub + Cloudflare Workers 静态资源

主站是纯静态单页，不需要构建工具。当前采用 **Cloudflare Workers 静态资源（Static Assets）** 托管，配置在仓库根目录的 `wrangler.jsonc`，发布目录为 `site/`。

```text
本地修改 → git commit → push 到 GitHub（XiaoMoDev/xiaoxiaomo.com）
        → wrangler deploy（读取 site/ 上传静态资源）
        → https://xiaoxiaomo.jason-tangxd.workers.dev
        → 后续绑定 xiaoxiaomo.com
```

> 为什么是 Workers 而不是 Pages：Cloudflare 当前文档推荐新项目优先使用 Workers（静态资源请求免费且不限量，后续要加 AI / D1 / KV / API 时不用迁移）。Pages 仍受支持，两者对纯静态站点效果接近。详见文末对比。

## 0. 当前进度

| 步骤 | 状态 |
| --- | --- |
| 主页设计首版 | ✅ 已生成：<https://aipage.designkit.com/0bmcy1b1a5lazf0b/index.html> |
| 独立页面源码进入 `site/` | ✅ 已完成：`index.html` + `assets/` 共 6 个资源，全部本地相对引用 |
| 本地静态访问检查 | ✅ `/`、JS、CSS、logo、icon 均返回 200（仅 HTTP 检查，交互未实测） |
| GitHub 仓库 | ✅ 已同步：<https://github.com/XiaoMoDev/xiaoxiaomo.com> |
| Workers 项目 `xiaoxiaomo` | ✅ 已部署：<https://xiaoxiaomo.jason-tangxd.workers.dev>（Version ID `adac14ec-5e0d-4684-95a3-7f6ade58c4f7`） |
| 线上资源检查 | ✅ 页面与 CSS/JS 可访问；Wrangler 仅上传 7 个站点文件，`README.md` 未公开 |
| 自定义域名 `xiaoxiaomo.com` | ⬜ 待绑定（域名尚未接入 Cloudflare） |
| Git 推送自动部署 | ⬜ 未配置（当前用 `wrangler deploy` 手动部署） |

## 1. 前置条件

- GitHub 账号：<https://github.com/XiaoMoDev>
- Cloudflare 账号（Account ID：`bc1f3a41fe30b1716837a107ef721be0`）
- 域名 `xiaoxiaomo.com`（当前 DNS 在阿里云 / 万网：NS 为 `dns9.hichina.com`、`dns10.hichina.com`）
- 本地 Node.js 18+ 与网络（Wrangler 通过 `npx` 运行）

## 2. 站点源码目录

`site/` 是发布根目录：

```text
site/
├─ index.html
├─ .assetsignore                      # 排除 README 等非站点文件，不对外发布
├─ assets/
│  ├─ index-7qkiHsci.js
│  ├─ index-DqbxCrng.css
│  ├─ logo.png
│  ├─ icon.png
│  ├─ polyfills-legacy-CEUjClrj.js
│  └─ index-legacy-BOmlRXs6.js
└─ README.md                          # 仅仓库内说明，不发布
```

配套配置（仓库根目录）：

```jsonc
// wrangler.jsonc
{
  "name": "xiaoxiaomo",
  "compatibility_date": "2026-12-31",
  "assets": {
    "directory": "./site"
  }
}
```

本地预览：

```bash
cd site
python -m http.server 8080
```

打开 <http://localhost:8080>。不要在 `file://` 下判断页面是否正常。

## 3. 用 Wrangler 部署

API 令牌不进入仓库，保存在本机：`C:\Users\IKAS\.cloudflare\xiaoxiaomo.token`（仅当前用户可读）。

```bash
cd D:/data/code/github/XiaoMoDev
export CLOUDFLARE_API_TOKEN="$(cat "$HOME/.cloudflare/xiaoxiaomo.token")"
export CLOUDFLARE_ACCOUNT_ID="bc1f3a41fe30b1716837a107ef721be0"
npx --yes wrangler deploy
```

部署成功后会输出 `https://xiaoxiaomo.jason-tangxd.workers.dev` 与新的 Version ID。只上传 `wrangler.jsonc` 指定的 `site/` 目录；`site/.assetsignore` 已排除 `README.md` 与 `.assetsignore` 自身。

> 令牌已在对话中明文出现过，建议在 Cloudflare 控制台 **My Profile → API Tokens** 撤销并重新生成，再更新本机令牌文件。

## 4. 绑定自定义域名 `xiaoxiaomo.com`

当前限制：`xiaoxiaomo.com` 不在 Cloudflare 账号里，且所用 API 令牌没有 `zone.create` 权限，所以这一步需要手动操作。

1. Cloudflare Dashboard → **Add a domain / 添加站点**，输入 `xiaoxiaomo.com`，选择 Free 计划。
2. 到域名注册商（阿里云 / 万网）把 NS 从 `dns9.hichina.com`、`dns10.hichina.com` 改为 Cloudflare 分配的两条 nameserver，等待生效。
3. 在 Cloudflare 的 `xiaoxiaomo.com` 区域里为 Workers 绑定自定义域名（**Workers & Pages → xiaoxiaomo → Settings → Domains & Routes → Add Custom Domain**），添加 `xiaoxiaomo.com`，建议同时添加 `www.xiaoxiaomo.com`。
4. 如需 `www` 跳裸域，用 Redirect Rules 配置 301。
5. 验证：`https://xiaoxiaomo.com` 打开正常，HTTPS 证书生效，`http://` 自动跳 HTTPS。

> 绑定前注意：该域名原有一条 A 记录 `101.200.186.38`（阿里云）。切换 NS 后以 Cloudflare 区域内的解析记录为准，不要在 Cloudflare 里保留指向旧站点的冲突记录。

## 5. Git 自动部署（可选，待配置）

当前是本地 `wrangler deploy` 手动发布，`git push` 不会自动上线。需要自动部署时二选一：

- **Cloudflare Dashboard**：Workers & Pages → `xiaoxiaomo` → Settings → Builds，连接 GitHub 仓库 `XiaoMoDev/xiaoxiaomo.com`，生产分支 `main`，构建命令留空，根目录 `/`。这一步需要在浏览器里完成 GitHub 授权。
- **GitHub Actions**：在仓库添加 workflow，用 `cloudflare/wrangler-action` 执行 `wrangler deploy`，把令牌存到 GitHub Secrets，不要写进仓库。

## 6. 后续更新与回滚

- **更新**：修改 `site/` → `git commit` / `git push` → 再执行第 3 节 `wrangler deploy`。
- **回滚**：Cloudflare Dashboard → Workers & Pages → `xiaoxiaomo` → Deployments，选择上一个版本 Rollback。
- **改完内容后**：同步更新 `docs/PROJECTS.md` 和本手册的状态表。

## 7. Workers 与 Pages 对比

| 维度 | Cloudflare Workers 静态资源（当前采用） | Cloudflare Pages |
| --- | --- | --- |
| 静态托管 | 支持，静态资源请求免费且不限量 | 支持，同样是核心功能 |
| 动态逻辑 | 原生 Worker 脚本，绑定 D1 / KV / R2 / AI 等 | Pages Functions（底层同样是 Workers） |
| Git 集成 | Workers Builds（需在控制台连接 GitHub） | 内置 Connect to Git，交互最成熟 |
| 自定义域名 | 需要域名在 Cloudflare 账号下 | 支持 DNS 不在 Cloudflare 的外部域名 |
| 路径处理 | 可配置 HTML 处理方式，保留 `.html` 行为可控 | 默认会去掉 `.html` 并自动跳转 |
| 官方建议 | 新项目首选 | 仍受支持，不强制迁移 |
| 免费额度 | 静态请求免费不限量；执行脚本的请求每天 100,000 次 | 静态请求免费；每月 500 次构建 |

对本项目而言：单页导航用两者都能跑；考虑到后续「AI / 投资」模块可能用到 Workers 的 AI、Database、API 能力，现在直接落在 Workers 上更顺。
