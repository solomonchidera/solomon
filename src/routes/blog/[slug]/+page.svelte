<script lang="ts">
    import type { PageData } from "./$types";

    export let data: PageData;
</script>

<svelte:head>
    <title>{data.post.title} — solomon</title>
    <meta name="description" content={data.post.description} />
</svelte:head>

<article class="space-y-8">
    <div class="space-y-4">
        <a
            href="/blog"
            class="inline-block text-sm text-white text-opacity-50 underline underline-offset-4 hover:text-opacity-75"
        >
            ← back to blog
        </a>

        <header class="space-y-1">
            <h1 class="font-bricolage.grotesque">{data.post.title}</h1>
            <p class="text-sm text-opacity-50">{data.post.date}</p>
        </header>
    </div>

    <div class="space-y-4">
        {#each data.post.content as paragraph}
            <p>{paragraph}</p>
        {/each}
    </div>
</article>
