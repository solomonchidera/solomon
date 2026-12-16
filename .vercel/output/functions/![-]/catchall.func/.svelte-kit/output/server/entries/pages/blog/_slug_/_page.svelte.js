import { c as create_ssr_component, e as escape, d as add_attribute, f as each } from "../../../../chunks/ssr.js";
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { data } = $$props;
  if ($$props.data === void 0 && $$bindings.data && data !== void 0)
    $$bindings.data(data);
  return `${$$result.head += `<!-- HEAD_svelte-jjqjo4_START -->${$$result.title = `<title>${escape(data.post.title)} — solomon</title>`, ""}<meta name="description"${add_attribute("content", data.post.description, 0)}><!-- HEAD_svelte-jjqjo4_END -->`, ""} <article class="space-y-8"><div class="space-y-4"><a href="/blog" class="inline-block text-sm text-white text-opacity-50 underline underline-offset-4 hover:text-opacity-75" data-svelte-h="svelte-6ny52u">← back to blog</a> <header class="space-y-1"><h1 class="font-bricolage.grotesque">${escape(data.post.title)}</h1> <p class="text-sm text-opacity-50">${escape(data.post.date)}</p></header></div> <div class="space-y-4">${each(data.post.content, (paragraph) => {
    return `<p>${escape(paragraph)}</p>`;
  })}</div></article>`;
});
export {
  Page as default
};
