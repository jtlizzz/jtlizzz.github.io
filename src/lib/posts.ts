import { getCollection } from "astro:content";
import { getRelativeLocaleUrl } from "astro:i18n";
import { monolocale } from "$config";
import Time from "$lib/time";

export async function getPosts(locale: string) {
	const entries = await Promise.all([getCollection("note"), getCollection("jotting")]);
	return entries
		.flat()
		.filter(entry => !entry.data.draft && (monolocale || entry.id.startsWith(`${locale}/`)))
		.map(({ collection, id, data }) => {
			const slug = monolocale ? id : id.slice(locale.length + 1);
			return {
				...data,
				collection,
				url: getRelativeLocaleUrl(locale, `/${collection}/${slug}`),
				date: Time.toDateString(data.timestamp)
			};
		})
		.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

export type Post = Awaited<ReturnType<typeof getPosts>>[number];
