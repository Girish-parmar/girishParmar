import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { site } from "@/data/content";
import appCss from "../styles.css?url";

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      name: site.name,
      url: "https://girishparmar.in",
      description: site.description,
    },
    {
      "@type": "Person",
      name: site.name,
      jobTitle: "Excel, AI, and Power BI coach",
      description: site.description,
      url: "https://girishparmar.in",
      email: site.email,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Navagam, Kamrej",
        addressLocality: "Surat",
        postalCode: "394185",
        addressCountry: "IN",
      },
      knowsAbout: ["Microsoft Excel", "Artificial intelligence", "Power BI", "Algorithmic trading"],
    },
  ],
};

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: site.title },
      { name: "description", content: site.description },
      { name: "theme-color", content: "#F6F1E7" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", href: "/__grok/icon-180.png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(personSchema),
      },
    ],
  }),
  component: () => (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
