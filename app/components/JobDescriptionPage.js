import React from 'react';

const JobDescriptionPage = ({ currentJob, setCurrentPage }) => {
  return (
    <div className="second_page position-relative">
      <div className="max-w-3xl mx-auto p-6 font-sans">
        <div className="set_bg">
          <img
            src="/carrier/abs_banner.jpg"
            alt=""
            className="img-fluid position-absolute top-0 left-0"
          />
        </div>
        <div className="container">
          <div id="description-page" className="active position-relative">
            <button
              onClick={() => setCurrentPage("jobs")}
              className="common_blueclr bg-transparent border-0"
            >
              ⟵ Back to Jobs
            </button>
            <div className="row align-items-center align-items-lg-end justify-content-between py-6 mt-5">
              <div className="col-lg-8">
                <div className="d-xl-flex align-items-center align-items-lg-end gap-3 gap-lg-4">
                  <div className="figam_logo">
                    <img
                      src="/carrier/figma.png"
                      alt=""
                      className="img-fluid"
                    />
                  </div>
                  <div className="d-flex flex-column gap-3 pb-lg-4 my-4 my-xl-0">
                    <div className="d-flex align-items-center">
                      <h2 className="fw-bold m-0">{currentJob.title}</h2>
                      <div className="job-badges ms-3 onest_rg">
                        {currentJob.isUrgent && (
                          <span className="badge urgent-hiring">
                            Urgent Hiring
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="job-meta profile">
                      <span className="badge full-time">
                        {currentJob.type}
                      </span>
                      <span>
                        <img
                          src="/carrier/location.png"
                          alt="Location icon"
                          className="img-fluid"
                        />{" "}
                        {currentJob.location}
                      </span>
                      <span>
                        <img
                          src="/carrier/currency.png"
                          alt="Currency icon"
                          className="img-fluid"
                        />{" "}
                        {currentJob.salary}
                      </span>
                      <span>
                        <img
                          src="/carrier/time.png"
                          alt="Time icon"
                          className="img-fluid"
                        />{" "}
                        {currentJob.experience}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4 text-lg-end">
                <div className="pb-lg-5 d-flex d-md-row">
                  <button
                    id="apply-for-position"
                    onClick={() => setCurrentPage("form")}
                    className="button"
                  >
                    Apply Now for this Job
                  </button>
                  <button
                    id="apply-for-position"
                    onClick={() => setCurrentPage("form")}
                    className="forward ms-3"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      viewBox="0 0 50 50"
                    >
                      <g
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="4"
                      >
                        <path
                          stroke="#017bec"
                          d="M27.083 16.667c-14.791.583-20.833 12.77-20.833 25c0 0 8.083-11.855 20.833-12.5"
                        />
                        <path
                          stroke="#017bec"
                          d="M27.083 29.167V37.5L42.98 24.52a2.083 2.083 0 0 0 0-3.207L27.083 8.333v8.334"
                        />
                      </g>
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              {currentJob.content.overview && (
                <div className="mb-4 my-5">
                  <h3 className=" mb-3">Job Overview</h3>
                  <p className="lh-lg m-0">{currentJob.content.overview}</p>
                </div>
              )}

              <div className="border border-2 border-b-0 my-4 my-lg-5 border-bottom-0 border-light"></div>

              {currentJob.content.responsibilities && (
                <div className="">
                  <h3 className=" mb-3">Key Responsibilities</h3>
                  <ul className="d-flex flex-column gap-3 list-disc p-0 ps-md-2">
                    {currentJob.content.responsibilities.map((item, index) => (
                      <li key={index} className="d-flex align-items-lg-center">
                        <span className="dot me-1">●</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border border-2 border-b-0 my-4 my-lg-5 border-bottom-0 border-light"></div>

              {currentJob.content.qualifications && (
                <div>
                  <h3 className=" mb-3">Qualifications</h3>
                  <ul className="d-flex flex-column gap-3 list-disc p-0 ps-md-2">
                    {currentJob.content.qualifications.map((item, index) => (
                      <li key={index} className="d-flex align-items-lg-center">
                        <span className="dot me-1">●</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border border-2 border-b-0 my-4 my-lg-5 border-bottom-0 border-light"></div>

              {currentJob.content.offers && (
                <div>
                  <h3 className="mb-3">What We Offer</h3>
                  <ul className="d-flex flex-column gap-3 list-disc p-0 ps-md-2">
                    {currentJob.content.offers.map((item, index) => (
                      <li key={index} className="d-flex align-items-lg-center">
                        <span className="dot me-1">●</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="border border-2 border-b-0 my-4 my-lg-5 border-bottom-0 border-light"></div>

              {currentJob.content.conclusion && (
                <p className="fw-bold text-black fs-5">
                  {currentJob.content.conclusion}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDescriptionPage;
