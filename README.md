# xiaoxiaomo.com

XiaoMo（XiaoMoDev）的个人主站与项目导航页。

- **正式域名**：`xiaoxiaomo.com`（尚未绑定，见下文「当前状态」）
- **GitHub**：<https://github.com/XiaoMoDev>
- **代码仓库**：<https://github.com/XiaoMoDev/xiaoxiaomo.com>
- **主页定位**：单页静态导航门户，科技感 / AI 感，核心视觉为大 XM 标志
- **主要模块**：博客、投资、AI
- **仓库职责**：存主站静态页面源码 + 全站总览文档；子模块项目各自独立维护
- **部署目标**：GitHub 托管代码，Cloudflare Workers 静态资源托管页面

## 当前状态

| 项目 | 状态 |
| --- | --- |
| 主页设计首版 | ✅ 已生成并完成完整源码导出 |
| 页面源码 | ✅ 已从 DesignKit「XiaoMo个人网站.zip」解压到 `site/`：`index.html` + `assets/` 共 6 个资源文件，全部为本地相对引用，无 `<base>`、无预览域名依赖 |
| 在线预览 | <https://aipage.designkit.com/0bmcy1b1a5lazf0b/index.html>（DesignKit 托管，仅作预览） |
| GitHub 仓库 | ✅ <https://github.com/XiaoMoDev/xiaoxiaomo.com>，本地 `main` 已跟踪 `origin/main` 并同步 |
| 本地静态访问检查 | ✅ `/`、JS、CSS、logo、icon 均返回 200（仅 HTTP 检查，不代表浏览器交互已验收） |
| Cloudflare 线上地址 | ✅ Workers 静态资源已部署：<https://xiaoxiaomo.jason-tangxd.workers.dev>（Worker 名 `xiaoxiaomo`，`wrangler deploy` 手动发布） |
| 绑定 `xiaoxiaomo.com` | ⬜ 待办：域名当前 DNS 在阿里云（hichina），需先接入 Cloudflare 再绑定 |
| 博客 / 投资 / AI 子模块 | 筹备中，首页卡片暂不跳转，未编造链接 |

> `site/` 现在是可直接部署的完整构建产物：`index.html` 引用 `./assets/` 下的 JS / CSS，首屏大 XM 使用本地 `logo.png`，标签图标为 `icon.png`。旧的手动另存预览入口 HTML 已移除。DesignKit 另外生成的「XiaoMo个人网站-单文件版.html」没有放进仓库，当前以 `site/` 的压缩包完整版为准。

## 先看哪里

| 想了解什么 | 打开文件 |
| --- | --- |
| 主站定位、目录结构、当前待办 | 本文件 `README.md` |
| 模块怎么分工、子域名 / 路由怎么规划、以后怎么接入真实链接 | [docs/SITE_MAP.md](docs/SITE_MAP.md) |
| GitHub 仓库状态、Cloudflare Pages 怎么部署、域名怎么绑定 | [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| 我所有项目 / 仓库的登记总表，东西放在哪儿 | [docs/PROJECTS.md](docs/PROJECTS.md) |
| 主站页面源码清单、本地预览、验收清单 | [site/README.md](site/README.md) |

## 仓库结构

```text
XiaoMoDev/                          # 主站仓库根目录（GitHub 仓库 XiaoMoDev/xiaoxiaomo.com）
├─ README.md                        # 总入口：定位、状态、导航
├─ wrangler.jsonc                   # Cloudflare Workers 配置（静态资源目录指向 site/）
├─ site/                            # 主站静态页面 = Workers 静态资源发布目录
│  ├─ index.html                    # 页面入口
│  ├─ .assetsignore                 # 排除 README 等非站点文件，不对外发布
│  ├─ assets/                       # JS / CSS / logo.png / icon.png 等 6 个本地资源
│  └─ README.md                     # 源码清单、本地预览与验收说明
├─ docs/
│  ├─ SITE_MAP.md                   # 站点地图、模块入口规划、链接接入规则
│  ├─ DEPLOYMENT.md                 # GitHub + Cloudflare Workers 部署与域名绑定手册
│  └─ PROJECTS.md                   # 项目与仓库总登记表
└─ .gitignore                       # 不提交 WorkBuddy 内部文件、依赖与密钥
```

## 主页设计基线

- **结构**：单页；首屏身份 + 大 XM 主视觉；模块导航区（博客 / 投资 / AI 三张卡片）；页脚。
- **现有可见身份文案**：`XiaoMo / XiaoMoDev`、`xiaoxiaomo.com`、`技术 · 投资 · AI 个人索引`。
- **视觉参考**：用户提供的 GitHub XM Logo（青绿色几何连笔、圆点节点、近黑底），已作为本地 `site/assets/logo.png` 使用。
- **模块卡片当前状态**：三张卡片统一显示「筹备中 / COMING SOON」，没有可用跳转；这是有意设计，避免假链接。
- **唯一真实外链**：GitHub 主页 <https://github.com/XiaoMoDev>，新标签页打开并带 `rel="noopener noreferrer"`。
- **未提供且不得编造**：邮箱、电话、微信、详细履历、学历、公司、职位、奖项、项目数量、文章数量、投资收益、用户评价。
- **文案口径**：模块描述目前是宽泛的主题方向，不代表已发布内容、从业资历或业绩承诺；接入真实模块后可按实际内容改写。

## 下一步工作流

1. 本地预览（可选）：在 `site/` 目录运行 `python -m http.server 8080`，打开 <http://localhost:8080> 检查。
2. 修改页面后，在仓库根目录执行 `wrangler deploy`，静态资源会上传到 Workers 项目 `xiaoxiaomo`，线上地址为 <https://xiaoxiaomo.jason-tangxd.workers.dev>；令牌位置与命令见 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)。
3. 绑定自定义域名：先在 Cloudflare 添加 `xiaoxiaomo.com`，到阿里云把 NS 改为 Cloudflare 分配的地址，再给 Worker 添加自定义域名 `xiaoxiaomo.com`（及 `www`）。
4. 子模块有了真实线上地址后，按 [docs/SITE_MAP.md](docs/SITE_MAP.md) 的「模块上线切换清单」修改首页卡片与本表。
5. 后续改页面时，同步更新 `site/` 源码，提交并 `git push`，再执行 `wrangler deploy`；如需 push 自动部署，可按部署手册连接 Workers Builds 或配置 GitHub Actions。

完整设置与排查见 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)。

## 维护约定

- **先登记，再上线**：新增仓库、子模块、线上地址或托管平台，先更新 [docs/PROJECTS.md](docs/PROJECTS.md)。
- **状态写实**：未部署、未绑定的内容明确标「待办 / 待定 / 筹备中」，不要把预览地址写成正式域名已上线。
- **一个模块一个来源**：主站只做导航和总览；博客 / 投资 / AI 的具体内容、构建与部署放在各自仓库。
- **不在仓库放密钥**：API Key、Token、Cloudflare 凭据、`.env` 一律不提交；部署授权在 Cloudflare 控制台完成。
- **文档不展示在网页**：本文件与 `docs/` 是给人看的「总部手册」，不会也不需要出现在主页 UI 中。
