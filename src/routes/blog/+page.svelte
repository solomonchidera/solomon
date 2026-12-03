<script lang="ts">
    import { posts } from "$lib/blog";
</script>

<svelte:head>
    <title>blog — solomon</title>
</svelte:head>

<div class="space-y-8">
    <div class="space-y-2">
        <h1 class="font-bricolage.grotesque">blog</h1>
        <p>notes, thoughts, and things i'm building.</p>
    </div>

    {#if posts.length > 0}
        <ul class="space-y-4">
            {#each posts as post}
                <li>
                    <a href="/blog/{post.slug}" class="block">
                        <article class="p-4 bg-white rounded-[4px] bg-opacity-5 hover:bg-opacity-7 ring-1 ring-white ring-opacity-15 backdrop-blur-sm space-y-1">
                            <div class="flex items-baseline justify-between gap-4">
                                <h2 class="font-bricolage.grotesque">{post.title}</h2>
                                <span class="text-xs text-white text-opacity-50 shrink-0">{post.date}</span>
                            </div>
                            <p>{post.description}</p>
                        </article>
                    </a>
                </li>
            {/each}
        </ul>
    {:else}
        <p>no posts yet.</p>
    {/if}
</div>
