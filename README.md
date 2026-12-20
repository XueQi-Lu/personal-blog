# 雪の間 · YUKI NO MA

> 一个「手账拼贴 / 生活观察笔记」风格的个人博客：米白格线纸、墨蓝毛笔字、朱红印章，
> 胶带和贴纸都是 CSS 与内联 SVG 画的。基于 Next.js 15 App Router，自带单管理员后台。

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-15-000?logo=nextdotjs)](https://nextjs.org/)
[![Prisma](https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma)](https://www.prisma.io/)
[![Third-party requests](https://img.shields.io/badge/third--party%20requests-0-yellowgreen)](docs/CREDITS.md)

---

## 目录

- [预览](#预览)
- [快速开始](#快速开始)
- [它有什么特别的](#它有什么特别的)
- [技术栈](#技术栈)
- [功能清单](#功能清单)
- [本地开发](#本地开发)
- [环境变量](#环境变量)
- [常用脚本](#常用脚本)
- [部署到 Vercel](#部署到-vercel)
- [项目结构](#项目结构)
- [关键实现说明](#关键实现说明)
- [性能与无障碍](#性能与无障碍)
- [素材与许可](#素材与许可)
- [License](#license)

---

## 预览

| 首页 · 桌面（整页） | 首页 · 手机 |
| --- | --- |
| ![首页桌面](docs/preview/01-home-desktop.webp) | ![首页手机](docs/preview/02-home-mobile.webp) |

| 文章详情（整页） | 文章列表 · 手机 |
| --- | --- |
| ![文章详情](docs/preview/03-post-desktop.webp) | ![文章列表手机](docs/preview/04-posts-mobile.webp) |

| 后台概览 | Markdown 编辑器（整页） |
| --- | --- |
| ![后台概览](docs/preview/05-admin-dashboard.webp) | ![编辑器](docs/preview/06-admin-editor.webp) |

截图位于 `docs/preview/`（WebP，仅用于文档，不参与站点构建）。标了「整页」的是从头到尾的完整页面，
另外两张手机图取景到最后一个完整卡片为止——页面比手机屏幕长得多，截半屏没有意义。

---

## 快速开始

```bash
npm install
cp .env.example .env        # 然后填 DATABASE_URL / ADMIN_* / AUTH_SECRET
docker compose up -d        # 本地 PostgreSQL
npm run db:push && npm run db:seed
npm run dev
```

前台 <http://localhost:3000>，后台 <http://localhost:3000/admin>。
密码哈希用 `npm run hash-password -- "你的密码"` 生成，细节见[环境变量](#环境变量)。

---

## 它有什么特别的

**装饰全是代码画的。** 纸胶带用 `clip-path` + 斜向条纹渐变，印章用不规则 `border-radius`，
撕纸边用 `mask`，纸张颗粒用 `feTurbulence` data-URI，星星 / 爱心 / 回形针 / 对话框 / 樱花
是 `src/components/site/Doodles.tsx` 里的内联 SVG。没有一张第三方装饰图。

**运行时零第三方请求。** 三款 OFL 字体自托管在 `public/fonts/`，图片走 Next.js 自带的
优化器。这不只是洁癖：`fonts.googleapis.com` 在中国大陆不可达，原来的外链样式表会把整站
首屏卡死在渲染阻塞上。

**暗色不是把颜色取反。** 亮色是「纸面」，暗色是「夜间书桌」，两套语义化 CSS 变量；
首屏内联脚本读取 `localStorage` 避免主题闪烁。

**尊重 `prefers-reduced-motion`。** 入场动画、漂浮贴纸、平滑滚动在减少动效偏好下全部关闭。

---

## 技术栈

| 层 | 选择 |
| --- | --- |
| 框架 | Next.js 15（App Router、Server Actions、流式渲染） |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 3 + `@tailwindcss/typography`，设计令牌集中在 `src/app/globals.css` |
| 字体 | 自托管 OFL 字体：Ma Shan Zheng（毛笔标题）/ Noto Serif SC（正文）/ Caveat（手写批注） |
| 数据库 | PostgreSQL + Prisma 6 |
| Markdown | react-markdown + remark-gfm + rehype-highlight |
| 认证 | HMAC-SHA256 签名的 httpOnly Cookie + scrypt 密码哈希 |
| 图片上传 | Vercel Blob（可选，未配置时回退为填写图片 URL） |

---

## 功能清单

### 前台

| 页面 | 内容 |
| --- | --- |
| 首页 `/` | 手账式 Hero（毛笔大标题 + 朱红笔刷条 + 四角胶带相纸图 + 统计便签）、最近文章、目次、贴纸标签墙、今日小结、按年月归档 |
| 文章列表 `/posts` | 分页、分类 / 标签筛选、关键词搜索（纯 GET 表单，无 JS 也能用） |
| 文章详情 `/posts/[slug]` | 左正文 + 右侧栏（作者卡、热门文章、便签提示），Markdown 渲染、代码高亮、阅读时间、阅读进度条、上一篇 / 下一篇、文末「完」落款 |
| 分类 `/categories`、标签 `/tags` | 分类卡片、按文章数缩放字号的贴纸标签墙 |
| 关于 `/about`、`/404` | 关于页与手绘贴纸风格的 404 |
| 全局 | 亮 / 暗主题切换、移动端底部导航、路由级骨架屏与错误边界 |

### 后台 `/admin`

- **登录**：单管理员邮箱 + 密码，密码只存 scrypt 哈希
- **概览**：暖色指标卡（文章 / 已发布 / 草稿 / 分类标签）+ 最近编辑列表 + 快捷入口
- **文章**：新建 / 编辑 / 删除，草稿 ↔ 发布 ↔ 定时发布，封面上传
- **编辑器**：实时预览、工具栏、slug 自动生成、格线稿纸输入区
- **分类 / 标签管理**、**站点设置**（站名、简介、头像、Hero 图、社交链接）
- 列表分页 / 状态筛选 / 搜索、表单校验提示、删除二次确认

---

## 本地开发

### 环境要求

- Node.js **20+**（推荐 22）
- PostgreSQL **14+**（或用仓库自带的 `docker-compose.yml`）

### 步骤

1. **安装依赖**

   ```bash
   npm install
   ```

2. **配置环境变量**

   ```bash
   cp .env.example .env
   ```

   按[环境变量](#环境变量)一节填写。`.env` 已在 `.gitignore` 中，不会被提交。

3. **准备数据库**

   ```bash
   docker compose up -d      # 或者用本机 PostgreSQL，并相应修改 DATABASE_URL
   ```

   首次初始化，二选一：

   ```bash
   npm run db:migrate        # 开发环境：根据 schema 生成并应用迁移
   npm run db:push           # 或者直接同步 schema，不生成迁移文件
   ```

4. **导入示例数据**（4 个分类、10 个标签、6 篇文章，其中 5 篇已发布、1 篇草稿）

   ```bash
   npm run db:seed
   ```

5. **启动**

   ```bash
   npm run dev
   ```

---

## 环境变量

| 变量 | 必填 | 说明 |
| --- | :--: | --- |
| `DATABASE_URL` | ✅ | PostgreSQL 连接串。Vercel 上使用 Neon / Vercel Postgres 的 **pooled** 连接串。 |
| `ADMIN_EMAIL` | ✅ | 后台管理员邮箱。 |
| `ADMIN_PASSWORD_HASH` | ✅ | 管理员密码哈希，格式 `scrypt:<salt-hex>:<key-hex>`，**不要填明文密码**。 |
| `AUTH_SECRET` | ✅ | 会话 Cookie 签名密钥，建议 32 字节以上随机字符串。 |
| `BLOB_READ_WRITE_TOKEN` | ⬜ | 配置后封面上传到 Vercel Blob；留空时后台改用「填写图片 URL」。 |
| `NEXT_PUBLIC_SITE_URL` | ⬜ | 站点对外地址，用于元数据 / canonical / OG。 |

**生成密码哈希**

```bash
npm run hash-password -- "你的强密码"
```

把输出的 `scrypt:...:...` 填进 `ADMIN_PASSWORD_HASH`。

**生成 AUTH_SECRET**

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> ⚠️ 两个坑：
> 1. Next.js 会用 `dotenv-expand` 展开 `.env` 里的 `$`，所以密码哈希刻意用**冒号**分隔而不是 `$`，复制时保持原样。
> 2. 修改 `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` 后需要重启服务，会话 Cookie 绑定到当前账号与密码哈希，改了会强制重新登录。

---

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 开发服务器 |
| `npm run build` | `prisma generate` + 生产构建 |
| `npm run start` | 生产服务器（需先 build） |
| `npm run lint` | ESLint 检查 |
| `npm run db:migrate` | 创建并应用开发迁移 |
| `npm run db:push` | 直接把 schema 同步到数据库 |
| `npm run db:seed` | 导入示例数据 |
| `npm run hash-password -- "..."` | 生成 `ADMIN_PASSWORD_HASH` |
| `node scripts/fetch-fonts.mjs` | 重新镜像字体到 `public/fonts/` 并生成 `src/app/fonts.css` |

---

## 部署到 Vercel

1. **创建数据库** —— 在 Vercel Marketplace 添加 Neon / Vercel Postgres，给项目注入 `DATABASE_URL`（用 pooled 连接串）。
2. **执行迁移** —— 本地或 CI 针对生产库运行：

   ```bash
   DATABASE_URL="<生产连接串>" npx prisma migrate deploy
   ```

3. **配置环境变量** —— Project → Settings → Environment Variables：
   `DATABASE_URL`、`ADMIN_EMAIL`、`ADMIN_PASSWORD_HASH`、`AUTH_SECRET`、
   `NEXT_PUBLIC_SITE_URL`，以及可选的 `BLOB_READ_WRITE_TOKEN`。
4. **构建命令**保持默认 `npm run build`（已包含 `prisma generate`）。
5. 部署完成后访问 `/admin`，用 `ADMIN_EMAIL` 和生成哈希时对应的明文密码登录。

> 未配置 `BLOB_READ_WRITE_TOKEN` 时，上传接口返回明确错误提示，后台可改用「填写图片 URL」设置封面。
> `NEXT_PUBLIC_SITE_URL` 缺失时 `next.config.ts` 会在构建日志里给出警告，canonical / OG 会退化为相对路径。

---

## 项目结构

```
.
├── docs/
│   ├── CREDITS.md             # 第三方素材来源与许可
│   └── preview/               # README 截图（WebP，不参与构建）
├── prisma/
│   ├── schema.prisma          # Post / Category / Tag / PostTag / SiteSetting
│   ├── migrations/
│   └── seed.ts                # 示例数据
├── public/
│   ├── covers/  doodles/      # 文章封面、原创贴纸
│   ├── fonts/                 # 自托管 woff2 分片 + OFL 许可原文
│   └── avatar/hero/og.webp
├── scripts/
│   ├── fetch-fonts.mjs        # 镜像 Google Fonts → public/fonts + src/app/fonts.css
│   └── hash-password.mjs
├── src/
│   ├── app/
│   │   ├── (site)/            # 前台：首页 / 文章 / 分类 / 标签 / 关于
│   │   │   ├── loading.tsx    # 路由级骨架屏
│   │   │   └── error.tsx      # 前台错误边界
│   │   ├── admin/
│   │   │   ├── login/
│   │   │   └── (protected)/   # 后台：概览 / 文章 / 分类 / 标签 / 设置
│   │   ├── api/upload/        # 封面上传（Vercel Blob）
│   │   ├── fonts.css          # 由脚本生成，勿手改
│   │   ├── globals.css        # 设计令牌与手账组件样式
│   │   ├── layout.tsx  not-found.tsx  robots.ts  sitemap.ts
│   ├── components/
│   │   ├── site/              # Header / Footer / Background / Doodles / PostCard / …
│   │   ├── admin/             # 编辑器 / 上传 / 确认删除
│   │   └── markdown/
│   └── lib/                   # prisma / auth / env / 数据查询 / Server Actions
├── docker-compose.yml         # 本地 PostgreSQL
├── tailwind.config.ts
└── .env.example
```

---

## 关键实现说明

- **认证**：登录成功后签发 `nb_session` httpOnly Cookie，内容为 `payload.signature`
  （HMAC-SHA256，7 天有效）。密码用 Node `scrypt` 加盐哈希，校验走常量时间比较。
  没有 middleware —— 后台布局 `(protected)/layout.tsx` 与每个 Server Action 都调用
  `requireSession()`，服务端强制鉴权。
- **数据访问**：所有查库页面声明 `export const dynamic = "force-dynamic"`，构建阶段不访问
  数据库；公开查询统一走 `visibleWhere`（只取已发布且发布时间已到）。
- **定时发布**：文章状态为 `PUBLISHED` 且 `publishedAt <= now()` 才对外可见，后台填未来时间
  即可定时上线。这也是前台刻意不做 HTTP 缓存的原因 —— 缓存会让定时发布延迟生效。
- **上传**：`/api/upload` 需登录，优先写入 Vercel Blob；未配置或失败时返回可读错误信息。
- **主题**：CSS 变量 + `data-theme` 切换，`layout.tsx` 内联脚本在首屏读取
  `localStorage.theme` 避免闪烁。
- **视觉令牌**：颜色以 `--c-*`（RGB 三元组 + Tailwind `<alpha-value>`）集中在
  `src/app/globals.css`，语义为纸张 `bg / bg-soft / panel`、墨色 `line / fg / muted`、
  朱红 `accent`、淡蓝 `azure`、便签 `gold`、后台侧栏 `nav / nav-soft`（不随主题翻转）；
  `tailwind.config.ts` 只做映射。
- **固定定位的坑**：`<main>` 的入场动画带 `transform`（`fill-mode: both` 保留终态），
  会把其内部任何 `position: fixed` 元素困在动画坐标系里。阅读进度条因此改用
  `createPortal` 挂到 `document.body`。

---

## 性能与无障碍

| 项 | 现状 |
| --- | --- |
| 第三方请求 | 0（字体自托管 + immutable 缓存，图片走内置优化器） |
| 首次访问 / 二次访问 | 首页 2.43 MB → 4 KB；跨页访问 9 KB |
| FCP（本地生产构建） | 首页 1040 ms、文章页 476 ms、标签页 200 ms |
| First Load JS | 103 kB 共享 + 每路由 ≤ 1 kB |
| CLS / 横向溢出 | 1440 与 390 两种视口实测均为 0 |
| 流式渲染 | `(site)/loading.tsx` 骨架屏先出纸面，正文随后补上 |
| 键盘 | 统一 `:focus-visible` 焦点环、「跳到正文」链接 |
| 语义 | 装饰层一律 `aria-hidden`，分页带 `aria-current`，搜索表单 `role="search"` |
| 动效 | `prefers-reduced-motion: reduce` 下关闭全部动画与平滑滚动 |

> 首次访问那 2.3 MB 中日文 / 中文字体的 unicode-range 分片是固有成本，只有改用
> `font-display: optional` 或按内容子集化才能进一步压缩，两者都会改变视觉表现。

---

## 素材与许可

- **代码**：MITNC-1.0（MIT + NO CLAUDE，排除 Anthropic, PBC；source-available，非 OSI 开源），见 [LICENSE](./LICENSE)。
- **字体**：Ma Shan Zheng、Noto Serif SC、Caveat 均为 SIL Open Font License 1.1，
  许可原文随字体一起放在 `public/fonts/*-OFL.txt`。
- **照片**：4 张封面来自 Unsplash（Unsplash License，可免费商用、无需署名）。
- **插画**：`public/doodles/*.webp`、`public/hero.webp` 等为项目原创，不含既存 IP 角色。

来源 ID、处理方式与完整清单见 [docs/CREDITS.md](docs/CREDITS.md)。

---

## License

MITNC-1.0 © 2026 XueQi-Lu

See [LICENSE](./LICENSE) for details.
