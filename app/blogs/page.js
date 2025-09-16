import MainBlogsBanner from "../components/MainBlogsBanner";
import BlogsClient from "./BlogsClient";

// ✅ Revalidation only allowed in server components
export const revalidate = 60;

export default function BlogsPage() {
  const blogBannerData = [
    {
      title: "Blogs",
      backgroundImage: "url('/blos_page/banner.png')",
    },
  ];

  return (
    <>
      <MainBlogsBanner bannerData={blogBannerData} />
      <BlogsClient />
    </>
  );
}
