import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: [
    "/how-we-use-ai",
    // Signed-in and private areas that stay on the current platform
    "/academy/", "/student/", "/parent-portal/", "/parent/", "/parent-input/", "/parent-dashboard/", "/api/",
    "/enrol/", "/report-print/", "/report-parent/", "/reports/share/", "/projects/share/", "/tutor-input/",
    "/teacher-input-aspire/", "/testimonials/", "/feedback/", "/checkout/",
  ] }, sitemap: "https://www.lurnable.com/sitemap.xml" };
}
