// Netlify build entry point.
//
// Production: push Convex functions/schema with CONVEX_DEPLOY_KEY, then build
// Next.js with NEXT_PUBLIC_CONVEX_URL injected by the Convex CLI.
//
// Every other context (deploy previews, branch deploys): Convex refuses to push
// to a production deployment from a non-production build, and it shouldn't —
// a preview must never change the live backend. Instead, look up the URL of the
// deployment the key points to and build Next.js against it without deploying.
import { spawnSync } from "node:child_process"

function run(cmd, env = process.env) {
  const result = spawnSync(cmd, { shell: true, stdio: "inherit", env })
  process.exit(result.status ?? 1)
}

async function resolveConvexUrl() {
  if (process.env.NEXT_PUBLIC_CONVEX_URL) return process.env.NEXT_PUBLIC_CONVEX_URL

  const deployKey = process.env.CONVEX_DEPLOY_KEY
  if (!deployKey) {
    throw new Error(
      "Neither NEXT_PUBLIC_CONVEX_URL nor CONVEX_DEPLOY_KEY is set, so the Convex URL can't be determined."
    )
  }

  const host = process.env.CONVEX_PROVISION_HOST || "https://api.convex.dev"
  const res = await fetch(new URL("/api/deployment/url_for_key", host), {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deployKey }),
  })
  if (!res.ok) {
    throw new Error(`Looking up the Convex deployment URL failed with HTTP ${res.status}.`)
  }
  const url = await res.json()
  if (typeof url !== "string" || !url.startsWith("https://")) {
    throw new Error("Convex returned an unexpected deployment URL.")
  }
  return url
}

if (process.env.CONTEXT === "production") {
  run("npx convex deploy --cmd 'npm run build'")
} else {
  try {
    const url = await resolveConvexUrl()
    console.log(
      `Non-production build (${process.env.CONTEXT ?? "unknown"}): skipping Convex deploy, building against ${url}`
    )
    run("npm run build", { ...process.env, NEXT_PUBLIC_CONVEX_URL: url })
  } catch (err) {
    console.error(err instanceof Error ? err.message : err)
    process.exit(1)
  }
}
