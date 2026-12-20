import { x as require_jsx_runtime, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { l as getCertificate, n as Route } from "./router-rWamx3MD.mjs";
import { n as SiteFrame, t as PageIntro } from "./shell-BSbbXYAf.mjs";
// node_modules/.nitro/vite/services/ssr/assets/certificate._id-DiDib4d9.js
var import_jsx_runtime = require_jsx_runtime();
function CertificatePage() {
	const found = Route.useLoaderData() ?? getCertificate(Route.useParams().id);
	if (!found) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFrame, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: "Certificate",
		title: "Update Soon",
		lead: "This certificate will be added here."
	}) });
	const { current, previous, next } = found;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(SiteFrame, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageIntro, {
		kicker: "Certificate",
		title: current.name,
		lead: current.detail
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "mx-auto max-w-4xl px-5 pb-20 md:px-8",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mb-6 flex flex-wrap items-center justify-between gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/achievements",
					className: "text-sm font-semibold text-saffron hover:underline",
					children: "← Back"
				}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/certificate/$id",
					params: { id: next.id },
					className: "inline-flex min-h-11 items-center rounded-lg bg-saffron px-4 text-sm font-semibold text-on-saffron hover:bg-saffron-deep",
					children: "Next certificate →"
				}) : null]
			}),
			current.href && current.image ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: current.href,
				alt: current.name,
				className: "w-full rounded-xl border border-line"
			}) : current.href ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("embed", {
				title: current.name,
				src: current.href,
				type: "application/pdf",
				className: "h-[75vh] w-full rounded-xl border border-line bg-white"
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "rounded-xl border border-line bg-white px-6 py-16 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display text-3xl text-saffron",
					children: "Update Soon"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-3 text-muted",
					children: "This certificate will be added here."
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 rounded-xl border border-line bg-white px-6 py-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm font-semibold uppercase tracking-[0.14em] text-saffron",
					children: "Certificate contains knowledge"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-ink",
					children: current.knowledge
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-8 flex flex-wrap items-center justify-between gap-3",
				children: [previous ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/certificate/$id",
					params: { id: previous.id },
					className: "inline-flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-semibold text-ink hover:border-saffron hover:text-saffron",
					children: "← Previous"
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), next ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/certificate/$id",
					params: { id: next.id },
					className: "inline-flex min-h-11 items-center rounded-lg bg-saffron px-4 text-sm font-semibold text-on-saffron hover:bg-saffron-deep",
					children: "Next certificate →"
				}) : null]
			})
		]
	})] });
}
export { CertificatePage as component };
