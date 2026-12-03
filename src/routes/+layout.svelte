<script lang="ts">
    import "../app.css";
    import { onMount } from "svelte";
    import { blur, slide } from "svelte/transition";
    import { page } from "$app/stores";
    import { useLanyard } from "sk-lanyard";
    import { config } from "$lib";
    import ChristmasOverlay from "$lib/ChristmasOverlay.svelte";
    import { isChristmasSeason } from "$lib/seasonal";

    let ready = false;
    let christmas = false;
    const lanyard = useLanyard({ method: "ws", id: config.discordUid });

    $: currentPath = $page.url.pathname;

    onMount(() => {
        christmas = isChristmasSeason();
        ready = true;
    });
</script>

{#if ready}
    <div transition:blur class="min-h-screen flex flex-col">
        <ChristmasOverlay />

        <div class="relative z-10 w-full max-w-screen-md mx-auto px-6 pt-6 space-y-12 md:pt-20 {christmas ? 'pb-8 md:pb-10' : 'pb-6 md:pb-20'}">
            <header class="flex items-center justify-between">
                <a
                    href="/"
                    class="font-bricolage.grotesque text-lg text-white text-opacity-75 hover:text-opacity-100"
                >
                    solomon
                </a>

                <nav class="flex items-center gap-6">
                    <a
                        href="/"
                        class="text-white hover:text-opacity-100 {currentPath === '/' ? 'text-opacity-100 underline underline-offset-4' : 'text-opacity-50'}"
                    >
                        home
                    </a>
                    <a
                        href="/blog"
                        class="text-white hover:text-opacity-100 {currentPath.startsWith('/blog') ? 'text-opacity-100 underline underline-offset-4' : 'text-opacity-50'}"
                    >
                        blog
                    </a>
                </nav>
            </header>

            <main>
                <slot />
            </main>

            <footer class="flex flex-col gap-6 md:flex-row md:justify-between md:items-center md:gap-0">
                <div>
                    {#if $lanyard}
                        <div transition:slide={{ duration: 250 }}>
                            <h2 class="text-opacity-25" transition:blur={{ duration: 500 }}>
                                Currently

                                <a href="https://github.com/Phineas/lanyard" target="_blank">
                                    <span class="px-1.5 py-0.5 opacity-75 bg-white rounded-md bg-opacity-7 font-mono relative hover:opacity-100">
                                        <img class="inline-block animate-pulse" src="/{$lanyard.discord_status}.svg" alt="">
                                        {$lanyard.discord_status}
                                    </span>
                                </a>

                                on Discord.
                            </h2>
                        </div>
                    {/if}

                    <h2 class="text-opacity-25">© 2026 — All rights reserved</h2>
                </div>

                <ul class="flex flex-wrap gap-3">
                    {#each config.socials as item}
                        <li>
                            <a href="{item.url}" target="_blank" aria-label="{item.name}">
                                <span class="opacity-25 hover:opacity-75">
                                    {@html item.icon}
                                </span>
                            </a>
                        </li>
                    {/each}
                </ul>
            </footer>
        </div>

        {#if christmas}
            <div class="relative z-10 flex-1 w-full flex items-center justify-center px-4 py-6 md:px-8 md:py-8 overflow-hidden select-none">
                <p class="season-greeting">compliment of the season</p>
            </div>
        {/if}
    </div>
{/if}

<style>
    .season-greeting {
        font-family: "Syne", sans-serif;
        font-weight: 800;
        font-size: clamp(1rem, 4.1vw, 4rem);
        line-height: 1;
        letter-spacing: -0.03em;
        white-space: nowrap;
        text-align: center;
    }
</style>