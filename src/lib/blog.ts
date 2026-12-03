export interface BlogPost {
    slug: string;
    title: string;
    date: string;
    description: string;
    content: string[];
}

export const posts: BlogPost[] = [
    {
        slug: "test-blog",
        title: "test blog",
        date: "dec 3, 2026",
        description: "a minimal test post while getting the blog ready for the 2026 redesign.",
        content: [
            "this is a test post to make sure the blog works as expected—simple, fast, and just as minimal as the rest of the site.",
            "more writing soon once the 2026 redesign kicks off. mostly notes on building things, systems, python, javascript, and whatever else catches my attention."
        ]
    }
];

export function getPostBySlug(slug: string): BlogPost | undefined {
    return posts.find((post) => post.slug === slug);
}
