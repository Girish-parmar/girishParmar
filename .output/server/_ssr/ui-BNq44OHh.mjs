import { a as ArrowUpRight } from "../_libs/lucide-react.mjs";
import { x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
// node_modules/.nitro/vite/services/ssr/assets/ui-BNq44OHh.js
var import_jsx_runtime = require_jsx_runtime();
function ExternalLink({ href, children, variant = "primary" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
		href,
		target: "_blank",
		rel: "noreferrer",
		className: `inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-semibold transition-colors ${variant === "primary" ? "bg-saffron text-on-saffron hover:bg-saffron-deep" : "border border-line bg-transparent text-ink hover:border-saffron hover:text-saffron"}`,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, {
			className: "size-4",
			"aria-hidden": true
		})]
	});
}
function Card({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("article", {
		className: "flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-[0_8px_30px_rgba(26,22,18,0.04)] md:p-8",
		children
	});
}
function Section({ id, title, lead, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id,
		className: "mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20",
		children: [title ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto mb-10 max-w-2xl text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl text-ink md:text-5xl",
				children: title
			}), lead ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-lg text-muted",
				children: lead
			}) : null]
		}) : null, children]
	});
}
export { ExternalLink as n, Section as r, Card as t };
