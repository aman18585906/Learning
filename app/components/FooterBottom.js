"use client";
import React, { Suspense } from "react";
import SocialHandels from "./SocialHandels";
import Link from "next/link";
import styled from "styled-components";

import { usePathname } from "next/navigation";

const FooterBottom = ({ email }) => {
  const path = usePathname();
  const shouldShowEmail = path === "/";

  const LI = styled.li`
    a {
      color: white;
      transition: 0.3s all;
      font-size: 18px;
      &:hover {
        color: #fff;
      }
    }
  `;
  const MenuListing = [
    {
      path: "/about",
      vertical_bar: "|",
      link_name: "About Us ", 
      blank:""
    },
    {
      path: "",
      vertical_bar: "|",
      link_name: " Team", 
      blank:""
    },
    {
      path: "https://careercentral-demo.lbmsolutions.digital/jobs",
      vertical_bar: "|",
      link_name: " Careers ", 
      blank:"_blank"
    },
    {
      path: "",
      vertical_bar: "|",
      link_name: "Terms of Services ", 
      blank:""
    },
    {
      path: "",
      vertical_bar: "",
      link_name: "Privacy Policy", 
      blank:""
    },
  ];

  return (
    <>
      <footer className="bg-black py-3 border-top border-dark">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <div className="align-items-center border-1 border-bottom border-white d-lg-flex justify-content-center">
                <ul className="d-flex flex-wrap flex-lg-nowrap justify-content-center justify-content-lg-start align-items-center  m-0 p-0 pb-3">
                  {MenuListing.map((val, i) => {
                    return (
                      <LI key={i}>
                        <Link href={val.path} target={`${val.blank}`} className="" >
                          {val.link_name}{" "}
                          <span className="px-2 px-xl-4">
                            {val.vertical_bar}
                          </span>
                        </Link>
                      </LI>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>

          <div className="row align-items-center justify-content-between mt-3 mt-lg-4 flex-column-reverse flex-xl-row">
            {email && (
              <div className="col-12 col-xl-3  order-1 order-xl-0">
                <p
                  className="text-white text-center text-xl-start copy_right  mb-2 mb-xl-0  m-0"
                  style={{ color: "#787a80", fontSize: "18px" }}
                >
                  Email:-{" "}
                  <a
                    href={`mailto:${email}`}
                    style={{ color: "var(--yellow-green)" }}
                    className="text-white text-decoration-underline"
                  >
                    {email}
                  </a>
                </p>
              </div>
            )}
            <div className="col-12 col-xl-4  ">
              <p
                className="text-white text-center text-xl-start copy_right m-0"
                // style={{ color: "#787a80", fontSize: "18px" }}
              >
                Copyright © All Rights Reserved. lbmsolution.com
              </p>
            </div>
            <div className="col-xl-3 mb-3  mb-xl-0">
              <SocialHandels addcls="icons d-flex flex-wrap  align-items-center justify-content-center justify-content-xl-end gap-4 m-0 p-0 mt-2 mt-lg-0" />
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

function FooterBttm() {
  const path = usePathname();
  const shouldShowEmail = path === "/" || path === "/contact";

  const shouldHideFooter = path === "/hireus" || path === "/thank-you";

  if (shouldHideFooter) return null;

  return (
    <Suspense>
      <FooterBottom email={shouldShowEmail ? "info@lbmsolution.com" : null} />
    </Suspense>
  );
}

export default FooterBttm;
  