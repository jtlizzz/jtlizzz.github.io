<script lang="ts">
import type { Snippet } from "svelte";
import { fade } from "svelte/transition";
import i18nit from "$i18n";

let { locale, back, children }: { locale: string; back: string; children: Snippet } = $props();

const t = $derived(i18nit(locale));
let acknowledged = $state(false);

$effect(() => {
	if (acknowledged) document.dispatchEvent(new Event("markdown-revealed"));
});
</script>

{#if !acknowledged}
	<div transition:fade={{ duration: 150 }} class="flex flex-col items-center justify-end gap-6">
		<h2>{t("sensitive.title")}</h2>
		<div class="flex flex-col items-center justify-end gap-3">
			<p>{t("sensitive.description")}</p>
			<p>{t("sensitive.warning")}</p>
		</div>
		<div class="flex gap-3">
			<button class="font-bold text-background bg-red-500 py-1 px-2 rounded-md" onclick={() => (acknowledged = true)}>
				{t("sensitive.continue")}
			</button>
			<a href={back} class="flex items-center font-bold text-background bg-secondary py-1 px-2 rounded-md">
				{t("sensitive.back")}
			</a>
		</div>
	</div>
{:else}
	<div transition:fade={{ delay: 150, duration: 150 }}>{@render children()}</div>
{/if}
