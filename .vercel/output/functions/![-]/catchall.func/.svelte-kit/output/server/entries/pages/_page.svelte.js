import { c as create_ssr_component, d as add_attribute, v as validate_component, e as escape, f as each } from "../../chunks/ssr.js";
import { c as config } from "../../chunks/index2.js";
const Link = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let { href } = $$props;
  if ($$props.href === void 0 && $$bindings.href && href !== void 0)
    $$bindings.href(href);
  return `<a class="font-medium text-white"${add_attribute("href", href, 0)} target="_blank">${slots.default ? slots.default({}) : ``}</a>`;
});
const Linked = '<svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M3.5 3C3.22386 3 3 3.22386 3 3.5C3 3.77614 3.22386 4 3.5 4V3ZM8.5 3.5H9C9 3.22386 8.77614 3 8.5 3V3.5ZM8 8.5C8 8.77614 8.22386 9 8.5 9C8.77614 9 9 8.77614 9 8.5H8ZM2.64645 8.64645C2.45118 8.84171 2.45118 9.15829 2.64645 9.35355C2.84171 9.54882 3.15829 9.54882 3.35355 9.35355L2.64645 8.64645ZM3.5 4H8.5V3H3.5V4ZM8 3.5V8.5H9V3.5H8ZM8.14645 3.14645L2.64645 8.64645L3.35355 9.35355L8.85355 3.85355L8.14645 3.14645Z" fill="#EEEEEE"/>\n</svg>\n';
const Page = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  return `<div class="space-y-12"><div class="flex flex-col-reverse gap-6 md:flex-row"><div class="flex flex-col gap-2"><h1 class="font-bricolage.grotesque" data-svelte-h="svelte-dq4693">hi, i&#39;m solomon..</h1> <div><p>i&#39;m a 22/yr developer from nigeria, i’ve been coding and building stuff since 2018, ${validate_component(Link, "Link").$$render($$result, { href: "https://docs.python.org/3/" }, {}, {
    default: () => {
      return `python`;
    }
  })} is my go to language with a secret love for ${validate_component(Link, "Link").$$render($$result, { href: "https://eloquentjavascript.net/" }, {}, {
    default: () => {
      return `javascript`;
    }
  })} :) i&#39;m open to new opportunities!</p> ${``} <button class="mt-2 font-medium text-white text-opacity-50 underline underline-offset-4 hover:text-opacity-75">${escape("Learn more")}</button></div></div> <div class="p-1 rounded-full ring-1 ring-white ring-opacity-25 max-w-32 max-h-32" data-svelte-h="svelte-1fmi6tc"><img class="w-full h-full rounded-full" src="/<<3.png" alt="Solomon pics" width="400" height="400"></div></div> <ul class="grid grid-cols-1 gap-4 md:grid-cols-2">${each(config.projects, (item) => {
    return `<li><a${add_attribute("href", item.url, 0)} target="_blank"><div class="h-full p-4 bg-white rounded-[4px] bg-opacity-5 hover:bg-opacity-7 ring-1 ring-white ring-opacity-15 backdrop-blur-sm space-y-1"><h2 class="font-bricolage.grotesque relative">${escape(item.title)} <span class="absolute my-2 ml-1"><!-- HTML_TAG_START -->${Linked}<!-- HTML_TAG_END --> </span></h2> <p>${escape(item.description)}</p> </div></a> </li>`;
  })}</ul></div>`;
});
export {
  Page as default
};
