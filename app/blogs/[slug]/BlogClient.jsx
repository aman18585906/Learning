"use client";
import { Suspense } from "react";
import BlogsBanner from "../../components/BlogsBanner";
import BlogoComponent from "../../components/BlogComponent";
import BlogsSideBarFrom from "../../components/BlogsSideBarFrom";
import Link from "next/link";
import Image from "next/image";

const BlogClient = ({ params }) => {
  const SocialLinks = [
    {
      icon: "facebook",
      path: "https://www.facebook.com/lbmsolutionspvtltd",
      background: "#3b5998",
    },
    {
      icon: "twitter",
      path: "https://x.com/lbm_solutions",
      background: "#1da1f2",
    },
    {
      icon: "linkedin",
      path: "https://www.linkedin.com/company/lbm-solutions-chandigarh",
      background: "#0077b5",
    },
    {
      icon: "telegram",
      path: "https://t.me/lbmsolutions",
      background: "#2ba2dc",
    },
  ];

  return (
    <>
      <Suspense fallback={"<Loading />"}>
        <BlogsBanner para={params?.slug} />
      </Suspense>

      <div className="container mt-5 blogs_content">
        <div className="row justify-content-center">
          <Suspense fallback={"<Loading />"}>
            <BlogoComponent para={params?.slug} />
          </Suspense>

          <div className="col-xl-4 ps-xxl-5 mt-5 mt-xl-0 ">
            <div className="all_elements">
              <div className="social_links d-flex align-items-center justify-content-between border-top border-bottom py-2">
                <span className="fw-semibold fs-5">Follow Us :</span>
                <ul className="p-0 m-0 d-flex align-items-center list-unstyled">
                  {SocialLinks.map((val, i) => (
                    <li key={i}>
                      <Link href={val.path}>
                        <span
                          className="p-2 rounded-5 d-inline-block ms-2"
                          style={{ background: val.background }}
                        >
                          <Image
                            src={`/social_media/${val.icon}.png`}
                            alt="social"
                            width={20}
                            height={20}
                            priority
                          />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="more_pos mt-4">
                <h4 className="fw-bold">More Posts</h4>
                <BlogsSideBarFrom para={params?.slug} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default BlogClient;
