"use client";
import React from "react";
import Image from "next/image";
import Heading_h2 from "../../app/components/Heading_h2";
import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import Card from "../components/Card";
import ParaText from "../components/ParaText";
import Heading from "../../app/components/Heading";
import BannerText from "../components/BannerText";
import CustomSlider from "../components/CustomSlider";
import GitexForm from "../components/GitexForm";
import Link from "next/link";
const awards = [
  { img: "gitext/1.webp" },
  { img: "gitext/2.webp" },
  { img: "gitext/3.webp" },
  { img: "gitext/4.webp" },
 
];
const BasicFeatures = [
  {
    title: "STRATEGY BASE",
    classOne:"one",
    days: "DAYS 1–3",
    points: [
      "Validated concept roadmap",
      "Defined feature priorities",
      "Trusted wireframe flows",
    ],
  },
  {
    title: "DEVELOPMENT SPRINT",
    classOne:"one",
    days: "DAYS 4–8",
    points: [
      "Interactive product build",
      "Tested user scenarios",
      "Clickable demo version",
    ],
  },
  {
    title: "REFINEMENT",
    classOne:"one",
    days: "DAYS 9–12",
    points: [
      "Polished visual design",
      "Reliable functional testing",
      "Optimized user journey",
    ],
  },
  {
    title: "LAUNCH READY",
    days: "DAYS 13–14",
    points: [
      "Integrated presentation flow",
      "Perfected demo sequence",
      "Showcase-ready solution",
    ],
  },
];
const BasicFeaturesOne = [
    {
      title: "Trusted Foundation",
      classOne: "one",
      days: "WEEK 1",
      points: [
        "Verified market insights",
        "Strong architecture planning",
        "Reliable design system",
      ],
    },
    {
      title: "Development Phase",
      classOne: "one",
      days: "WEEK 2",
      points: [
        "Stable backend build",
        "Optimized database structure",
        "Essential features implemented",
      ],
    },
    {
      title: "Advanced Layer",
      classOne: "one",
      days: "WEEK 3",
      points: [
        "Smooth system integrations",
        "Protected access control",
        "Transparent data reporting",
      ],
    },
    {
      title: "BITEX Launch-Ready",

      days: "WEEK 4",
      points: [
        "Comprehensive quality assurance",
        "Seamless product deployment",
        "Ready growth expansion",
      ],
    },
  ];
const categories = [
  {
    title: "AI & Automation",
    
    img1: "gitext/AI_Automation.webp",
    img2: "/gitext/AI_Automatio_icon.svg",
  },
  {
    title: "Blockchain / Web3",
    
    img1: "gitext/Blockchain_Web3.webp",
    img2: "/gitext/Blockchain_Web3_icon.svg",
  },
  {
    title: "Transportation",
    
    img1: "gitext/Transportation_image.webp",
    img2: "/gitext/Transportation_image_icon.svg",
  },
  {
    title: "Home Services",
    img1: "gitext/Home-Services_img.webp",
    img2: "/gitext/Home-Services_icon.svg",
  },
  {
    title: "Enterprise",
    img1: "gitext/Enterprise_img.webp",
    img2: "/gitext/Enterprise_icon.svg",
  },
  {
    title: "Healthcare",
    img1: "gitext/Healthcare_image.webp",
    img2: "/gitext/Healthcare_icon.svg",
  },
  {
    title: "Finance",
    img1: "gitext/Finance_img.webp",
    img2: "/gitext/Finance_icon.svg",
  },
  {
    title: "Food & Beverage",
    img1: "gitext/Food-Beverage_img.webp",
    img2: "/gitext/Food-Beverage_icon.svg",
  },
  {
    title: "E-Commerce",
    img1: "gitext/E-Commerce_img.webp",
    img2: "/gitext/E-Commerce_icon.svg",
  },
  {
    title: "Logistics & Delivery",
    img1: "gitext/Logistics_Delivery_img.webp",
    img2: "/gitext/Logistics_Delivery_icon.svg",
  },
  {
    title: "On-Demand",
    img1: "gitext/On-Demand_img.webp",
    img2: "/gitext/On-Demand_icon.svg",
  },
  {
    title: "Real Estate",
    img1: "gitext/Real-Estate_img.webp",
    img2: "/gitext/Real-Estate_icon.svg",
  },
  {
    title: "Fitness",
    img1: "gitext/Fitness_img.webp",
    img2: "/gitext/Fitness_icon.svg",
  },
  {
    title: "Entertainment",
    img1: "gitext/Entertainment_img.webp",
    img2: "/gitext/Entertainment_icon.svg",
  },
  {
    title: "Beauty & Wellness",
    img1: "gitext/Beauty_Wellness_img.webp",
    img2: "/gitext/Beauty_Wellness_icon.svg",
  },
];

const Page = () => {
  return (
    <div className="gitex_main">
      {/* Banner Section */}
      <section className="section section--banner pb-4">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-12 col-md-6 ">
              <div className="banner-content">
               
                <Heading_h2
                  textA="Step Into GITEX"
                  clrtext="2025 With "
                  textB="Investor-Ready Prototype"
                  heading="heading_h2 mb-4 mb-lg-5 mb-xl-5 text-start text-white"
                />
             
                <BannerText
                  text=" Stand out from 98% of startups. Replace boring slides with real technology at GITEX 2025 to turn investor meetings into funding opportunities and partnerships."
                />
              </div>
            </div>

            {/* Right Form */}
            <div className="col-12 col-md-6 col-xxl-5 offset-xxl-1">
              <div className="banner-form shadow-md">
                <h4 className="text-black fw-bold mb-3">
                Let’s Build Your GITEX Success Plan
                </h4>
               <GitexForm/>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="section section--trust">
        <div className="container">
          <div className="section__head">
            <Heading_h2
              textA="Backed By"
              clrtext="Enterprises Making Impact At "
              textB="World’s Largest Tech Stage"
              heading="heading_h2 mb-4 mb-lg-5 mb-xl-4 text-start text-black"
            />
          </div>

          <div className="partners-wrapper py-3 py-md-5">
            <div className="partners-list">
              <div className="marquee-container">
                <div className="marquee1">
                  {[...awards, ...awards].map((item, index) => (
                    <div className="partners-list__item" key={index}>
                      <img
                        className="img-fluid"
                        src={item.img}
                        alt="Trusted Brand"
                        
                        priority={index < 4}
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="section  gitex-section">
        <div className="container">
          <div className="mb-5">
            <Heading_h2
              textA="Why Most Startups "
              clrtext="Miss Investor Attention"
              textB=" "
              heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 text-center text-white"
            />

            <ParaText
              f_custome="text-white text-center"
              para_text="Not every path leads to funding. Discover why most founders miss out, and how prepared innovators secure funding and partnerships faster."
            />
          </div>

          <div className="row g-0 mb-4 mb-md-5 pb-md-4">
            {/* Left: The Harsh GITEX Truth */}
            <div className="col-lg-6 bg-dark text-white p-4 rounded-start gitex-left">
              <h3 className="fw-bold mb-4 text-center">
              Truth Behind GITEX Struggles
              </h3>

              <div className="row text-center mb-4">
                {[
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/white_check_icon.svg?var=919994894",
                    text: "1,800+ startups participated",
                  },
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/white_check_icon.svg?var=1343294784",
                    text: "Less than 4% funded",
                  },
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/white_check_icon.svg?var=523685115",
                    text: "70% ignored by investors",
                  },
                ].map((item, index) => (
                  <div className="col-12 col-md-4 mb-4 mb-0" key={index}>
                    <div className="gitex-box">
                      <div className="gitex-icon">
                        <Image
                          src={item.img}
                          alt="icon"
                          width={50}
                          height={50}
                          className="img-fluid"
                        />
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <ul className="list-unstyled gitex-facts">
                {[
                  "Investors lose focus without real demos",
                  'Ideas alone rarely secure serious funding',
                  "Competing startups showcase stronger proof",
                  "Slide decks fail to build trust",
                ].map((fact, index) => (
                  <li key={index}>
                    <div className="gitex-list_icon d-none d-md-block">
                      <Image
                        src={`https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/list_icon.svg?var=${
                          1938502970 + index
                        }`}
                        alt="icon"
                        width={20}
                        height={20}
                        className="img-fluid "
                      />
                    </div>
                    {fact}
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: The Code-Brew Advantage */}
            <div className="col-lg-6 bg-white p-4 rounded-end gitex-right">
              <h3 className="fw-bold mb-4 text-center">
              Why LBM Solutions Wins
              </h3>

              <div className="row text-center mb-4">
                {[
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/black_check_icon.svg?var=445306631",
                    text: "Prototype within 14 days",
                  },
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/black_check_icon.svg?var=1004339822",
                    text: "MVP ready in 30 days",
                  },
                  {
                    img:
                      "https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/black_check_icon.svg?var=1673471315",
                    text: "65% convert pitches into deals",
                  },
                ].map((item, index) => (
                  <div className="col-12 col-md-4 mb-4" key={index}>
                    <div className="gitex-box-light">
                      <div className="gitex-icon text-success">
                        <Image
                          src={item.img}
                          alt="icon"
                          width={50}
                          height={50}
                          className="img-fluid "
                        />
                      </div>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>

              <ul className="list-unstyled gitex-adv">
                {[
                  "Live demos that capture investor attention",
                  "Prototypes prove value within weeks",
                  "Technology built for funding conversations",
                  "Solutions that convert meetings into deals",
                ].map((adv, index) => (
                  <li key={index}>
                    <div className="green-list_icon d-none d-md-block">
                      <Image
                        src={`https://www.code-brew.com/wp-content/themes/Avada-Child-Theme/media/2025/08/primary_green_check_icon.svg?var=${
                          2026429885 + index
                        }`}
                        alt="icon"
                        width={20}
                        height={20}
                        className="img-fluid "
                      />
                    </div>
                    {adv}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="button_Truth text-center mt-4">
            
            <button class="border-0 btn_cls" type="button">
            Stand Out From 1,800+
            <span className="ps-2">
            <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="arrow-icon"
    >
      <path
        fill="white"
        d="m15.038 6.343l-1.411 1.418l3.27 3.255l-13.605.013l.002 2l13.568-.013l-3.215 3.23l1.417 1.41l5.644-5.67z"
      ></path>
    </svg>
            </span>
 
              </button>
          </div>
        </div>
      </section>
      <section className="wallet_features choose_your_sec">
        <div className="container">
          <div className="row  ">
            <div className="col-12 ">
              <Heading_h2
                textA="Win Attention "
                clrtext="With Products, "
                textB="Not Presentations"
                heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 text-center text-black"
              />

              <ParaText
                f_custome="text-black text-center"
                para_text="Secure meetings by demonstrating live, working development solutions built to scale and succeed"
              />
            </div>
            <div className="col-12 mt-4 mb-md-5">
            <Tab.Container id="left-tabs-example" defaultActiveKey="first">
          <Row className="justify-content-center">
            <Col sm={12} className="text-center">
              <Nav
                variant="pills"
                className="custom-tab-nav justify-content-center d-inline-flex custom_tab  p-2 mb-5"
              >
                <Nav.Item>
                  <Nav.Link eventKey="first" className="tab-btn rounded-5 px-4">
                  Prototype within 14 days
                  </Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="second" className="tab-btn rounded-5 px-4 ms-2">
                  MVP-Ready in 28 Days
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Col>

            <Col sm={12}>
              <Tab.Content className="bg-white main_card">
                <Tab.Pane eventKey="first">
                  <div className="row mx-1">
                    {BasicFeatures.map((item, idx) => (
                      <Col xl={3} sm={6} xs={12} className="pe-0" key={idx}>
                        <div className={`custom-card ${item.classOne}`}>
                          <div className="day-label mb-4">{item.days}</div>
                          <h5 className="phase-title mb-3">{item.title}</h5>
                          <ul className="feature-list mb-0">
                            {item.points.map((point, i) => (
                              <li key={i} className="mb-2">{point}</li>
                            ))}
                          </ul>
                        </div>
                      </Col>
                    ))}
                  </div>
                </Tab.Pane>

                <Tab.Pane eventKey="second">
                  <div className="row mx-1">
                    {BasicFeaturesOne.map((item, idx) => (
                      <Col xl={3} sm={6} xs={12} className="pe-0" key={idx}>
                        <div className={`custom-card ${item.classOne}`}>
                          <div className="day-label mb-4">{item.days}</div>
                          <h5 className="phase-title mb-3">{item.title}</h5>
                          <ul className="feature-list mb-0">
                            {item.points.map((point, i) => (
                              <li key={i} className="mb-2">{point}</li>
                            ))}
                          </ul>
                        </div>
                      </Col>
                    ))}
                  </div>
                </Tab.Pane>
              </Tab.Content>
            </Col>
          </Row>
        </Tab.Container>
            </div>
            <div className="button_Truth text-center mt-4">

                 <button class="border-0 btn_cls" type="button">
                 Start My Project
                 <span className="ps-2">
                <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="arrow-icon"
    >
      <path
        fill="white"
        d="m15.038 6.343l-1.411 1.418l3.27 3.255l-13.605.013l.002 2l13.568-.013l-3.215 3.23l1.417 1.41l5.644-5.67z"
      ></path>
    </svg>
    </span>
              </button>
            </div>
          </div>
        </div>
      </section>
      <section className="wallet_features gitext_counter">
        <div className="container">
          <div className="row  ">
            <div className="col-12 mb-3">
              <Heading_h2
                textA="We’re Right There For "
                clrtext="Every Tweak, Pitch, "
                textB="And Investor Moment At GITEX"
                heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 text-center text-white"
              />

              <ParaText
                f_custome="text-white text-center"
                para_text="Success at GITEX requires more than technology. Our ongoing support makes your product presentation feel polished and ready for meaningful conversations."
              />
            </div>
          </div>
        </div>
        <CustomSlider />
        <div className="container">
          <div className="row mx-2 mx-md-0 cta_clr cta_clr_blue mb-4 align-items-center justify-content-between text-center p-2 p-lg-4 py-xl-5 bg-black position-relative overflow-hidden">
            {/* Text Content */}
            <div className="col-md-12 py-4">
              <div className="inner_txt text-center ">
                <h2 className="text-white">
                Is Your Startup Prepared For GITEX Spotlight Yet?
                </h2>
                <p className="text-white mb-4">
                Trusted by 200+ global clients, LBM Solutions delivers investor-ready products in record time, ensuring startups shine confidently at GITEX.
                </p>
             <Link
  href="#"
  className="btn_bg  d-inline-block  mt-3 mt-xl-4 position-relative"
>
  <div className="btn d-flex align-items-center gap-2">
    <span className="fw-semibold z-1">Start My Project Now</span>
    <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  className="z-1"
                >
                  <path
                    fill="currentColor"
                    d="m15.038 6.343l-1.411 1.418l3.27 3.255l-13.605.013l.002 2l13.568-.013l-3.215 3.23l1.417 1.41l5.644-5.67z"
                  ></path>
                </svg>
  </div>
</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="wallet_features choose_your_sec choose_your_ses">
        <div className="container">
          <div className="row  ">
            <div className="col-12 mb-5">
              <Heading_h2
                textA="Delivering Impactful "
                clrtext="Solutions For Numerous"
                textB="Industries Worldwide"
                heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 text-center text-black"
              />

              <ParaText
                f_custome="text-black text-center"
                para_text="We provide measurable growth to diverse industries by delivering app solutions, website expertise, and blockchain development trusted by businesses worldwide for success."
              />
            </div>
          
              {categories.map((item, idx) => (
                <div className="col-sm-6 col-md-4 col-lg-3 mb-4" key={idx}>
                  <div className="category-box text-center p-xl-5 position-relative ">
                    <span className="arrow-icon position-absolute text-end">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="1em"
                        height="1em"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fill="currentColor"
                          d="M8.5 4a.5.5 0 1 1 0-1h8a.5.5 0 0 1 .5.5v8a.5.5 0 0 1-1 0V4.707L3.854 16.854a.5.5 0 0 1-.708-.708L15.293 4z"
                        />
                      </svg>
                    </span>

                    <div className="image-container mb-2">
                      <img
                        src={item.img1}
                        alt={item.title}
                        className="img_one"
                      />
                      <img
                        src={item.img2}
                        alt={item.title}
                        className="img_two"
                      />
                    </div>

                    <h3 className="mb-0">{item.title}</h3>
                  </div>
                </div>
              ))}
         
          </div>
        </div>
      </section>
      <section className="start_sec">
        <div className="container">
          <div className="row justify-content-between align-items-center">
            <div className="col-md-9">
              <Heading_h2
                textA="Looking For A "
                clrtext="Partner Who Delivers Results, "
                textB="Not Promises?"
                heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 text-start text-white"
              />

              <ParaText
                f_custome="text-white text-start"
                para_text="It's not just our speed or quality—it's our obsession with your success. We become your technical co-founders, growth accelerators, and competitive edge. When you win, we win."
              />
            </div>
            <div className="col-md-3">
              <button class="border-0 btn_cls" type="button">
              Join the Leaders
                <span className="ps-2">
                <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      className="arrow-icon"
    >
      <path
        fill="white"
        d="m15.038 6.343l-1.411 1.418l3.27 3.255l-13.605.013l.002 2l13.568-.013l-3.215 3.23l1.417 1.41l5.644-5.67z"
      ></path>
    </svg>
    </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Page;
