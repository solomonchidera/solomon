<script lang="ts">
    import { slide } from "svelte/transition";
    import { Linked, Link, config } from "$lib";

    let seeMore = false;
</script>

<div class="space-y-12">
    <div class="flex flex-col-reverse gap-6 md:flex-row">
        <div class="flex flex-col gap-2">
            <h1 class="font-bricolage.grotesque">hi, i'm solomon..</h1>
            
            <div>
                <p>
                    i'm a 22/yr developer from nigeria, i’ve been coding and building stuff since 2018, <Link href="https://docs.python.org/3/">python</Link> is my go to language with a secret love for <Link href="https://eloquentjavascript.net/">javascript</Link> :) i'm open to new opportunities!
                </p>

                {#if seeMore}
                    <p transition:slide={{ duration: 100 }}>
                        <br>
                        i code in other languages too, high level and low level, apart from programming i love playing games, mostly survival and football games, listening to music, i'm currently furthering my knowledge on by pursuing computer science degree and i am loving it so far, being with computers brings me joy which boosts me to solve complex problems creatively while having fun(even if i embrace being lazy every now and then). below are among the list of things i’ve built, more to build and some still in development                   </p>
                {/if}

                <button class="mt-2 font-medium text-white text-opacity-50 underline underline-offset-4 hover:text-opacity-75" on:click={() => seeMore = !seeMore}>{seeMore ? "See less" : "Learn more"}</button>
            </div>
        </div>
        
        <div class="p-1 rounded-full ring-1 ring-white ring-opacity-25 max-w-32 max-h-32">
            <img class="w-full h-full rounded-full" src="/<<3.png" alt="Solomon pics" width="400" height="400">
        </div>
    </div>

    <ul class="grid grid-cols-1 gap-4 md:grid-cols-2">

        {#each config.projects as item}
            <li>
                <a href="{item.url}" target="_blank">
                    <div class="h-full p-4 bg-white rounded-[4px] bg-opacity-5 hover:bg-opacity-7 ring-1 ring-white ring-opacity-15 backdrop-blur-sm space-y-1">
                        
                        <h2 class="font-bricolage.grotesque relative">
                            {item.title}
                            <span class="absolute my-2 ml-1">
                                {@html Linked}
                            </span>
                        </h2>

                        <p>{item.description}</p>
                    </div>
                </a>
            </li>
        {/each}

    </ul>
</div>
