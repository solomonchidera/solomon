<script lang="ts">
    import { onMount } from "svelte";
    import { isChristmasSeason } from "./seasonal";

    type IconKind = "snowflake" | "tree" | "star" | "gift" | "bell" | "ornament";
    type Direction = "down" | "up";

    interface Particle {
        id: number;
        icon: IconKind;
        direction: Direction;
        x: number;
        size: number;
        duration: number;
        delay: number;
        sway: number;
        rotStart: number;
        rotEnd: number;
        opacity: number;
        color: string;
    }

    const ICONS: { kind: IconKind; colors: string[] }[] = [
        { kind: "snowflake", colors: ["#ffffff", "#e2e8f0"] },
        { kind: "tree", colors: ["#4ade80", "#86efac"] },
        { kind: "star", colors: ["#fbbf24", "#fde68a"] },
        { kind: "gift", colors: ["#f87171", "#fbbf24"] },
        { kind: "bell", colors: ["#fbbf24", "#ffffff"] },
        { kind: "ornament", colors: ["#f87171", "#4ade80", "#fbbf24"] }
    ];

    const PARTICLE_COUNT = 28;

    let active = false;
    let particles: Particle[] = [];

    function randomBetween(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }

    function createParticles(): Particle[] {
        return Array.from({ length: PARTICLE_COUNT }, (_, id) => {
            const picked = ICONS[Math.floor(Math.random() * ICONS.length)];
            const color = picked.colors[Math.floor(Math.random() * picked.colors.length)];
            const direction: Direction = Math.random() < 0.5 ? "down" : "up";
            const duration = randomBetween(12, 24);
            const rotStart = randomBetween(-35, 35);
            const rotDelta = picked.kind === "snowflake" || picked.kind === "star"
                ? randomBetween(90, 220) * (Math.random() < 0.5 ? -1 : 1)
                : randomBetween(-30, 30);

            return {
                id,
                icon: picked.kind,
                direction,
                x: randomBetween(2, 96),
                size: randomBetween(14, 24),
                duration,
                delay: -randomBetween(0, duration),
                sway: randomBetween(-36, 36),
                rotStart,
                rotEnd: rotStart + rotDelta,
                opacity: randomBetween(0.18, 0.36),
                color
            };
        });
    }

    onMount(() => {
        if (!isChristmasSeason()) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        active = true;
        particles = createParticles();
    });
</script>

{#if active}
    <div class="christmas-overlay" aria-hidden="true">
        <div class="christmas-glow" />

        {#each particles as p (p.id)}
            <span
                class="christmas-particle {p.direction === 'down' ? 'fall-down' : 'float-up'}"
                style="
                    left: {p.x}vw;
                    width: {p.size}px;
                    height: {p.size}px;
                    color: {p.color};
                    opacity: {p.opacity};
                    animation-duration: {p.duration}s;
                    animation-delay: {p.delay}s;
                    --sway: {p.sway}px;
                    --rot-start: {p.rotStart}deg;
                    --rot-end: {p.rotEnd}deg;
                "
            >
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={p.color}
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    width="100%"
                    height="100%"
                >
                    {#if p.icon === "snowflake"}
                        <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
                        <path d="M9.5 4.5L12 7l2.5-2.5M9.5 19.5L12 17l2.5 2.5M4.5 9.5L7 12l-2.5 2.5M19.5 9.5L17 12l2.5 2.5" />
                    {:else if p.icon === "tree"}
                        <path d="M12 2L6.5 10h3.5L5 17h14l-5-7h3.5L12 2z" />
                        <path d="M12 17v5M9.5 22h5" />
                    {:else if p.icon === "star"}
                        <path d="M12 2l2.4 6.6L21 9.3l-5 4.4 1.5 6.8L12 17l-5.5 3.5L8 13.7 3 9.3l6.6-.7L12 2z" />
                    {:else if p.icon === "gift"}
                        <rect x="3" y="8" width="18" height="4" rx="1" />
                        <path d="M12 8v13M5 12v8a1 1 0 001 1h12a1 1 0 001-1v-8" />
                        <path d="M12 8c-1.5-3-5-3-5-1s3.5 1 5 1zm0 0c1.5-3 5-3 5-1s-3.5 1-5 1z" />
                    {:else if p.icon === "bell"}
                        <path d="M18 8a6 6 0 00-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 01-3.46 0" />
                    {:else}
                        <circle cx="12" cy="13.5" r="6.5" />
                        <path d="M10 7V5a2 2 0 014 0v2M9 7h6M6.5 13.5h11" />
                    {/if}
                </svg>
            </span>
        {/each}
    </div>
{/if}

<style>
    .christmas-overlay {
        position: fixed;
        inset: 0;
        pointer-events: none;
        overflow: hidden;
        z-index: 0;
        user-select: none;
    }

    .christmas-glow {
        position: absolute;
        inset: 0;
        background:
            radial-gradient(circle at 12% 8%, rgba(248, 113, 113, 0.06), transparent 40%),
            radial-gradient(circle at 88% 12%, rgba(74, 222, 128, 0.05), transparent 40%);
    }

    .christmas-particle {
        position: absolute;
        top: 0;
        transition: none;
        will-change: transform;
        animation-timing-function: linear;
        animation-iteration-count: infinite;
    }

    .christmas-particle :global(svg) {
        transition: none;
    }

    .fall-down {
        animation-name: fall-down;
    }

    .float-up {
        animation-name: float-up;
    }

    @keyframes fall-down {
        0% {
            transform: translate3d(0, -12vh, 0) rotate(var(--rot-start));
        }
        50% {
            transform: translate3d(var(--sway), 50vh, 0) rotate(calc((var(--rot-start) + var(--rot-end)) / 2));
        }
        100% {
            transform: translate3d(0, 112vh, 0) rotate(var(--rot-end));
        }
    }

    @keyframes float-up {
        0% {
            transform: translate3d(0, 112vh, 0) rotate(var(--rot-start));
        }
        50% {
            transform: translate3d(var(--sway), 50vh, 0) rotate(calc((var(--rot-start) + var(--rot-end)) / 2));
        }
        100% {
            transform: translate3d(0, -12vh, 0) rotate(var(--rot-end));
        }
    }
</style>
