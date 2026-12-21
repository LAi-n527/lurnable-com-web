import type { NextConfig } from "next";

// Static pages only: lurnable.com's Replit backend (UCP system, Proposal & Invoice, LADI) stays where it is,
// and the edge router sends just the listed public paths here (docs/front-end/go-live-plan.md).
const config: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
};

export default config;
