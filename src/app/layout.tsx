import type { Metadata, Viewport } from "next";
import { Orbitron } from "next/font/google";

import "highlight.js/styles/atom-one-dark.css";
import "./globals.css";

import { assertServerEnv, ConfigError } from "@/lib/env";
import { getMetadataBase } from "@/lib/site-url";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["500", "700", "900"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "雪の間 · YUKI NO MA",
    template: "%s · 雪の間",
  },
  description: "在霓虹与代码之间，记录一些想法。一个关于前端工程与二次元文化的个人博客。",
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: "雪の間",
    title: "雪の間 · YUKI NO MA",
    description: "在霓虹与代码之间，记录一些想法。",
    images: ["/og-default.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "雪の間 · YUKI NO MA",
    description: "在霓虹与代码之间，记录一些想法。",
    images: ["/og-default.jpg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#060912",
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
    <html lang="zh-CN" data-theme="dark" className={orbitron.variable}>
      <body className="min-h-screen antialiased">
        <main className="mx-auto flex min-h-screen max-w-3xl flex-col justify-center px-6 py-16">
          <p className="font-display text-[11px] tracking-[0.4em] text-pink">CONFIG / ERROR</p>
          <h1 className="mt-3 font-jp text-3xl font-bold text-fg">服务端配置错误</h1>
          <pre className="mt-6 whitespace-pre-wrap rounded-2xl border border-pink/30 bg-panel/60 p-5 text-xs leading-relaxed text-fg/85">
            {message}
          </pre>
          <p className="mt-5 text-xs text-muted">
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
    <html lang="zh-CN" data-theme="dark" suppressHydrationWarning className={orbitron.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Zen+Maru+Gothic:wght@400;500;700&display=swap"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
