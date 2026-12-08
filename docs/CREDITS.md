# 素材来源与许可

代码本身采用 **MIT 许可**（见仓库根目录的 `LICENSE`）；本文列出的是代码之外那些
第三方素材的来源与许可，它们各自遵循自己的条款，**不包含在 MIT 许可之内**。

本站的装饰元素（纸胶带、印章、撕纸边、格线纸、星星 / 爱心 / 回形针 / 对话框等涂鸦）全部由
CSS 与内联 SVG 绘制，不含第三方图片。仓库里唯一的位图素材如下。

## 照片（Unsplash License）

以下 4 张来自 [Unsplash](https://unsplash.com)，采用
[Unsplash License](https://unsplash.com/license)：可免费用于商业与非商业用途，无需署名，
但不允许原样出售或打包分发其他平台的素材库。

| 用途 | 文件 | Unsplash 图片 ID |
| --- | --- | --- |
| 前端开发 封面 | `public/covers/frontend.webp` | `photo-1534430071631-854ff55eec78` |
| 独立开发 封面 | `public/covers/indie.webp` | `photo-1657009933507-4092b2b843b7` |
| 设计随笔 封面 | `public/covers/design.webp` | `photo-1637689113621-73951984fcc1` |
| 夜间实验 封面 | `public/covers/ai-night.webp` | `photo-1519791883288-dc8bd696e667` |

原图通过 `https://images.unsplash.com/photo-<ID>` 获取，随后统一裁成 1600×900、
做了轻微降饱和与暖色处理（与站点 `.photo-img` 的滤镜方向一致），再编码为 WebP。
作者署名以各图片在 Unsplash 上的页面为准。

## 本项目自有的插画与图像

以下均为本项目生成 / 绘制的原创图，不涉及第三方版权素材：

- `public/doodles/chibi-wave.webp`、`public/doodles/chibi-neko.webp`：
  AI 生成的原创 Q 版水彩小人（挥手 / 猫耳读书），无真实画师作品，无既存动漫 IP 角色
- `public/covers/anime.webp`：二次元篇封面（水笔插画风格，配合该篇主题）
- `public/hero.webp`：首页主图
- `public/avatar.webp`：头像
- `public/og-default.jpg`：社交分享默认图
- `public/favicon.svg`、`src/components/site/Doodles.tsx`：矢量图标与涂鸦
  （含新增的樱花 `Sakura`，全部手写 SVG）

## 字体

本站使用的三款字体全部是 **SIL Open Font License 1.1** 的免费字体，可商用、可再分发
（再分发时不得改名出售、须保留许可与版权声明）：

| 字族 | 用途 | 许可 |
| --- | --- | --- |
| Ma Shan Zheng（马善政毛笔楷书） | 大标题、`.brush` | OFL 1.1 |
| Noto Serif SC（思源宋体） | 正文 | OFL 1.1 |
| Caveat | 手写批注、`.hand`、印章 | OFL 1.1 |

字体文件**自托管**在 `public/fonts/`，不再从 `fonts.googleapis.com` 加载 —— 该域名在
中国大陆不可达，会让整站的 FCP 卡在跨域渲染阻塞样式上。

- `scripts/fetch-fonts.mjs`：从 Google Fonts 拉取 CSS 与全部 woff2 分片，按内容哈希
  命名后写入 `public/fonts/`，并生成 `src/app/fonts.css`；同时把三份 OFL 许可原文
  抓成 `public/fonts/{caveat,mashanzheng,notoserifsc}-OFL.txt` 一起分发
- Google 对这三款字族是「一个可变字体文件 + 每个请求字重重复声明一次」，脚本把同一
  文件的多个字重块合并成 `font-weight: 400 700` 这样的区间，样式表因此小一半
- `next.config.ts` 给 `/fonts/*` 加了 `max-age=31536000, immutable`
- 重新生成：`node scripts/fetch-fonts.mjs`

许可原文以上方三个 `-OFL.txt` 文件为准，上游仓库为
[google/fonts](https://github.com/google/fonts)。
