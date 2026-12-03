<script lang="ts">
    import "../app.css";
    import { onMount } from "svelte";
    import { blur, slide } from "svelte/transition";
    import { page } from "$app/stores";
    import { useLanyard } from "sk-lanyard";
    import { config } from "$lib";

    let ready = false;
    const lanyard = useLanyard({ method: "ws", id: config.discordUid });

    $: currentPath = $page.url.pathname;

    onMount(() => {
        ready = true;
    });
</script>

{#if ready}
    <div transition:blur>
        <div class="max-w-screen-md mx-auto px-6 py-6 space-y-12 md:py-20">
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
    </div>
{/if}