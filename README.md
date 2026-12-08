# 雪の間 / YUKI NO MA · Personal Blog

一个「手账拼贴 · 生活观察笔记」风格的个人博客，基于 **Next.js App Router + TypeScript + Tailwind CSS + Prisma / PostgreSQL** 构建，自带单管理员后台。

- 米白格线纸面 + 墨蓝毛笔标题 + 朱红印章，胶带、贴纸、撕纸边、回形针等装饰全部用 CSS / 内联 SVG 绘制；照片使用免费可商用的 Unsplash License 素材（见 `docs/CREDITS.md`）。
- 字体：Ma Shan Zheng（毛笔标题）、Noto Serif SC（正文）、Caveat（手写英文批注），均为 OFL 免费字体，由 `scripts/fetch-fonts.mjs` 镜像到 `public/fonts/` 自托管（不依赖 fonts.googleapis.com）。
- 支持亮 / 暗主题切换（默认亮色「纸面」，暗色为「夜间书桌」），尊重 `prefers-reduced-motion`。
- 移动端底部导航、懒加载图片、响应式布局（390px 无横向溢出）。
- 前台有路由级骨架屏（`loading.tsx`）与错误边界（`error.tsx`），慢查询时先出纸面再填内容；键盘可达（统一焦点环 + 「跳到正文」链接）。
- Markdown 文章、代码高亮、阅读时间、上一篇 / 下一篇。
- 后台支持文章增删改、草稿 / 发布 / 定时发布、封面上传、分类与标签管理。

## 预览

| 首页 · 桌面 | 首页 · 手机 |
| --- | --- |
| ![首页桌面](docs/preview/01-home-desktop.webp) | ![首页手机](docs/preview/02-home-mobile.webp) |

| 文章详情 | 文章列表 · 手机 |
| --- | --- |
| ![文章详情](docs/preview/03-post-desktop.webp) | ![文章列表手机](docs/preview/04-posts-mobile.webp) |

| 后台概览 | Markdown 编辑器 |
| --- | --- |
| ![后台概览](docs/preview/05-admin-dashboard.webp) | ![编辑器](docs/preview/06-admin-editor.webp) |

> 截图存放在 `docs/preview/`（WebP，仅供文档展示，不参与站点构建）。
>
> 封面照片来自 Unsplash（Unsplash License，可免费商用、无需署名），来源与处理方式见 [docs/CREDITS.md](docs/CREDITS.md)。

## 技术栈

| 层 | 选择 |
| --- | --- |
| 框架 | Next.js 15（App Router、Server Actions） |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 3 + `@tailwindcss/typography`，设计令牌集中在 `src/app/globals.css` |
| 字体 | 自托管 Google Fonts 镜像：Ma Shan Zheng / Noto Serif SC / Caveat（OFL 1.1） |
| 数据库 | PostgreSQL + Prisma 6 |
| Markdown | react-markdown + remark-gfm + rehype-highlight |
| 认证 | HMAC-SHA256 签名 httpOnly Cookie + scrypt 密码哈希 |
| 图片上传 | Vercel Blob（可选，失败时回退为图片 URL） |

## 功能

**前台**

- 首页：手账式 Hero（毛笔大标题 + 朱红笔刷条 + 四角胶带相纸图 + 统计便签）、最近文章、目次、贴纸标签、今日小结、按年月归档。
- 文章列表：分页、分类 / 标签筛选、关键词搜索。
- 文章详情：左正文 + 右侧栏（作者卡、热门文章、便签提示），Markdown 渲染、代码高亮、阅读时间、上一篇 / 下一篇。
- 分类页、标签页、关于页、404 页面。
- 亮 / 暗主题切换（默认亮色，localStorage 记忆）。

**后台 `/admin`**

- 单管理员登录（邮箱 + 密码，密码只存哈希）。
- 概览：毛笔标题 + 暖色指标卡（文章 / 已发布 / 草稿 / 分类标签）+ 最近编辑列表 + 快捷入口。
- 文章管理：新建 / 编辑 / 删除、草稿 ↔ 发布、定时发布。
- Markdown 编辑器：实时预览、工具栏、slug 自动生成、封面上传（格线稿纸输入区）。
- 分类 / 标签管理。
- 列表分页、状态筛选、搜索，表单校验提示，删除二次确认。

## 本地开发

### 1. 环境要求

- Node.js **20+**（推荐 22）
- PostgreSQL **14+**（或使用仓库自带的 `docker-compose.yml`）

### 2. 安装依赖

```bash
npm install
```

### 3. 配置环境变量

```bash
cp .env.example .env
```

然后按下方「环境变量」一节填写 `.env`。

### 4. 准备数据库

使用 Docker：

```bash
docker compose up -d
```

或使用本机 PostgreSQL，创建数据库与用户后修改 `DATABASE_URL`。

首次初始化数据库（以下二选一）：

```bash
# 开发环境：根据 schema 生成并应用迁移
npm run db:migrate

# 或者直接把 schema 同步到数据库（不生成迁移文件）
npm run db:push
```

导入示例数据（4 个分类、10 个标签、6 篇文章，其中 5 篇已发布、1 篇草稿）：

```bash
npm run db:seed
```

### 5. 启动

```bash
npm run dev
```

打开 <http://localhost:3000>，后台入口 <http://localhost:3000/admin>。

## 环境变量

| 变量 | 必填 | 说明 |
| --- | --- | --- |
| `DATABASE_URL` | ✅ | PostgreSQL 连接串。Vercel 上使用 Neon / Vercel Postgres 的 **pooled** 连接串。 |
| `ADMIN_EMAIL` | ✅ | 后台管理员邮箱。 |
| `ADMIN_PASSWORD_HASH` | ✅ | 管理员密码哈希，格式 `scrypt:<salt-hex>:<key-hex>`，**不要填明文密码**。 |
| `AUTH_SECRET` | ✅ | 会话 Cookie 签名密钥，建议 32 字节以上随机字符串。 |
| `BLOB_READ_WRITE_TOKEN` | ⬜ | 配置后封面上传到 Vercel Blob；留空时后台使用「填写图片 URL」。 |
| `NEXT_PUBLIC_SITE_URL` | ⬜ | 站点对外地址，用于元数据 / canonical，本地为 `http://localhost:3000`。 |

> 注意：Next.js 会通过 `dotenv-expand` 展开 `.env` 中的 `$`，因此密码哈希使用冒号分隔而不是 `$` 分隔，复制时请保持原样。

### 生成管理员密码哈希

```bash
npm run hash-password -- "你的强密码"
```

将输出（`scrypt:...:...`）填入 `ADMIN_PASSWORD_HASH`。**明文密码不要写进 `.env.example`、README 或任何提交记录。**

### 生成 AUTH_SECRET

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

修改 `ADMIN_EMAIL` / `ADMIN_PASSWORD_HASH` 后需要重启服务（`npm run dev` / `npm start`）。

## 常用脚本

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动开发服务器 |
| `npm run build` | `prisma generate` + 生产构建 |
| `npm run start` | 启动生产服务器（需先 build） |
| `npm run lint` | ESLint 检查 |
| `npm run db:migrate` | 创建并应用开发迁移 |
| `npm run db:push` | 直接把 schema 同步到数据库 |
| `npm run db:seed` | 导入示例数据 |
| `npm run hash-password -- "..."` | 生成 `ADMIN_PASSWORD_HASH` |

## 部署到 Vercel

1. **创建数据库**：在 Vercel Marketplace 添加 Neon / Vercel Postgres，给项目注入 `DATABASE_URL`（使用 pooled 连接串）。
2. **执行迁移**：在本地或 CI 中针对生产库运行：
   ```bash
   DATABASE_URL="<生产连接串>" npx prisma migrate deploy
   ```
   若只想同步 schema，也可以用 `npx prisma db push`（生产环境更推荐迁移）。
3. **配置环境变量**（Project → Settings → Environment Variables）：
   - `DATABASE_URL`
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD_HASH`（用 `npm run hash-password` 生成）
   - `AUTH_SECRET`（随机长字符串）
   - `NEXT_PUBLIC_SITE_URL`（如 `https://your-domain.com`）
   - `BLOB_READ_WRITE_TOKEN`（可选：在 Vercel 创建 Blob Store 后自动注入）
4. **构建命令**：保持默认 `npm run build`（已包含 `prisma generate`）。
5. **部署完成后**访问 `/admin`，用 `ADMIN_EMAIL` 与生成哈希时对应的明文密码登录。
6. 可选：导入示例文章 `npx prisma db seed`（生产环境一般不需要）。

> 未配置 `BLOB_READ_WRITE_TOKEN` 时，上传接口会返回明确的错误提示，后台可改用「填写图片 URL」完成封面设置。

## 项目结构

```
.
├── docs/preview/              # README 截图（WebP，不参与构建）
├── prisma/
│   ├── schema.prisma          # Post / Category / Tag / SiteSetting
│   ├── migrations/            # 数据库迁移
│   └── seed.ts                # 示例数据
├── public/                    # 头像、Hero 图、文章封面（webp）、OG 图、favicon
├── scripts/hash-password.mjs  # 生成 scrypt 密码哈希
├── src/
│   ├── app/
│   │   ├── (site)/            # 前台：首页 / 文章 / 分类 / 标签 / 关于
│   │   ├── admin/
│   │   │   ├── login/         # 登录页
│   │   │   └── (protected)/   # 后台：仪表盘 / 文章 / 分类 / 标签 / 设置
│   │   ├── api/upload/        # 封面上传（Vercel Blob）
│   │   ├── layout.tsx
│   │   ├── globals.css
│   │   └── not-found.tsx
│   ├── components/
│   │   ├── site/              # Header / Footer / 背景 / 卡片 / 导航 / SVG 涂鸦与贴纸
│   │   ├── admin/             # 编辑器 / 上传 / 确认删除
│   │   └── markdown/
│   └── lib/                   # prisma / auth / 数据查询 / Server Actions
├── docker-compose.yml         # 本地 PostgreSQL
├── tailwind.config.ts
└── .env.example
```

### 关键实现说明

- **认证**：登录成功后签发 `nb_session` httpOnly Cookie，内容为 `payload.signature`（HMAC-SHA256，7 天有效）。密码使用 Node `scrypt` 加盐哈希，校验时使用常量时间比较。没有使用 middleware，后台布局 `(protected)/layout.tsx` 与每个 Server Action 都调用 `requireSession()`，服务端强制鉴权。
- **数据访问**：所有查库页面声明 `export const dynamic = "force-dynamic"`，构建阶段不访问数据库；公开查询统一使用 `visibleWhere`（只取已发布且发布时间已到）。
- **定时发布**：文章状态为 `PUBLISHED` 且 `publishedAt <= now()` 才对外可见，后台可设置未来时间实现定时上线。
- **上传**：`/api/upload` 需登录，优先写入 Vercel Blob；未配置或失败时返回可读错误信息，前端保留「填写图片 URL」输入。
- **主题**：CSS 变量 + `data-theme` 属性切换，默认亮色（米白纸张），暗色为「夜间书桌」；`layout.tsx` 内联脚本在首屏读取 `localStorage.theme` 避免闪烁；动画在 `prefers-reduced-motion: reduce` 下自动关闭。
- **视觉令牌**：颜色以 `--c-*`（RGB 三元组，配合 Tailwind `<alpha-value>`）集中在 `src/app/globals.css`，语义为纸张 `bg/bg-soft/panel`、墨色 `line/fg/muted`、朱红 `accent`、淡蓝 `azure`、便签 `gold`、后台侧栏 `nav/nav-soft`（不随主题翻转）；`tailwind.config.ts` 只做映射。
- **装饰实现**：纸胶带用 `clip-path` + 斜向条纹渐变、印章用不规则 `border-radius`、撕纸边用 `mask`、纸张颗粒用 `feTurbulence` data-URI，星形 / 爱心 / 回形针 / 对话框等涂鸦为 `src/components/site/Doodles.tsx` 中的内联 SVG，均不引用外部图片或第三方素材。

## License

个人项目，仅供学习参考。
