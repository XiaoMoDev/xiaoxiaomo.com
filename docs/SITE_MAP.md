# 站点地图与模块入口规划

本文回答三个问题：**站点由哪些部分组成、每个模块放在哪里、以后怎么把「筹备中」卡片换成真实跳转**。

## 1. 总体结构

```text
xiaoxiaomo.com（主站 · 单页导航）
├─ 首屏：XiaoMo / xiaoxiaomo.com + 大 XM 主视觉
├─ 模块导航区
│  ├─ 博客     → 规划：blog.xiaoxiaomo.com     （筹备中）
│  ├─ 投资     → 规划：invest.xiaoxiaomo.com   （筹备中）
│  └─ AI       → 规划：ai.xiaoxiaomo.com       （筹备中）
└─ 页脚：域名标识 + GitHub 真实外链

独立子模块（各自仓库、各自 Cloudflare Workers 静态资源项目）
├─ 博客       —— 思考记录、技术写作
├─ 投资       —— 投资研究与复盘
└─ AI         —— AI 实践与探索
```

当前**只有主站是单页展示**。三个子模块尚未提供线上地址，因此首页只显示「筹备中 / COMING SOON」，不做假跳转。

## 2. 入口方案：为什么推荐独立子域名

| 方案 | 示例 | 优点 | 代价 | 建议 |
| --- | --- | --- | --- | --- |
| **独立子域名（推荐）** | `blog.xiaoxiaomo.com`、`invest.xiaoxiaomo.com`、`ai.xiaoxiaomo.com` | 每个模块可独立选技术栈、独立部署、独立回滚；主站保持纯静态轻量；一个模块故障不影响其他模块 | 需要为每个子域名单独绑定 DNS 与证书 | 默认采用 |
| 子路径 | `xiaoxiaomo.com/blog/`、`/invest/`、`/ai/` | 只需一个主站项目，权重集中 | 多模块要么合并部署，要么用 Cloudflare 路由 / Functions 拼接，后续迁移复杂 | 仅当所有模块都只是纯静态、且想只维护一个 Workers 项目时采用 |

> 以上子域名只是**规划约定**，目前都未解析、未上线。未确认前不要写进首页链接，也不要在文档外宣称已可用。

### 建议的子模块仓库与目录

| 模块 | 规划访问地址 | 建议 GitHub 仓库 | 建议本地目录（与主站平级） | 当前状态 |
| --- | --- | --- | --- | --- |
| 主站 | <https://xiaoxiaomo.com>（待绑定）；已上线 <https://xiaoxiaomo.jason-tangxd.workers.dev> | `XiaoMoDev/xiaoxiaomo.com`（已创建） | `D:\data\code\github\XiaoMoDev`（当前目录） | 已部署到 Cloudflare Workers；正式域名待接入 |
| 博客 | `https://blog.xiaoxiaomo.com`（待定） | `XiaoMoDev/xiaoxiaomo-blog` | `D:\data\code\github\xiaoxiaomo-blog` | 筹备中 |
| 投资 | `https://invest.xiaoxiaomo.com`（待定） | `XiaoMoDev/xiaoxiaomo-invest` | `D:\data\code\github\xiaoxiaomo-invest` | 筹备中 |
| AI | `https://ai.xiaoxiaomo.com`（待定） | `XiaoMoDev/xiaoxiaomo-ai` | `D:\data\code\github\xiaoxiaomo-ai` | 筹备中 |

命名或地址确定后，请同步修改本表与 [PROJECTS.md](PROJECTS.md)。

## 3. 主站页面区块

| 区块 | 作用 | 当前处理 |
| --- | --- | --- |
| 顶部导航 | 品牌标识、模块锚点、GitHub 入口 | 锚点定位到页内模块区；GitHub 为真实外链 |
| 首屏 Hero | 交代「我是谁、这是什么站」；大 XM 建立识别 | 展示 `XiaoMo / XiaoMoDev`、`xiaoxiaomo.com`、`技术 · 投资 · AI 个人索引` |
| 模块导航区 | 用户选择要去的子站 | 三张卡片：博客 / 投资 / AI，统一显示筹备中 |
| 页脚 | 收口信息与真实联系入口 | 域名标识、GitHub 外链；必要时显示版权年份 |

具体 DOM 结构与锚点 id 以 `site/index.html` 及 `site/assets/` 实际源码为准。

## 4. 模块上线切换清单

某个子模块真正部署并拿到可公开访问的 HTTPS 地址后，按下面顺序切换：

1. **先验证子站**：确认地址可公开打开、内容不是占位页、证书正常。
2. **再改主站卡片**：
   - 将对应卡片的「筹备中 / COMING SOON」状态改为真实入口状态（如「进入模块」），不要保留矛盾文案。
   - 把卡片改为真实链接，例如：`<a href="https://blog.xiaoxiaomo.com" target="_blank" rel="noopener noreferrer">…</a>`；若希望同页跳转可去掉 `target="_blank"`，但同一站点内保持统一。
   - 同步调整卡片上只属于占位状态的 `PENDING RELEASE`、`STANDBY` 等文案 / 装饰。
3. **检查可访问性**：链接有可读名称、键盘可达、焦点可见；卡片整块可点但不要把嵌套链接放进另一个链接里。
4. **更新文档**：同步修改本文件、[PROJECTS.md](PROJECTS.md) 和根 [README.md](../README.md) 的状态。
5. **重新验收**：点击卡片能到达真实子站；另外两张未上线卡片仍不假跳转。

## 5. 内容与事实边界

- 主页上只出现已确认的身份：`XiaoMo`、`XiaoMoDev`、`xiaoxiaomo.com`、GitHub 地址。
- 不添加未提供的邮箱、电话、微信、社交账号、联系人表单、订阅或留言功能。
- 不编造履历、学历、公司、职位、奖项、客户、文章数、项目数、投资收益或用户评价。
- 三个模块的卡片简介属于**主题方向说明**，不是业绩或资历陈述；模块上线后按真实内容重写。
- 不承诺简历 PDF、招聘系统兼容、搜索引擎收录、域名自动上线或邮件发送服务。
- 页面不内嵌本仓库的 README / 部署文档；这些文件是站长自用的总览资料。
