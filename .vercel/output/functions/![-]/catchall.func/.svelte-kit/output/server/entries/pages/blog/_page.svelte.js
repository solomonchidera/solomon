import { c as create_ssr_component, f as each, e as escape } from "../../../chunks/ssr.js";
import { p as posts } from "../../../chunks/blog.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `${$$result.head += `<!-- HEAD_svelte-dfofe0_START -->${$$result.title = `<title>blog — solomon</title>`, ""}<!-- HEAD_svelte-dfofe0_END -->`, ""} <div class="space-y-8"><div class="space-y-2" data-svelte-h="svelte-8dm33e"><h1 class="font-bricolage.grotesque">blog</h1> <p>notes, thoughts, and things i&#39;m building.</p></div> ${posts.length > 0 ? `<ul class="space-y-4">${each(posts, (post) => {
    return `<li><a href="${"/blog/" + escape(post.slug, true)}" class="block"><article class="p-4 bg-white rounded-[4px] bg-opacity-5 hover:bg-opacity-7 ring-1 ring-white ring-opacity-15 backdrop-blur-sm space-y-1"><div class="flex items-baseline justify-between gap-4"><h2 class="font-bricolage.grotesque">${escape(post.title)}</h2> <span class="text-xs text-white text-opacity-50 shrink-0">${escape(post.date)}</span></div> <p>${escape(post.description)}</p> </article></a> </li>`;
  })}</ul>` : `<p data-svelte-h="svelte-1qpv67k">no posts yet.</p>`}</div>`;
});
export {
  Page as default
};
