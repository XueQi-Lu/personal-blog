export async function register() {
  if (process.env.NEXT_RUNTIME !== "nodejs") return;

  const { assertServerEnv, ConfigError } = await import("@/lib/env");
  try {
    assertServerEnv();
    console.info("[env] 服务端环境变量校验通过。");
  } catch (error) {
    // Keep the process alive so the root layout can render an explicit
    // configuration error page instead of an opaque 500 on the first request.
    const message =
      error instanceof ConfigError ? error.message : "服务端环境变量校验失败，请检查部署配置。";
    console.error(`[env] 启动配置校验失败：\n${message}`);
  }
}
