import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as whatsapp, d as importantCertificates, r as certificates, s as epatCertificates } from "./router-B9_cz6wp.mjs";
import { n as SiteFrame, t as PageIntro } from "./shell-zwIOBxAs.mjs";
import { n as ExternalLink, r as Section } from "./ui-BNq44OHh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/achievements-iV28_lOe.js
var import_jsx_runtime = require_jsx_runtime();
function AchievementsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Achievements",
			title: "Main certificates",
			lead: "Quantsapp Option Certification Level 2, and the EPAT Certificate of Excellence."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-8",
			children: importantCertificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
				to: "/certificate/$id",
				params: { id: item.id },
				className: "block",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: item.href,
					alt: item.name,
					className: "w-full rounded-xl border border-line"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
					className: "mt-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl",
							children: item.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-muted",
							children: item.detail
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm font-semibold text-saffron",
							children: "View"
						})
					]
				})] })
			}, item.id))
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, {
			title: "EPAT modules",
			lead: "Links only. Open the certificate.",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mx-auto max-w-3xl divide-y divide-line",
				children: epatCertificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-baseline justify-between gap-3 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: item.detail
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/certificate/$id",
						params: { id: item.id },
						className: "text-sm font-semibold text-saffron hover:underline",
						children: "View"
					})]
				}, item.id))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Other certificates",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "mx-auto max-w-3xl divide-y divide-line",
				children: certificates.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
					className: "flex flex-wrap items-baseline justify-between gap-3 py-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-semibold",
						children: item.name
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-sm text-muted",
						children: item.detail
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/certificate/$id",
						params: { id: item.id },
						className: "text-sm font-semibold text-saffron hover:underline",
						children: "View"
					})]
				}, item.id))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-10 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					href: whatsapp.href,
					children: whatsapp.label
				})
			})]
		})
	] });
}
export { AchievementsPage as component };
