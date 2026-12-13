// Cloudflare Workers 部署配置（@opennextjs/cloudflare）
// 本站为纯 SSG（dynamicParams=false）+ 图 unoptimized，
// 无需 R2 增量缓存，也无需 Cloudflare Images，故用最小默认配置。
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig();
