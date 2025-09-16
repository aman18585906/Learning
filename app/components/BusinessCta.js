import React from "react";
import Heading_h2 from "../components/Heading_h2";
import ParaText from "../components/ParaText";
import Commonbttn from "../../app/components/CommonBtn";

/**
 * Dynamic Journey Section Component
 * @param {{
 *   heading: { textA: string; clrtext: string; textB: string; className: string },
 *   paragraph: string,
 *   lists: string[][],
 *   button: { name: string; path: string; btnClass: string; imgClass: string; addClass: string },
 *   image: { src: string; alt?: string }
 * }} props.data
 */
const BusinessCta = ({ data }) => {
  const { heading, paragraph, lists, button, image } = data;

  return (
    <section className="bg-black">
      <div className="container">
        <div className="row mb-4 mb-lg-5">
          <div className="col-xxl-12 mx-auto">
            <div className="inner_text">
              <Heading_h2
                textA={heading.textA}
                clrtext={heading.clrtext}
                textB={heading.textB}
                heading={heading.className}
              />
            </div>
          </div>
        </div>

        <div className="row box_shadow rounded-4 overflow-hidden p-1 bg-white">
          <div className="col-12 col-lg-8 p-4">
            <h3
              className="text-black"
              style={{ fontFamily: "LatoBold" }}
              dangerouslySetInnerHTML={{ __html: data.subheading }}
            ></h3>

            <ParaText f_custome="" para_text={paragraph} />

            <div className="d-md-flex">
              {lists.map((listItems, idx) => (
                <ul key={idx} className={idx === 0 ? "ps-0 me-4" : ""}>
                  {listItems.map((item, i) => (
                    <li key={i} className="mb-1 d-flex align-items-start">
                      <span className="common_blueclr me-1">●</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ))}
            </div>

            <Commonbttn
              btn_name={button.name}
              path={button.path}
              commonbtn={button.btnClass}
              img_cls={button.imgClass}
              add_cls={button.addClass}
            />
          </div>

          <div className="col-4 p-md-0 d-none d-lg-block">
            <div
              className="position-relative overflow-hidden rounded-4"
              style={{
                backgroundImage: `url('${image.src}')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                width: "100%",
                height: "100%",
              }}
            >
              {image.alt && (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="img-fluid position-absolute"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BusinessCta;
