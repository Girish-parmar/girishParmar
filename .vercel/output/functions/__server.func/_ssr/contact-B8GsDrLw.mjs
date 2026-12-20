import { _ as whatsapp, g as site } from "./router-B9_cz6wp.mjs";
import { n as SiteFrame, t as PageIntro } from "./shell-zwIOBxAs.mjs";
import { n as ExternalLink, t as Card } from "./ui-BNq44OHh.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/contact-B8GsDrLw.js
var import_jsx_runtime = require_jsx_runtime();
function ContactPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: "Contact",
		title: "Business WhatsApp",
		lead: whatsapp.note
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto grid max-w-3xl gap-4 px-5 pb-20 md:px-8",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Card, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-2xl",
				children: whatsapp.number
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-muted",
				children: "This is the only WhatsApp for courses and coaching."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExternalLink, {
					href: whatsapp.href,
					children: whatsapp.label
				})
			})
		] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "pt-2 text-center text-muted",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					className: "font-semibold text-saffron",
					href: `mailto:${site.email}`,
					children: site.email
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mx-2",
					children: "·"
				}),
				site.location
			]
		})]
	})] });
}
export { ContactPage as component };
