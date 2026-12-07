/* Seed data for local development.
 * Run with: npm run db:seed
 */
import { PrismaClient, PostStatus } from "@prisma/client";

import { estimateReadingTime, excerptFrom } from "../src/lib/utils";

const prisma = new PrismaClient();

function daysAgo(days: number, hour = 21) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, 0, 0, 0);
  return d;
}

const categories = [
  { name: "前端开发", slug: "frontend", description: "组件、状态、性能，以及那些让界面变顺滑的细节。" },
  { name: "工程实践", slug: "engineering", description: "部署、数据库、工具链，让项目稳稳跑起来。" },
  { name: "设计随笔", slug: "design", description: "关于布局、字体、动效和一点点审美执念。" },
  { name: "二次元", slug: "anime", description: "看番、听歌、偶尔写点观后感。" },
];

const tags = [
  { name: "Next.js", slug: "nextjs" },
  { name: "React", slug: "react" },
  { name: "TypeScript", slug: "typescript" },
  { name: "Prisma", slug: "prisma" },
  { name: "部署", slug: "deploy" },
  { name: "Vercel", slug: "vercel" },
  { name: "设计系统", slug: "design-system" },
  { name: "AI", slug: "ai" },
  { name: "二次元", slug: "acg" },
  { name: "生活", slug: "life" },
];

const posts = [
  {
    slug: "nextjs-app-router-blog-rebuild",
    title: "用 Next.js App Router 重构个人博客：一次彻底的减法",
    excerpt:
      "把旧的静态生成博客推倒重来，用 App Router、Server Actions 和 Prisma 重新搭一套。记录几个关键取舍。",
    category: "frontend",
    tags: ["nextjs", "react", "typescript"],
    coverImage: "/covers/frontend.webp",
    daysAgo: 2,
    content: `> 旧博客用了三年，配置文件比文章还多。这次决定只保留真正需要的部分。

## 为什么要重写

旧站是典型的「先把插件装齐」：SEO、评论、搜索、统计各来一套，构建时间从 30 秒涨到 4 分钟。真正写的文章却没几篇。

这次的目标很朴素：

- 前台只读，尽量静态化
- 后台够用就好，不要 CMS 的复杂度
- 部署一个 \`git push\` 搞定

## 目录结构

App Router 让「页面即目录」这件事变得非常直观：

\`\`\`ts
app/
  (site)/           // 前台，共享 Header / Footer
    page.tsx        // 首页
    posts/[slug]/   // 文章详情
  admin/            // 后台，独立布局
  api/upload/       // 图片上传
\`\`\`

前台用一个路由组 \`(site)\` 包住，这样后台就不会继承博客的导航和背景装饰。

## 数据获取的取舍

个人博客的访问量很小，不需要为每个页面做精细的 ISR。除了完全静态的关于页，其余页面直接 \`force-dynamic\`：

| 方案 | 优点 | 缺点 |
| --- | --- | --- |
| SSG + revalidate | 快 | 后台发布后要等 |
| force-dynamic | 实时 | 每次查一次库 |
| ISR 按标签 | 折中 | 心智负担 |

最后选了动态渲染：数据量小，Neon 的冷启动也能接受，换来的是「发布即生效」。

## Server Actions 写后台

新建、编辑、删除都走 Server Actions，不需要额外写一套 REST API：

\`\`\`ts
"use server";

export async function savePostAction(prev, formData: FormData) {
  await requireSessionForAction();
  const title = String(formData.get("title") ?? "").trim();
  if (!title) return { error: "标题不能为空。" };
  // ...
  redirect("/admin/posts?saved=1");
}
\`\`\`

配合 \`useActionState\`，错误信息可以直接显示在表单里，体验接近传统后台。

## 一点反思

重写的过程其实是在删东西。每删掉一个功能，都在问自己：没有它，读者会少什么？

答案通常是：什么都不会少。`,
  },
  {
    slug: "midnight-code-and-anime",
    title: "深夜的代码与番剧：关于我的双线生活",
    excerpt:
      "白天写业务代码，晚上写自己的代码，间隙里看两集动画。这样的生活到底算不算浪费？",
    category: "anime",
    tags: ["acg", "life"],
    coverImage: "/covers/anime.webp",
    daysAgo: 6,
    content: `## 凌晨一点的显示器

窗外的城市已经暗下来，只有屏幕还亮着。光标在编辑器里一闪一闪，像某种安静的呼吸。

有人说程序员和动画爱好者是两种完全不同的人。但我一直觉得它们很像：

- 都需要耐心地搭建世界
- 都在意细节，哪怕没人注意到
- 都会为了一个「感觉对了」的瞬间反复调整

## 关于「浪费时间」的焦虑

二十几岁的时候，总觉得时间必须被「有效利用」。看番是浪费时间，写没人看的博客也是。

后来想通了一件事：**喜欢本身就是理由**。

> 如果一件事只能带来快乐，那它依然是值得的。

## 最近在看的

- 《赛博朋克：边缘行者》—— 重看第三遍，还是会在结尾停下来
- 《葬送的芙莉莲》—— 节奏很慢，但每一帧都想截图
- 《孤独摇滚》—— 看完想重新学吉他

## 代码与故事之间

这个博客的名字叫「雪の間」，意思是雪落下的间隙。取这个名字，是希望它能容纳两种东西：冷静的技术记录，和一点不那么理性的热爱。

如果你也在深夜写过代码，或者为某个虚构角色难过过，那我们大概能聊得来。`,
  },
  {
    slug: "vercel-postgres-blob-notes",
    title: "在 Vercel 上跑 Postgres 和 Blob：踩过的几个坑",
    excerpt:
      "连接池、预览环境的环境变量、Blob 的访问权限……把项目部署到 Vercel 时真正会卡住人的地方。",
    category: "engineering",
    tags: ["deploy", "vercel", "prisma"],
    coverImage: "/covers/indie.webp",
    daysAgo: 11,
    content: `## Serverless 与连接池

Vercel 的每个函数实例都是独立的。如果不做连接池，Prisma 会在冷启动时疯狂建连接，直到把数据库打满。

解决方案：使用 Neon / Vercel Postgres 提供的 **pooled connection string**，通常带 \`-pooler\` 后缀。

\`\`\`bash
# .env
DATABASE_URL="postgres://user:pass@host-pooler.region.aws.neon.tech/db?sslmode=require"
\`\`\`

Prisma 侧再加一个参数，避免连接被提前关闭：

\`\`\`ts
new PrismaClient({
  datasources: { db: { url: process.env.DATABASE_URL } },
});
\`\`\`

## 构建阶段不要连数据库

如果页面在构建时预渲染，Vercel 构建机器必须能访问数据库。更稳妥的做法是：

1. 所有查询页设置 \`export const dynamic = "force-dynamic"\`
2. 迁移用 \`prisma migrate deploy\`，单独在本地或 CI 跑

## Blob 上传的三个细节

- \`access: "public"\` 才会返回可直接访问的 URL
- 文件名要清洗，否则特殊字符会让 URL 很难看
- 令牌缺失时要有明确的降级提示，而不是让按钮静默失败

\`\`\`ts
if (!process.env.BLOB_READ_WRITE_TOKEN) {
  return NextResponse.json(
    { error: "未配置图片存储，请改用图片 URL。" },
    { status: 501 },
  );
}
\`\`\`

## 环境变量分环境

预览部署（Preview）默认会继承 Production 的变量。如果不想让预览环境写到正式库，记得在 Vercel 面板里为 Preview 单独配置一套数据库。

> 这条坑我踩了两次，第二次是因为忘了第一次。`,
  },
  {
    slug: "design-system-is-not-a-component-library",
    title: "设计系统不是组件库：聊聊界面里的秩序",
    excerpt:
      "把按钮和输入框堆进一个仓库，不等于有了设计系统。真正难的是约束与一致性。",
    category: "design",
    tags: ["design-system", "react"],
    coverImage: "/covers/design.webp",
    daysAgo: 18,
    content: `## 组件库只是结果

很多团队说「我们有设计系统」，实际指的是「我们有一个 Button 组件」。但设计系统真正解决的问题是：

- 同样的场景，大家会不会做出同样的选择？
- 新同学能不能在不问人的情况下做出「对」的界面？

## 三层结构

一个能用的设计系统，通常有三层：

1. **设计令牌（Tokens）**：颜色、间距、字号、圆角
2. **基础组件（Primitives）**：Button、Input、Card
3. **模式（Patterns）**：表单校验、空状态、加载骨架

多数团队只做了第二层，然后发现改一次主色要改 40 个文件。

## 用 CSS 变量承载主题

\`\`\`css
:root {
  --c-bg: 244 241 232;    /* 米白纸张 */
  --c-accent: 191 59 44;  /* 朱红印章 */
}

[data-theme="dark"] {
  --c-bg: 25 29 41;       /* 夜间书桌 */
  --c-accent: 214 100 78;
}
\`\`\`

Tailwind 里映射成颜色后，切换主题只需要改一个 \`data-theme\` 属性。

## 一致性来自约束

好的设计系统不是给你更多选择，而是帮你更快地排除错误选项。

> 约束不是限制创造力，而是把创造力留给真正重要的地方。`,
  },
  {
    slug: "local-llm-weekend-experiment",
    title: "周末实验：在本地跑一个能用的语言模型",
    excerpt:
      "消费级显卡能不能跑出可用的写作助手？记录一次从下载权重到接进编辑器的尝试。",
    category: "engineering",
    tags: ["ai", "life"],
    coverImage: "/covers/ai-night.webp",
    daysAgo: 25,
    content: `## 动机

我只是想让编辑器里有一个「续写一段」的按钮，不想把草稿发到任何云端。

## 硬件与模型

- 一张 12GB 显存的显卡
- 量化后的 7B / 8B 模型
- 推理服务暴露一个兼容 OpenAI 的接口

启动命令大概是这样：

\`\`\`bash
llama-server -m ./models/model-q4.gguf \\
  --port 8080 \\
  --ctx-size 8192 \\
  --n-gpu-layers 99
\`\`\`

## 接进编辑器

因为接口兼容，前端几乎不用改，只把 baseURL 指向本地：

\`\`\`ts
const client = new OpenAI({
  baseURL: "http://127.0.0.1:8080/v1",
  apiKey: "local",
});
\`\`\`

## 实际体验

- 短文本润色：够用
- 长文结构：容易跑偏
- 代码补全：不如专门的代码模型

## 结论

它不会取代云端模型，但作为一个「不会外传数据」的写作助手，已经足够有趣。

> 最重要的是：整个过程没有一行代码离开这台机器。`,
  },
];

async function main() {
  console.log("Seeding database…");

  for (const c of categories) {
    await prisma.category.upsert({ where: { slug: c.slug }, create: c, update: c });
  }
  for (const t of tags) {
    await prisma.tag.upsert({ where: { slug: t.slug }, create: t, update: t });
  }

  for (const item of posts) {
    const category = await prisma.category.findUnique({ where: { slug: item.category } });
    const tagRecords = await prisma.tag.findMany({ where: { slug: { in: item.tags } } });
    const publishedAt = daysAgo(item.daysAgo);

    const data = {
      title: item.title,
      slug: item.slug,
      excerpt: item.excerpt,
      content: item.content,
      coverImage: item.coverImage,
      status: PostStatus.PUBLISHED,
      publishedAt,
      readingTime: estimateReadingTime(item.content),
      categoryId: category?.id ?? null,
    };

    await prisma.post.upsert({
      where: { slug: item.slug },
      create: data,
      update: data,
    });

    const post = await prisma.post.findUnique({ where: { slug: item.slug } });
    if (post) {
      await prisma.postTag.deleteMany({ where: { postId: post.id } });
      if (tagRecords.length) {
        await prisma.postTag.createMany({
          data: tagRecords.map((t) => ({ postId: post.id, tagId: t.id })),
          skipDuplicates: true,
        });
      }
    }
  }

  // A draft post so the admin list has both states.
  const draftCategory = await prisma.category.findUnique({ where: { slug: "design" } });
  const draftContent = `## 草稿

关于阅读时间、留白和排版的零散笔记，还没想好怎么组织。

- 一屏放多少字合适
- 行高与字号的比值
- 什么时候该用留白，什么时候该用分割线

（待补充）`;
  await prisma.post.upsert({
    where: { slug: "draft-layout-notes" },
    create: {
      title: "排版笔记：留白、行高与阅读节奏（草稿）",
      slug: "draft-layout-notes",
      excerpt: excerptFrom(draftContent, 80),
      content: draftContent,
      coverImage: null,
      status: PostStatus.DRAFT,
      publishedAt: null,
      readingTime: estimateReadingTime(draftContent),
      categoryId: draftCategory?.id ?? null,
    },
    update: {},
  });

  await prisma.siteSetting.upsert({
    where: { id: "site" },
    create: {
      id: "site",
      siteName: "雪の間",
      siteNameEn: "YUKI NO MA",
      tagline: "在代码与生活之间，记录一些温柔的碎片。",
      description:
        "一个关于前端工程、独立开发与二次元文化的小小角落。偶尔写代码，偶尔看番，偶尔在深夜怀疑人生。",
      avatarUrl: "/avatar.webp",
      heroImage: "/hero.webp",
      githubUrl: "https://github.com/XueQi-Lu",
      twitterUrl: "",
      email: "hello@example.com",
    },
    update: {},
  });

  const [postCount, catCount, tagCount] = await Promise.all([
    prisma.post.count(),
    prisma.category.count(),
    prisma.tag.count(),
  ]);
  console.log(`Done. ${postCount} posts, ${catCount} categories, ${tagCount} tags.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
