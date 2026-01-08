import type { PaginateFunction } from 'astro';
import { getCollection, render } from 'astro:content';
import type { CollectionEntry } from 'astro:content';
import type { Post } from '~/types';
import { cleanSlug, trimSlash } from './permalinks';

const generatePermalinkGlossary = async ({ id, slug }: { id: string; slug: string }) => {
    const permalink = `glossary/${slug}`;
    return permalink
        .split('/')
        .map((el) => trimSlash(el))
        .filter((el) => !!el)
        .join('/');
};

const getNormalizedGlossaryPost = async (post: CollectionEntry<'glossary'>): Promise<Post> => {
    const { id, data } = post;
    const { Content, remarkPluginFrontmatter } = await render(post as any);

    const {
        publishDate: rawPublishDate = new Date(),
        updateDate: rawUpdateDate,
        title,
        excerpt,
        image,
        tags: rawTags = [],
        category: rawCategory,
        author,
        draft = false,
        metadata = {},
    } = data as any;

    const slug = cleanSlug(id);
    const publishDate = new Date(rawPublishDate);
    const updateDate = rawUpdateDate ? new Date(rawUpdateDate) : undefined;

    const category = rawCategory
        ? {
            slug: cleanSlug(rawCategory),
            title: rawCategory,
        }
        : undefined;

    const tags = rawTags.map((tag: string) => ({ slug: cleanSlug(tag), title: tag }));

    return {
        id: id,
        slug: slug,
        permalink: await generatePermalinkGlossary({ id, slug }),
        publishDate: publishDate,
        updateDate: updateDate,
        title: title,
        excerpt: excerpt,
        image: image,
        category: category,
        tags: tags,
        author: author,
        draft: draft,
        metadata,
        Content: Content,
        readingTime: remarkPluginFrontmatter?.readingTime,
    } as Post;
};

const loadGlossary = async function (): Promise<Array<Post>> {
    const posts = await getCollection('glossary');
    const normalizedPosts = posts.map(async (post) => await getNormalizedGlossaryPost(post));

    const results = (await Promise.all(normalizedPosts))
        .filter((post) => !post.draft)
        .sort((a, b) => {
            const aDate = (a.updateDate ?? a.publishDate)?.valueOf() ?? 0;
            const bDate = (b.updateDate ?? b.publishDate)?.valueOf() ?? 0;
            return bDate - aDate;
        });

    return results;
};

let _glossaryPosts: Array<Post>;

export const fetchGlossaryPosts = async (): Promise<Array<Post>> => {
    if (!_glossaryPosts) {
        _glossaryPosts = await loadGlossary();
    }

    return _glossaryPosts;
};

export const getStaticPathsGlossaryList = async ({ paginate }: { paginate: PaginateFunction }) => {
    const posts = await fetchGlossaryPosts();
    // default pageSize will be handled by paginate caller
    return paginate(posts, { pageSize: 10 });
};

export const getStaticPathsGlossaryPost = async () => {
    return (await fetchGlossaryPosts()).flatMap((post) => ({
        params: { slug: post.slug },
        props: { post },
    }));
};

export const findGlossaryBySlugs = async (slugs: Array<string>): Promise<Array<Post>> => {
    if (!Array.isArray(slugs)) return [];
    const posts = await fetchGlossaryPosts();

    return slugs.reduce(function (r: Array<Post>, slug: string) {
        posts.some(function (post: Post) {
            return slug === post.slug && r.push(post);
        });
        return r;
    }, []);
};

export default {};
