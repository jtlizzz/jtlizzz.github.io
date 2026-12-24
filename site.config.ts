import siteConfig from "./src/lib/config";

const authorName = "gittau";
const config = siteConfig({
	title: authorName,
	author: {
		name: authorName,
		email: "jtli.dev@qq.com"
		// link: "https://your.website"
	},
	description: "After-school notes on programming and everyday life.",
	copyright: {
		type: "CC BY-NC-ND 4.0",
		year: "2025"
	},
	timezone: "UTC",
	i18n: {
		locales: ["zh-cn", "en"],
		defaultLocale: "zh-cn"
	},
	pagination: {
		note: 15,
		jotting: 24
	},
	heatmap: {
		unit: "month",
		years: 2
	},
	feed: {
		section: "*",
		limit: 20
	},
	latest: "*"
});

export const monolocale = Number(config.i18n.locales.length) === 1;

export default config;
