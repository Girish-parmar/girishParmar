import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as whatsapp, d as importantCertificates, p as practice } from "./router-rWamx3MD.mjs";
import { n as SiteFrame, t as PageIntro } from "./shell-BSbbXYAf.mjs";
import { n as ExternalLink, r as Section, t as Card } from "./ui-BNq44OHh.mjs";
// node_modules/.nitro/vite/services/ssr/assets/expertise-ByAOuOfV.js
var import_jsx_runtime = require_jsx_runtime();
function ExpertisePage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
			kicker: "Practice",
			title: "What sits behind the teaching",
			lead: "Formal study, market certificates, and tools used to remove repeat work."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "grid gap-4 md:grid-cols-2",
			children: practice.map((item) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: item.title
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: item.body
			})] }, item.title))
		}) }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
			title: "Main certificates",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid gap-6 md:grid-cols-2",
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
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-semibold",
							children: item.name
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted",
							children: item.detail
						})]
					})] })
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
export { ExpertisePage as component };
