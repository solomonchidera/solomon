import { error } from "@sveltejs/kit";
import { g as getPostBySlug } from "../../../../chunks/blog.js";
const load = ({ params }) => {
  const post = getPostBySlug(params.slug);
  if (!post) {
    error(404, "Post not found");
  }
  return { post };
};
export {
  load
};
