import ParaText from "../components/ParaText";
import Heading_h2 from "./Heading_h2";

const GoogleClutch = ({ headingText, paraText1, paraText, LinkHref, LinkData, cards }) => {
  return (
    <div
      className="accredited-section container p-3 py-5 p-xl-5 rounded-4"
      style={{ backgroundColor: "#081925" }}
    >
      <div className="row">
        <div className="col-md-8 mb-5 mb-md-0">
          <Heading_h2
            textA={headingText}
            clrtext=""
            textB=""
            heading="heading_h2 mb-xl-0 fs-2 text-white"
          />
          <ParaText f_custome="text-white" para_text1={paraText1} LinkHref={LinkHref} LinkData={LinkData} para_text={paraText} />
        </div>

        {cards.map((card, index) => (
          <div
            className={`col-10 col-sm-6 col-md-4 mx-auto ${
              index === 0 ? "mb-4" : "mb-4 mb-sm-0"
            }`}
          >
            <div
              className="card text-white px-2 py-3 p-xl-4 rounded-4 h-100 text-center border-0 h-auto"
              style={{
                backgroundImage:
                  "linear-gradient(180deg, #153145 0%, #112737 100%)",
              }}
            >
              <img
                src={card.src}
                alt={card.alt}
                className="mx-auto mb-2 img-fluid px-5 px-md-2 px-xxl-0"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GoogleClutch;
