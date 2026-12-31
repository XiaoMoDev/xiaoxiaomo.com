# 项目与仓库总登记表

这是所有个人项目的「总部台账」。新增、迁移、上线或下线任何项目时，**先改这里**，再改代码。

## 1. 登记总表

| 项目 | 类型 | GitHub 仓库 | 线上地址 | 托管 | 本地目录（建议） | 状态 |
| --- | --- | --- | --- | --- | --- | --- |
| 个人主站 / 导航页 | 静态单页导航 | `XiaoMoDev/xiaoxiaomo.com`（已创建） | <https://xiaoxiaomo.jason-tangxd.workers.dev>（已上线）；<https://xiaoxiaomo.com>（待绑定） | Cloudflare Workers 静态资源（`xiaoxiaomo`） | `D:\data\code\github\XiaoMoDev` | 已构建并部署；`xiaoxiaomo.com` 域名待接入 Cloudflare |
| 博客 | 子模块 | `XiaoMoDev/xiaoxiaomo-blog`（建议，待定） | `https://blog.xiaoxiaomo.com`（规划，未上线） | 待定 | `D:\data\code\github\xiaoxiaomo-blog`（规划） | 筹备中 |
| 投资 | 子模块 | `XiaoMoDev/xiaoxiaomo-invest`（建议，待定） | `https://invest.xiaoxiaomo.com`（规划，未上线） | 待定 | `D:\data\code\github\xiaoxiaomo-invest`（规划） | 筹备中 |
| AI | 子模块 | `XiaoMoDev/xiaoxiaomo-ai`（建议，待定） | `https://ai.xiaoxiaomo.com`（规划，未上线） | 待定 | `D:\data\code\github\xiaoxiaomo-ai`（规划） | 筹备中 |

> 「建议 / 规划 / 待定」均表示尚未创建或尚未上线。只有状态明确为「已上线」的地址才应写进主页卡片。

## 2. 东西放在哪儿

```text
D:\data\code\github\
├─ XiaoMoDev\                      # 当前主站仓库（xiaoxiaomo.com）
│  ├─ site\                        # 主站页面源码（Workers 静态资源目录）
│  ├─ wrangler.jsonc               # Cloudflare Workers 部署配置
│  ├─ docs\                        # 站点地图、部署手册、本登记表
│  └─ README.md                    # 主站总部总览
├─ xiaoxiaomo-blog\                # 规划：博客源码（独立仓库）
├─ xiaoxiaomo-invest\              # 规划：投资模块源码（独立仓库）
└─ xiaoxiaomo-ai\                  # 规划：AI 模块源码（独立仓库）
```

- **主站代码**：只放 `XiaoMoDev` 仓库的 `site/`。
- **子模块代码**：各自独立仓库、独立目录，不塞进主站的 `site/`，避免主站部署时把未完成项目带上去。
- **子模块线上托管**：建议各自建一个 Cloudflare Workers 项目（静态资源，如 `xiaoxiaomo-blog`、`xiaoxiaomo-invest`、`xiaoxiaomo-ai`），分别绑定规划子域名。
- **总览文档**：全部在本仓库 `README.md` 与 `docs/`，不展示在网页上。

## 3. 部署分布图

| 层 | 代码在哪 | 谁在托管 | 对外地址 | 现在是否可用 |
| --- | --- | --- | --- | --- |
| 主站导航页 | GitHub `XiaoMoDev/xiaoxiaomo.com`（已同步）→ `site/` | Cloudflare Workers 静态资源 `xiaoxiaomo`（已部署） | `xiaoxiaomo.jason-tangxd.workers.dev`（可用）；`xiaoxiaomo.com`（待绑定） | 是，workers.dev 地址可访问；正式域名待接入 Cloudflare |
| 博客 | 规划独立仓库 | 待定（推荐 Cloudflare Workers 静态资源） | `blog.xiaoxiaomo.com`（规划） | 否，筹备中 |
| 投资 | 规划独立仓库 | 待定（推荐 Cloudflare Workers 静态资源） | `invest.xiaoxiaomo.com`（规划） | 否，筹备中 |
| AI | 规划独立仓库 | 待定（推荐 Cloudflare Workers 静态资源） | `ai.xiaoxiaomo.com`（规划） | 否，筹备中 |

## 4. 新增项目怎么登记

1. 在上表加一行：项目名、类型、GitHub 仓库、线上地址、托管平台、本地目录、真实状态。
2. 若它是主站的导航模块：同时更新 `docs/SITE_MAP.md` 的模块表，并在主页对应卡片接入真实链接后才改状态为「已上线」。
3. 若它只是独立项目、不放进主站导航：只登记在本表，不强行加到首页。
4. 尚未确定的值写「待定 / 规划」，不要留空让人误以为已完成。

## 5. 维护原则

- 一个项目一个 GitHub 仓库；主站仓库不吞并子模块源码。
- 一个线上产物对应一个明确的 Cloudflare Workers 项目（及静态资源目录）；互不覆盖输出目录。
- 每次上线后更新「状态」和「线上地址」，并保留预览 / 回滚记录在对应仓库的部署说明里。
- 任何密钥、Token、`.env`、Cloudflare 凭据都不登记、不提交；只记录「授权在哪配置」。
- 对外展示的事实以真实内容为准：没有上线的不写「已上线」，没有提供的联系方式不补造。
