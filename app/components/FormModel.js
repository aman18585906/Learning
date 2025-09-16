"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import ContactForm from "./ContactForm";

export default function FormModel() {
  const pathname = usePathname();
  const [modalOpen, setModalOpen] = useState(false);

  const shouldShowModal = pathname !== "/thank-you";

  useEffect(() => {
    // Check if user already submitted the form
    const isFormSubmitted = localStorage.getItem("contactFormSubmitted");

    if (isFormSubmitted || !shouldShowModal) {
      setModalOpen(false);
      return;
    }

    const hasOpened = localStorage.getItem("contactModalOpened");

    if (!hasOpened) {
      const timer = setTimeout(() => {
        setModalOpen(true);
        localStorage.setItem("contactModalOpened", "true");
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [shouldShowModal]);

  // Hook into form submission
  useEffect(() => {
    if (!modalOpen) return;

    const form = document.querySelector(".contact_form form");
    if (!form) return;

    const handleSubmit = () => {
      localStorage.setItem("contactFormSubmitted", "true");
      setModalOpen(false);
    };

    form.addEventListener("submit", handleSubmit);
    return () => form.removeEventListener("submit", handleSubmit);
  }, [modalOpen]);

  // Lock scroll when modal is open
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;

    if (modalOpen) {
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";
    } else {
      html.style.overflow = "";
      body.style.overflow = "";
    }

    return () => {
      html.style.overflow = "";
      body.style.overflow = "";
    };
  }, [modalOpen]);

  if (!modalOpen) return null;

  return (
    <>
      <div className="modal-overlay contact_form align-items-baseline align-content-lg-center px-2 px-md-0">
        <div className="modal-box col-sm-10 col-lg-9 col-xl-8 col-xxl-7 position-relative ">
          <div className="bg-white overflow-hidden rounded-4">
            <div className="row justify-content-between align-items-center">
              {/* Left */}
              <div className="col-6 d-none d-lg-block">
                <div
                  className="inner_img h-100 p-4 d-flex flex-column-reverse"
                  style={{
                    backgroundImage: "url(/contact001.jpg)",
                    backgroundSize: "cover",
                    backgroundPosition: "right",
                    minHeight: "650px",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  {/* Darker Overlay (only bottom 50%) */}
                  <div
                    style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      width: "100%",
                      height: "77%",
                      background:
                        "linear-gradient(to top, rgba(0, 0, 0, 1), rgba(0, 0, 0, 0))",
                      zIndex: 1,
                      pointerEvents: "none",
                    }}
                  ></div>

                  {/* Inner content */}
                  <div style={{ position: "relative", zIndex: 2 }}>
                    <p className="heading_h3 lh-sm text-white">
                      Connect with us to innovate your business with blockchain
                      technology.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right */}
              <div className="col-lg-6">
                <div className="inner_form p-4 py-lg-5 py-xl-4 ps-lg-0 bg-white rounded-3 position-relative">
                  <h1 className="text-capitalize">
                    Our team of experts is here to
                    <br className="d-none d-xl-block" />{" "}
                    <span>assist you!</span>
                  </h1>
                  <div className="mt-3">
                    <ContactForm btn_cls="w-100" />
                  </div>
                  <button
                    onClick={() => setModalOpen(false)}
                    className="btn text-black fw-bold position-absolute top-0 end-0 m-2 rounded-full"
                  >
                    ╳
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Logos */}
          <div className="bg-white mt-4 rounded-4 p-3 ">
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-5 justify-content-between">
              {[
                "google.png",
                "clutch01.png",
                "good_firms01.png",
                "android01.png",
                "google.png",
              ].map((src, i) => (
                <div className="col-2 col-sm-2 col-md-2" key={i}>
                  <img
                    src={`/home_page/${src}`}
                    alt=""
                    className="img-fluid px-lg-4"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx scoped>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.72);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
        }

        .modal-box .inner_form h1 {
          font-size: 28px;
          text-transform: capitalize;
        }

        .heading_h3 {
          color: #fff;
          font-size: 36px;
          text-transform: capitalize;
        }

        @media (min-width: 320px) and (max-width: 575px) {
          .modal-box .inner_form h1 {
            font-size: 26px;
          }
        }
        @media (min-width: 576px) and (max-width: 767px) {
          .modal-box .inner_form h1 {
            font-size: 22px;
          }
        }
        @media (min-width: 768px) and (max-width: 1399px) {
          .modal-box .inner_form h1 {
            font-size: 22px;
          }
          .heading_h3 {
            font-size: 22px !important;
          }
        }
      `}</style>
    </>
  );
}
