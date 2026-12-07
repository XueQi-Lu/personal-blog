import type { Metadata, Viewport } from "next";

import "highlight.js/styles/atom-one-dark.css";
import "./globals.css";

import { assertServerEnv, ConfigError } from "@/lib/env";
import { getMetadataBase } from "@/lib/site-url";

const TAGLINE = "在代码与生活之间，记录一些温柔的碎片。";

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "雪の間 · YUKI NO MA",
    template: "%s · 雪の間",
  },
  description: `${TAGLINE}一个关于前端工程与二次元文化的个人博客。`,
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "雪の間",
    title: "雪の間 · YUKI NO MA",
    description: TAGLINE,
    images: ["/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "雪の間 · YUKI NO MA",
    description: TAGLINE,
    images: ["/og-default.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#f4f1e8",
  width: "device-width",
  initialScale: 1,
};

const themeScript = `
(function() {
  try {
    var t = localStorage.getItem('theme');
    if (t === 'light' || t === 'dark') document.documentElement.dataset.theme = t;
  } catch (e) {}
})();
`;

function ConfigScreen({ message }: { message: string }) {
  return (
    <html lang="zh-CN" data-theme="light">
      <body className="min-h-screen antialiased">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
          <p className="eyebrow text-accent">Note to self</p>
          <h1 className="mt-2 font-brush text-4xl leading-tight text-fg">服务端配置错误</h1>
          <pre className="mt-6 whitespace-pre-wrap border border-line/15 bg-bg-soft p-5 font-mono text-xs leading-relaxed text-fg/85 shadow-paper-sm">
            {message}
          </pre>
          <p className="mt-5 text-sm text-muted">
            修复环境变量后重启服务；变量说明见 <code>.env.example</code> 与 README。
          </p>
        </main>
      </body>
    </html>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  try {
    assertServerEnv();
  } catch (error) {
    const message =
      error instanceof ConfigError
        ? error.message
        : "服务端环境变量校验失败，请检查部署配置。";
    return <ConfigScreen message={message} />;
  }

  return (
    <html lang="zh-CN" data-theme="light" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Ma+Shan+Zheng&family=Caveat:wght@500;600;700&family=Noto+Serif+SC:wght@400;500;600;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
