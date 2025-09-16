import BlogClient from "./BlogClient";
import { createClient } from "contentful";

// ✅ Contentful client
const client = createClient({
  space: process.env.NEXT_PUBLIC_BLOG_SPACE,
  accessToken: process.env.NEXT_PUBLIC_BLOG_ACCESS_TOKEN,
  host: "preview.contentful.com",
});

// ✅ ISR enable
export const revalidate = 60;

export async function generateStaticParams() {
  const entries = await client.getEntries({ content_type: "lbmBlogs" });
  return entries?.items?.map((val) => ({
    slug: val?.fields?.pageUrl?.split(" ").join("-")?.toLowerCase(),
  }));
}

export async function generateMetadata({ params }) {
  const entries = await client.getEntries({
    content_type: "lbmBlogs",
    "fields.pageUrl[in]": params.slug,
  });

  const blog = entries.items[0]?.fields;
  return {
    title: blog?.metatitle || "Teqo Solutions",
    description: blog?.metadescription || "Teqo Solutions",
    openGraph: {
      title: blog?.metatitle || "Teqo Solutions",
      description: blog?.metadescription || "Teqo Solutions",
      images: blog?.image?.fields?.file?.url
        ? [{ url: `https:${blog?.image?.fields?.file?.url}` }]
        : [],
    },
  };
}

export default function BlogPage({ params }) {
  return <BlogClient params={params} />;
}
