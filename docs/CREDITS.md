# 素材来源与许可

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

- Ma Shan Zheng、Noto Serif SC、Caveat —— 经 Google Fonts 加载，均为 SIL Open Font License 1.1。
