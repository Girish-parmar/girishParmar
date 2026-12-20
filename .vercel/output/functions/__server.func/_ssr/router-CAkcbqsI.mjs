import { r as __toESM } from "../_runtime.mjs";
import { Kt as require_react, _ as createFileRoute, b as useRouter, d as HeadContent, g as lazyRouteComponent, h as Outlet, m as createRouter, u as Scripts, v as createRootRoute, x as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as TriangleAlert } from "../_libs/lucide-react.mjs";
import { a as union, i as string, n as number, r as object, t as literal } from "../_libs/zod.mjs";
// node_modules/.nitro/vite/services/ssr/assets/router-CAkcbqsI.js
var import_jsx_runtime = require_jsx_runtime();
var import_react = /* @__PURE__ */ __toESM(require_react());
var __defProp = Object.defineProperty;
var __exportAll = (all, flags) => {
	let target = Object.setPrototypeOf({}, null);
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	if (!(flags & 1)) __defProp(target, Symbol.toStringTag, { value: "Module" });
	return flags & 2 ? target : Object.preventExtensions(target);
};
var FALLBACK_MESSAGE = "An unexpected error occurred. Try reloading the page.";
function errorMessage(error) {
	if (error instanceof Error && error.message) return error.message;
	if (typeof error === "string" && error) return error;
	return FALLBACK_MESSAGE;
}
function AppErrorComponent({ error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "flex min-h-screen flex-col items-center justify-center gap-3 px-6 text-center bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-red-500",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, {
					className: "size-10",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
				className: "text-lg font-semibold",
				children: "Something went wrong"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "max-w-md text-sm break-words text-zinc-500 dark:text-zinc-400",
				children: errorMessage(error)
			})
		]
	});
}
/**
* Path-based preview hosts serve the dev server under `/{port_id}/` and strip
* that prefix before forwarding, so SSR sees `/` while the browser URL keeps the
* prefix. TanStack Start resets `basepath` on hydration, so a `rewrite` keeps
* client routing and generated links aligned with the public URL.
*/
var PATH_BASED_PREVIEW_HOSTS = /* @__PURE__ */ new Set([
	"preview.grok.genai.mil",
	"preview.grok.mil",
	"preview.grokgsac.com"
]);
var PORT_ID_PREFIX = /^\/hds-[a-z0-9]+-\d+-[a-z0-9]+(?=\/|$)/i;
function previewPathPrefix(hostname, pathname) {
	if (!PATH_BASED_PREVIEW_HOSTS.has(hostname.toLowerCase())) return void 0;
	return PORT_ID_PREFIX.exec(pathname)?.[0];
}
function prefixRewrite(prefix) {
	return {
		input: ({ url }) => {
			if (url.pathname === prefix) url.pathname = "/";
			else if (url.pathname.startsWith(`${prefix}/`)) url.pathname = url.pathname.slice(prefix.length);
			return url;
		},
		output: ({ url }) => {
			url.pathname = `${prefix}${url.pathname}`;
			return url;
		}
	};
}
function previewPathRewrite() {
	if (typeof window === "undefined") return void 0;
	const prefix = previewPathPrefix(window.location.hostname, window.location.pathname);
	return prefix ? prefixRewrite(prefix) : void 0;
}
/**
* App-wide client provider mounted once near the root (in `src/routes/__root.tsx`):
*
*   <AuthProvider><Outlet /></AuthProvider>
*
* Better Auth's React client (`@/lib/auth/client`) needs NO context provider —
* its `useSession()` works standalone — so this is a passthrough today. It's
* kept as the single, stable mount point for any future client-side providers
* (e.g. a toast or theme provider) without churning the root shell.
*/
function AuthProvider({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children });
}
var CONNECTOR_TOKEN_READY_EVENT = "grok:connector-token-ready";
function isGrokEmbedderOrigin(origin) {
	try {
		const url = new URL(origin);
		if (url.protocol !== "https:" && url.protocol !== "http:") return false;
		const host = url.hostname.toLowerCase();
		if (host === "grok.com" || host.endsWith(".grok.com")) return true;
		if (host === "localhost" || host === "127.0.0.1" || host === "[::1]") return true;
		return false;
	} catch {
		return false;
	}
}
function isSandboxPreviewGuestHost(hostname) {
	const host = hostname.toLowerCase();
	return host === "grok-sandbox.com" || host.endsWith(".grok-sandbox.com");
}
function isRemintPreviewPair(guestHost, parentHost) {
	const guest = guestHost.toLowerCase();
	const parent = parentHost.toLowerCase();
	const i = guest.indexOf(".preview.");
	if (i <= 0) return false;
	const label = guest.slice(0, i);
	const rest = guest.slice(i + 9);
	if (label.includes(".") || !rest.includes(".")) return false;
	return parent === rest || parent === `grok.${rest}`;
}
function resolveParentEmbedderOrigin(parentIsSelf, referrer, ancestorOrigin, guestHostname = "") {
	if (parentIsSelf) return null;
	for (const candidate of [referrer, ancestorOrigin ?? ""].filter(Boolean)) try {
		const url = new URL(candidate.includes("://") ? candidate : `https://${candidate}`);
		if (url.protocol !== "https:" && url.protocol !== "http:") continue;
		if (isGrokEmbedderOrigin(url.origin)) return url.origin;
		if (isSandboxPreviewGuestHost(guestHostname) || isRemintPreviewPair(guestHostname, url.hostname)) return url.origin;
	} catch {}
	return null;
}
/**
* Guest side of the grok-web ↔ sandbox preview postMessage bridge.
*
* Activates only when this page is framed by an allowlisted Grok embedder.
* Top-level runs (download/export, local `npm run dev`, deployed sites) noop.
*/
var PREVIEW_BRIDGE_CHANNEL = "grok-preview-bridge";
var EnvelopeSchema = object({
	channel: literal(PREVIEW_BRIDGE_CHANNEL),
	version: number().int().positive(),
	type: string().min(1)
});
var HelloSchema = EnvelopeSchema.extend({ type: literal("hello") });
var NavigateSchema = EnvelopeSchema.extend({
	type: literal("navigate"),
	path: string().min(1)
});
var HistorySchema = EnvelopeSchema.extend({
	type: literal("history"),
	delta: union([literal(-1), literal(1)])
});
var ConnectorTokenReadySchema = EnvelopeSchema.extend({ type: literal("connector-token-ready") });
function isSafeBridgePath(path) {
	if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\")) return false;
	try {
		return new URL(path, "https://preview.invalid").origin === "https://preview.invalid";
	} catch {
		return false;
	}
}
/**
* Origin of the Grok embedder framing this page, or null when the page runs
* top-level (download/export, local `npm run dev`, deployed sites) or under a
* non-Grok parent. Client-only; null during SSR.
*/
function resolveCurrentEmbedderOrigin() {
	if (typeof window === "undefined") return null;
	const ancestorOrigin = typeof location.ancestorOrigins !== "undefined" && location.ancestorOrigins.length > 0 ? location.ancestorOrigins[0] : null;
	return resolveParentEmbedderOrigin(window.parent === window, document.referrer, ancestorOrigin, window.location.hostname);
}
/**
* Install host↔guest messaging. Returns a dispose function.
* Noops (returns a no-op dispose) when not embedded under a Grok parent.
*/
function installPreviewHostBridge(options = {}) {
	const parentOrigin = resolveCurrentEmbedderOrigin();
	if (parentOrigin === null) return () => {};
	const ROOT_STATE_KEY = "__grokPreviewBridgeRoot";
	const originalPushState = window.history.pushState.bind(window.history);
	const originalReplaceState = window.history.replaceState.bind(window.history);
	const isAtHistoryRoot = () => {
		const state = window.history.state;
		return Boolean(state && typeof state === "object" && state[ROOT_STATE_KEY] === true);
	};
	try {
		const current = window.history.state;
		if (!(current !== null && typeof current === "object" && Object.prototype.hasOwnProperty.call(current, ROOT_STATE_KEY))) {
			const isRoot = window.history.length <= 1;
			originalReplaceState(current && typeof current === "object" ? {
				...current,
				[ROOT_STATE_KEY]: isRoot
			} : { [ROOT_STATE_KEY]: isRoot }, "", window.location.href);
		}
	} catch {}
	const post = (message) => {
		window.parent.postMessage(message, parentOrigin);
	};
	const reportLocation = () => {
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "location",
			path: window.location.pathname || "/",
			search: window.location.search,
			hash: window.location.hash
		});
	};
	const reportRoutes = () => {
		const paths = options.getRoutePaths?.() ?? [];
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "routes",
			paths
		});
	};
	const defaultNavigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		try {
			const url = new URL(path, window.location.origin);
			if (url.origin !== window.location.origin) return;
			const next = `${url.pathname}${url.search}${url.hash}`;
			window.history.pushState(window.history.state, "", next);
			window.dispatchEvent(new PopStateEvent("popstate", { state: window.history.state }));
		} catch {}
	};
	const navigate = (path) => {
		if (!isSafeBridgePath(path)) return;
		if (options.navigate) {
			options.navigate(path);
			return;
		}
		defaultNavigate(path);
	};
	const announce = () => {
		reportLocation();
		reportRoutes();
		post({
			channel: PREVIEW_BRIDGE_CHANNEL,
			version: 1,
			type: "ready"
		});
	};
	const onHello = (data) => {
		if (!HelloSchema.safeParse(data).success) return;
		announce();
	};
	const onNavigate = (data) => {
		const parsed = NavigateSchema.safeParse(data);
		if (!parsed.success) return;
		navigate(parsed.data.path);
		queueMicrotask(reportLocation);
	};
	const onHistory = (data) => {
		const parsed = HistorySchema.safeParse(data);
		if (!parsed.success) return;
		if (parsed.data.delta === -1 && isAtHistoryRoot()) return;
		window.history.go(parsed.data.delta);
	};
	const onConnectorTokenReady = (data) => {
		if (!ConnectorTokenReadySchema.safeParse(data).success) return;
		window.dispatchEvent(new Event(CONNECTOR_TOKEN_READY_EVENT));
	};
	const hostMessageHandlers = /* @__PURE__ */ new Map([
		["hello", onHello],
		["navigate", onNavigate],
		["history", onHistory],
		["connector-token-ready", onConnectorTokenReady]
	]);
	const onMessage = (event) => {
		if (event.source !== window.parent) return;
		if (event.origin !== parentOrigin) return;
		const envelope = EnvelopeSchema.safeParse(event.data);
		if (!envelope.success || envelope.data.version !== 1) return;
		hostMessageHandlers.get(envelope.data.type)?.(event.data);
	};
	const onPopState = () => {
		reportLocation();
	};
	const onHashChange = () => {
		reportLocation();
	};
	window.history.pushState = (data, unused, url) => {
		const next = data && typeof data === "object" ? {
			...data,
			[ROOT_STATE_KEY]: false
		} : data;
		originalPushState(next, unused, url);
		reportLocation();
	};
	window.history.replaceState = (data, unused, url) => {
		const next = isAtHistoryRoot() ? {
			...data && typeof data === "object" ? data : {},
			[ROOT_STATE_KEY]: true
		} : data;
		originalReplaceState(next, unused, url);
		reportLocation();
	};
	window.addEventListener("message", onMessage);
	window.addEventListener("popstate", onPopState);
	window.addEventListener("hashchange", onHashChange);
	announce();
	return () => {
		window.removeEventListener("message", onMessage);
		window.removeEventListener("popstate", onPopState);
		window.removeEventListener("hashchange", onHashChange);
		window.history.pushState = originalPushState;
		window.history.replaceState = originalReplaceState;
	};
}
/** Collect static path patterns from a TanStack route tree (best-effort). */
function collectRoutePathsFromTree(routeTree) {
	const paths = /* @__PURE__ */ new Set();
	const walk = (node) => {
		if (!node || typeof node !== "object") return;
		const record = node;
		const full = typeof record.fullPath === "string" ? record.fullPath : typeof record.path === "string" ? record.path : null;
		if (full !== null && full !== "") paths.add(full.startsWith("/") ? full : `/${full}`);
		else if (full === "") paths.add("/");
		const children = record.children;
		if (Array.isArray(children)) for (const child of children) walk(child);
		else if (children && typeof children === "object") for (const child of Object.values(children)) walk(child);
	};
	walk(routeTree);
	return [...paths];
}
/**
* Mount once in `__root.tsx` so the Grok preview chrome can drive navigation
* (and later receive registered routes). Noops when the app is not embedded.
*/
function PreviewHostBridge() {
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		return installPreviewHostBridge({
			navigate: (path) => {
				router.history.push(path);
			},
			getRoutePaths: () => collectRoutePathsFromTree(router.routeTree)
		});
	}, [router]);
	return null;
}
var site = {
	name: "Girish Parmar",
	legalName: "Girishkumar Ratilal Parmar",
	kicker: "Excel · AI · Power BI",
	title: "Girish Parmar | Excel, AI and Power BI",
	description: "Girish Parmar teaches Microsoft Excel with AI, how to get a useful answer from AI, and Power BI. For students and working professionals who want a stronger skill or a second income.",
	email: "contact@awakeninsight.in",
	location: "Navagam, Kamrej, Surat 394185",
	proof: "18 years of experience in a public sector company",
	principle: "Build one system that solves the next problem in less time, and leaves less work for the future.",
	businesses: [
		"Awaken Insight",
		"OLMA.in",
		"Dhyanarth Ventures"
	]
};
var whatsapp = {
	href: "https://wa.me/917619076151",
	number: "7619076151",
	label: "WhatsApp Girish",
	sticky: "WhatsApp",
	note: "Business WhatsApp only. Tell me the skill you want to improve, or the income goal."
};
var phones = [{
	label: "Office",
	number: "9601289915"
}, {
	label: "Secondary",
	number: "9106779339"
}];
var education = [
	{
		degree: "Bachelor of Science (Mathematics)",
		detail: "Saurashtra University, Rajkot · 2005"
	},
	{
		degree: "Post Graduate Diploma in Computer Applications",
		detail: "Saurashtra University, Rajkot · 2006"
	},
	{
		degree: "Bachelor of Education",
		detail: "Saurashtra University, Rajkot · 2007"
	}
];
var certificates = [
	{
		name: "NCC B Certificate",
		detail: "B Grade · 2003"
	},
	{
		name: "Microsoft Office",
		detail: "2006"
	},
	{
		name: "Option Certificate 2.0",
		detail: "Quantsapp · 2023"
	},
	{
		name: "Executive Program in Algorithmic Trading",
		detail: "QuantInsti"
	},
	{
		name: "Algorithmic Trading",
		detail: "Future University · Aseem Singhal"
	},
	{
		name: "Market certificates",
		detail: "StockEdge and QuantInsti"
	},
	{
		name: "B10x",
		detail: "Artificial intelligence"
	},
	{
		name: "Microsoft Certified Aspire Coach",
		detail: "Microsoft"
	},
	{
		name: "IRA Skill",
		detail: "Silver Club · Quantum Club"
	}
];
var experience = [
	{
		role: "Superintendent of Accounts",
		detail: "Public sector company · 18 years"
	},
	{
		role: "Trainer",
		detail: "Helps colleagues get a useful result from AI"
	},
	{
		role: "Computer teacher",
		detail: "Secondary school, Mavdi Plot · part time · 2007–08"
	},
	{
		role: "Computer class assistant",
		detail: "MS Office, Rajkot · part time"
	}
];
var products = [
	{
		title: "Microsoft Excel with AI",
		audience: "Students and working professionals",
		description: "Use Excel and AI together to improve the skill, or to build a second source of income."
	},
	{
		title: "Communicate with AI",
		audience: "Students and working professionals",
		description: "Ask so the model returns the output you wanted, not a generic answer."
	},
	{
		title: "Power BI",
		audience: "Students and working professionals",
		description: "Build reports people can read, and use the skill as a second income."
	}
];
var comingNext = ["Neuro-linguistic programming", "Stock trading, options, and algorithmic trading"];
var practice = [
	{
		title: "Trading and research",
		body: "Quantitative research, analysis, and algorithmic trading. Study through StockEdge, Future University, Quantsapp, and QuantInsti."
	},
	{
		title: "Data",
		body: "Data science with Krish Naik Academy. Data analytics with TheIScale."
	},
	{
		title: "Mind and language",
		body: "Neuro-linguistic programming with Yogendra Singh (YSR), cognitive bias, emotional intelligence, and personality."
	},
	{
		title: "Selling and health practice",
		body: "Freelance coaching through IRA Skill. Selling practice, including Amazon selling. A personal standard of a fit body and a clear mind."
	}
];
var highlights = [
	"Working as Superintendent of Accounts in a public sector company.",
	"Bachelor in Mathematics, computer applications, and education from Saurashtra University, Rajkot.",
	"Trains people to get a useful result from AI in my company.",
	"Ongoing programs in Excel with AI, AI communication, and Power BI."
];
var philosophy = [
	"Help the person who is stuck, with a problem-solving skill.",
	"Keep learning across trading, data, language, AI, and automation.",
	"Create one system that reduces the effort next time."
];
var promos = [
	{
		title: "girishparmar.in",
		description: "Personal site.",
		href: "https://girishparmar.in"
	},
	{
		title: "Awaken Insight",
		description: "Business site.",
		href: "https://awakeninsight.in"
	},
	{
		title: "OLMA.in",
		description: "Courses.",
		href: "https://olma.in"
	}
];
var styles_default = "/assets/styles-ChanrDOt.css";
var personSchema = {
	"@context": "https://schema.org",
	"@graph": [{
		"@type": "WebSite",
		name: site.name,
		url: "https://girishparmar.in",
		description: site.description
	}, {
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
			addressCountry: "IN"
		},
		knowsAbout: [
			"Microsoft Excel",
			"Artificial intelligence",
			"Power BI",
			"Algorithmic trading"
		]
	}]
};
var Route$5 = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: site.title },
			{
				name: "description",
				content: site.description
			},
			{
				name: "theme-color",
				content: "#F6F1E7"
			}
		],
		links: [
			{
				rel: "icon",
				type: "image/svg+xml",
				href: "/favicon.svg"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "manifest",
				href: "/__grok/manifest.webmanifest"
			},
			{
				rel: "apple-touch-icon",
				href: "/__grok/icon-180.png"
			}
		],
		scripts: [{
			type: "application/ld+json",
			children: JSON.stringify(personSchema)
		}]
	}),
	component: () => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		suppressHydrationWarning: true,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PreviewHostBridge, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AuthProvider, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}) }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})
		] })]
	})
});
var $$splitComponentImporter$4 = () => import("./routes-CnhpJkgv.mjs");
var Route$4 = createFileRoute("/")({
	head: () => ({ meta: [{ title: site.name }, {
		name: "description",
		content: "Girish Parmar. Teacher and trainer. Superintendent of Accounts in a public sector company, with 18 years of experience."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./about-B_3HJnop.mjs");
var Route$3 = createFileRoute("/about")({
	head: () => ({ meta: [{ title: `About | ${site.name}` }, {
		name: "description",
		content: "Girish Parmar. Superintendent of Accounts in a public sector company. Teacher and trainer in Excel, AI, and Power BI."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./contact-C4Alxoov.mjs");
var Route$2 = createFileRoute("/contact")({
	head: () => ({ meta: [{ title: `Contact | ${site.name}` }, {
		name: "description",
		content: `Business WhatsApp ${whatsapp.number}. ${site.email}.`
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./courses-CPxSH2RV.mjs");
var Route$1 = createFileRoute("/courses")({
	head: () => ({ meta: [{ title: `Programs | ${site.name}` }, {
		name: "description",
		content: site.description
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./expertise-Bxmhz4iF.mjs");
var Route = createFileRoute("/expertise")({
	head: () => ({ meta: [{ title: `Practice | ${site.name}` }, {
		name: "description",
		content: "Trading research, data, language, automation, and the certificates behind the coaching."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$4.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$5
	}),
	AboutRoute: Route$3.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$5
	}),
	ContactRoute: Route$2.update({
		id: "/contact",
		path: "/contact",
		getParentRoute: () => Route$5
	}),
	CoursesRoute: Route$1.update({
		id: "/courses",
		path: "/courses",
		getParentRoute: () => Route$5
	}),
	ExpertiseRoute: Route.update({
		id: "/expertise",
		path: "/expertise",
		getParentRoute: () => Route$5
	})
};
var routeTree = Route$5._addFileChildren(rootRouteChildren)._addFileTypes();
var router_exports = /* @__PURE__ */ __exportAll({ getRouter: () => getRouter });
function getRouter() {
	return createRouter({
		routeTree,
		rewrite: previewPathRewrite(),
		defaultErrorComponent: AppErrorComponent
	});
}
export { experience as a, phones as c, promos as d, site as f, education as i, practice as l, certificates as n, highlights as o, whatsapp as p, comingNext as r, philosophy as s, router_exports as t, products as u };
