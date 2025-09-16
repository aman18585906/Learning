import React from "react";
import Heading_h3 from "./heading_h3";
import ParaText from "../components/ParaText";
import Commonbttn from "../../app/components/CommonBtn";

const TechSection = ({
  heading,
  paraText,
  imgSrc,
  imgAlt,
  margin,
  paraText1,
  Link_href,
  Link_data,
  Teach_bg,
}) => (
  // <section className="teachnology_sec mx-2 mx-md-0 py-0">
  <section className="teachnology_sec mx-2 mx-md-0">
    <div className="container">
      <div
        className="row background_color overflow-hidden align-items-center"
        style={{ backgroundImage: "url(/bg_gradient.jpg)" }}
        // style={{ backgroundImage: `url(${Teach_bg})` }}
      >
        <div className=" col-lg-9 p-0 p-md-start">
          <div className="inner_content position-relative z-1">
            <Heading_h3 text={heading} custome_hd={`margin_top ${margin}`} />
            <ParaText
              para_text1={paraText1}
              LinkHref={Link_href}
              LinkData={Link_data}
              f_custome="text-white color_white"
              para_text={paraText}
            />
            
          </div>
        </div>
        <div className="col-sm-3 p-0">
        <div className="mt-lg-4 text-lg-center">
              <Commonbttn
                btn_name="Expert talk"
                path="/contact"
                commonbtn="btn_cls tech_btn position-relative z-1 rounded-pill mt-0 " 
                img_cls="d-none"
                add_cls="d-none"
              />
            </div>
          {/* <div className="img_box">
            <img
              src={imgSrc}
              alt={imgAlt}
              className="img-fluid object-fit-contain cover_img"
            />
          </div> */}
        </div>
      </div>
    </div>
  </section>
);

export default TechSection;
