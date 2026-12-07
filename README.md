# NEON / LOG · Personal Blog

一个日式动漫二次元 × 未来科技感风格的个人博客，基于 **Next.js App Router + TypeScript + Tailwind CSS + Prisma / PostgreSQL** 构建，自带单管理员后台。

- 深色近黑靛蓝底、霓虹青 / 粉 / 紫点缀、渐变描边、光晕与玻璃拟态。
- 支持暗 / 亮主题切换（默认深色），尊重 `prefers-reduced-motion`。
- 移动端底部导航、懒加载图片、响应式布局。
- Markdown 文章、代码高亮、阅读时间、上一篇 / 下一篇。
- 后台支持文章增删改、草稿 / 发布 / 定时发布、封面上传、分类与标签管理。

## 技术栈

| 层 | 选择 |
| --- | --- |
| 框架 | Next.js 15（App Router、Server Actions） |
| 语言 | TypeScript |
| 样式 | Tailwind CSS 3 + `@tailwindcss/typography` |
| 数据库 | PostgreSQL + Prisma 6 |
| Markdown | react-markdown + remark-gfm + rehype-highlight |
| 认证 | HMAC-SHA256 签名 httpOnly Cookie + scrypt 密码哈希 |
| 图片上传 | Vercel Blob（可选，失败时回退为图片 URL） |

## 功能

**前台**

- 首页：Hero、最新文章、分类、标签云、社交入口。
- 文章列表：分页、分类 / 标签筛选、关键词搜索。
- 文章详情：Markdown 渲染、代码高亮、阅读时间、上一篇 / 下一篇。
- 分类页、标签页、关于页、404 页面。
- 暗 / 亮主题切换（默认深色，localStorage 记忆）。

**后台 `/admin`**

- 单管理员登录（邮箱 + 密码，密码只存哈希）。
- 文章管理：新建 / 编辑 / 删除、草稿 ↔ 发布、定时发布。
- Markdown 编辑器：实时预览、工具栏、slug 自动生成、封面上传。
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
├── prisma/
│   ├── schema.prisma          # Post / Category / Tag / SiteSetting
│   ├── migrations/            # 数据库迁移
│   └── seed.ts                # 示例数据
├── public/                    # 头像、Hero 图、SVG 封面、favicon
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
│   │   ├── site/              # Header / Footer / 背景 / 卡片 / 导航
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
- **主题**：CSS 变量 + `data-theme` 属性切换，默认深色；动画在 `prefers-reduced-motion: reduce` 下自动关闭。

## License

个人项目，仅供学习参考。
