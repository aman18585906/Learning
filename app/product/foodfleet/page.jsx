"use client"
import React, { useState } from "react";
import { Accordion, Image } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";
import { Icon } from "@iconify/react";
import Link from "next/link";
import FeaturesTabsSection from "../../components/FeaturesTabsSection"
import FormFoodFleepComp from "../../components/FormFoodFleepComp"


const FoodFleet = () => {
    const [showModal, setShowModal] = useState(false);

    const [activeId, setActiveId] = useState(null);

    const impactData = [
        {
            value: "61%",
            text: "Increase in Customer Retention with loyalty-driven features",
            highlight: true,
            marginClass: "",
        },
        {
            value: "47%",
            text: "Faster Order Processing through automation",
            highlight: false,
            marginClass: "mt-lg-5",
        },
        {
            value: "54%",
            text: "Higher Repeat Orders via push notifications & personalized offers",
            highlight: true,
            marginClass: "",
        },
        // {
        //     value: "33%",
        //     text: "Increase in number of customers in the first quarter",
        //     highlight: false,
        //     marginClass: "mt-lg-5",
        // },
    ];
    const features = [
        {
            icon: "/foodfleet/icons/icon01.png",
            title: "Intuitive User Experience",
            text: "Designed for simplicity, our platform makes it easy for customers to browse, order, and enjoy a seamless experience.",
        },
        {
            icon: "/foodfleet/icons/icon02.png",
            title: "Smart Route Optimization",
            text: "Drivers get the most efficient routes, ensuring faster deliveries and reduced travel time.",
        },
        {
            icon: "/foodfleet/icons/icon03.png",
            title: "Real-Time Order Tracking",
            text: "Customers can track their orders live, knowing exactly where their delivery is at any moment.",
        },
        {
            icon: "/foodfleet/icons/icon04.png",
            title: "Secure Online Payments",
            text: "All transactions are encrypted and safe, giving customers peace of mind while paying online.",
        },
    ];
    const accordionData = [
        {
            eventKey: "0",
            header: "How much does food delivery app development cost?",
            body: "The cost depends on your requirements, features, and level of customization. We offer flexible pricing models to fit startups, growing businesses, and enterprises.",
        },
        {
            eventKey: "1",
            header: "Do you provide a white-label Uber Eats clone?",
            body: "Yes. We provide a fully white-label solution similar to Uber Eats that can be customized with your branding, features, and business model.",
        },
        {
            eventKey: "2",
            header: "Can I build a multi-restaurant online food ordering platform?",
            body: "Absolutely. Our platform supports multiple restaurants with individual dashboards, menus, and order management, giving you a complete ecosystem.",
        },
        {
            eventKey: "3",
            header: "How long does it take to launch?",
            body: "With our ready-made solution, you can launch your food delivery app within a few weeks. Timelines may vary based on customizations.",
        },

    ];
    const testimonials = [
        {
            id: 1,
            text: "This white-label food delivery app completely transformed our restaurant business. We now manage online orders smoothly, and our sales have grown significantly without paying high commissions to third-party platforms.",
            name: "James Wilson,",
            title: "Owner",
            image: "/foodfleet/icons/profile.png",
            rating: 5,
        },
        {
            id: 2,
            text: "As a cloud kitchen, we needed a reliable ordering system. This app gave us full control over branding, menu updates, and delivery tracking. It feels like running our own Uber Eats!",
            name: "Ananya Gupta ",
            title: "Founder",
    image: "/foodfleet/icons/profile.png",
            rating: 5,
        },
        {
            id: 3,
            text: "We launched our food delivery startup in just weeks with this solution. The white-label app is fast, customizable, and helps us compete with bigger players like Swiggy and Zomato.",
            name: "Mark Chen",
            title: "Entrepreneur & FoodTech Enthusiast",
      image: "/foodfleet/icons/profile.png",
            rating: 5,
        },
        {
            id: 4,
            text: "This white-label food delivery app gave us full control over our brand and customers. The interface is smooth, easy to manage, and highly customizable. We reduced dependency on third-party platforms and boosted direct orders.",
            name: "Sophia Martinez",
            title: "Venture Partner",
  image: "/foodfleet/icons/profile.png",
            rating: 5,
        },
    ];
    const challenges = [
        {
            number: '01',
            title: 'Multiple Order Management',
            description: 'Manage high-volume orders without errors.',
        },
        {
            number: '02',
            title: 'Customer Retention',
            description: 'Reward programs, discounts, and personalized offers.',
        },
        {
            number: '03',
            title: 'Delivery Optimization ',
            description: 'Route optimization reduces delays and costs.',
        },

    ];
    const fleetApp = [
        {
            hoverImg: '/foodfleet/hoverImg01.png',
            number: '01',
            title: 'End-to-End Customization',
            description: 'Tailor every aspect of the app to match your brand and business needs.',
        },
        {
            hoverImg: '/foodfleet/hoverImg02.png',
            number: '02',
            title: 'Scalable & Secure Technology',
            description: 'Built to grow with your business while keeping data safe and secure.',
        },
        {
            hoverImg: '/foodfleet/hoverImg03.png',
            number: '03',
            title: 'Proven Industry Expertise',
            description: 'Leverage solutions designed by experts with deep knowledge in food delivery.',
        },
        {
            hoverImg: '/foodfleet/hoverImg04.png',
            number: '04',
            title: '24/7 Dedicated Support',
            description: 'Get round-the-clock assistance to keep your operations running smoothly.',
        },
        // {
        //     hoverImg:'/foodfleet/hoverImg01.png',
        //     number: '05',
        //     title: 'Fast Deployment',
        //     description: 'Launch a ready-made food delivery app quickly without compromising quality.',
        // }
    ];
    const feature = [
        {
            title: '24/7 Technical Support',
            description:
                'Always there to resolve your issues anytime, anywhere.',
            bgColor: 'bg-lightgray ',
            textColor: 'text-dark',
            iconUrl: '/foodfleet/icons/support01.png'
        },
        {
            title: 'Custom Payment Gateway Integration',
            description:
                'Secure and trusted payment options tailored for your app.',
            bgColor: 'bg-darkgreen mb_50',
            textColor: 'text-light',
            iconUrl: '/foodfleet/icons/payment.png'
        },
        {
            title: 'Marketing & Growth Tools',
            description:
                ' Proven strategies to help your app reach and retain more users.',
            bgColor: 'bg-lightgray',
            textColor: 'text-dark',
            iconUrl: '/foodfleet/icons/grouth.png'
        },
    ];
    const contactData = [
        {
            svg: "British.png",
            heading: "British Columbia",
            text:
                "7404 king George Blvd, suite 200 Surrey British Columbia, V3W 1N6 Canada",
            direction: "",
            location: "",
        },
        {
            svg: "Chandigarh.png",
            heading: "Chandigarh ",
            text:
                "Plot No E 275, 3rd Floor, Phase 8-A, Industrial Area, Sahibzada Ajit Singh Nagar,(Mohali) Punjab 140308 ",
            location: "https://maps.app.goo.gl/5yqLYGWx6gCuExNb8",
            arrow: "↗",
            direction: " Get Direction",
            add_cls: "p-1 px-2 text-black bg-white rounded-2",
        },

        {
            svg: "bengalur.png",
            heading: "Bengaluru",
            text: "Arakere Bannerghatta Road, Arekere, Bangalore, Karnataka – 560076",
            direction: "",
            location: "",
        },
    ];

    return (
        <div className="foodfleet">
            <section className="hero-section pb-0">
                <div className="container">
                    <div className="row">
                        <div className="col-12 mx-auto ">
                            <div className="inner_text text-center mt-xl-5">
                                <h1 className="bnr_heading text-black">
                                    Launch Your Own White-Label Food Delivery App &
                                    Boost Orders Online
                                </h1>
                                <p className="bnr_description mt-4 px-xxl-5">
                                    Build an <b className="text-black">online food ordering system</b> like Uber Eats, Swiggy, or Zomato. Our <b className="text-black">white-label
                                        food delivery app</b>  helps restaurants, cloud kitchens & entrepreneurs grow 10X faster.                               </p>
                                <div className="d-flex flex-wrap justify-content-center align-items-center gap-4 mt-4 pt-xxl-2 ">
                                    <button href="/contact" className="bnr_btn text-uppercase link_btn  d-inline-block" onClick={() => setShowModal(true)}>
                                        Get Free Demo{" "}
                                        <Icon className="icon p-2"
                                            icon="mdi:arrow-top-right"
                                            style={{ marginLeft: "6px" }}
                                        />
                                    </button>
                                    <Link href="/contact" className="transparent bnr_btn text-uppercase link_btn  d-inline-block ">
                                        Book Consultation
                                        <Icon className="icon p-2"
                                            icon="mdi:arrow-top-right"
                                            style={{ marginLeft: "6px" }}
                                        />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <img src="/foodfleet/banner.png" alt="" className="img-fluid mt-5" />
            </section>

            <section className="impact-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-9 mx-auto">
                            <div className="heading_text mb_160">
                                <h2 className="heading_h2">
                                    Real Impact for Food Delivery Startups & Restaurants
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="row justify-content-center">
                        {impactData.map((item, index) => (
                            <div key={index} className="col-12 col-sm-6 col-lg-4 ">
                                <div className={`impact-card w-100 mb-5 mb-lg-0 px-lg-5  ${item.highlight ? "highlight" : ""} ${item.marginClass}`}>
                                    <div className="outer_box d-none d-lg-block">
                                    </div>
                                    <div className="arrow-box">
                                        <Icon icon="mdi:arrow-up" />
                                    </div>
                                    <div className="mb-0 my-md-5 ">
                                        <h3 className="impact_value mb-4">{item.value}</h3>
                                        <p className="impact_text">{item.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <p className="sub_description mt-5 pt-xxl-5"> Our <b className="text-black">food delivery startup solution</b> helps your <b className="text-black">online restaurant business app</b> scale with confidence.</p>
                </div>
            </section>

            <section className="features_section">
                <div className="container">
                    <div className="row mb-5">
                        <div className="col-lg-11 mx-auto">
                            <div className="heading_text text-center">
                                <h2 className="heading_h2 text-white lh-bas">
                                    A Complete Uber Eats & Swiggy Clone App to Streamline <br className="d-none d-xl-block" />  Your Delivery Business
                                </h2>
                                <p className="sub_description mt-4">Whether you run a single restaurant, a multi-outlet brand, or a multi-restaurant food
                                    delivery app, our solution ensures smoother operations and maximum efficiency.</p>
                            </div>
                        </div>
                    </div>

                    {/* Laptop + Mobile Image */}
                    <div className="position-relative text-center">
                        <img
                            src="/foodfleet/features.png"
                            alt="Laptop dashboard"

                            className="img-fluid mx-auto"
                        />

                    </div>

                    {/* Features Row */}
                    <div className="row g-4 mt-5">
                        {features.map((item, index) => (
                            <div key={index} className="col-12 col-md-6 col-xl-3 d-flex">
                                <div className="feature_card text-center text-white w-100 mb-5 mb-lg-0">
                                    <div className="icon_wrapper mb-5">
                                        <img src={item.icon} alt="" className="img-fluid icon" />
                                    </div>
                                    <div className="h_160 lg_200">
                                        <h5 className="fw-bold text-white">{item.title}</h5>
                                        <p className="sub_description mb-3">{item.text}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="bnr_btn text-uppercase  link_btn mt-3 text-black mx-auto" onClick={() => setShowModal(true)}>
                            GET IN TOUCH
                            <Icon className="icon p-2 ms-3"
                                icon="mdi:arrow-top-right"
                                style={{ marginLeft: "6px" }}
                            />
                        </button>
                    </div>

                    {/* Modal Box */}
                    {showModal && (
                        <div className="modal fade show d-block " tabIndex="-1" role="dialog" style={{ backgroundColor: "#000000a3" }}>
                            <div className="modal-dialog modal-dialog-centered " role="document">
                                <div className="modal-content  foodfleet_form_model">
                                    {/* <button
                                        type="button"
                                        className="btn-close  "
                                        onClick={() => setShowModal(false)}
                                    ></button> */}

                                    <button
                                        type="button"
                                        className="    btn-cls  position-absolute bg-transparent"
                                        onClick={() => setShowModal(false)}
                                    >
                                        ✕
                                    </button>

                                    <div className="m_header text-white">
                                        <h6 className="titel">We’d Love to Hear From You</h6>
                                        <p className="description ">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                                    </div>

                                    <FormFoodFleepComp bttn_cls="purple text-white rounded-pill py-2" set_cls=" mt-0" showLabels={true} labelText={{ firstName: "Full Name", email: "Email Address", phone: "Phone Number" }}

                                        fields={["firstName", "email", "phone",]} />
                                </div>
                            </div>
                        </div>
                    )}


                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <div className="row flex-column-reverse flex-xl-row dark_green rounded-4 p-5 position-relative">
                        <div className="col-12 col-xl-7 text-center text-xl-start">
                            <h3 className="heading_h3 lh-bas">
                                Experience an On-Demand Food Delivery Platform in Action
                            </h3>
                            <p className="fs_24 mt-4">See how our multi-restaurant food delivery app works seamlessly for customers, delivery
                                drivers, and restaurant owners.</p>
                            <Link href="/contact" className="bnr_btn text-uppercase link_btn mt-3 d-inline-block text-black">
                                Request a Free Demo
                                <Icon className="icon p-2 ms-3"
                                    icon="mdi:arrow-top-right"
                                    style={{ marginLeft: "6px" }}
                                />
                            </Link>
                        </div>
                        <div className="col-8 col-lg-6 col-xl-4 mb-4 mb-xl-0 mx-auto">
                            <img src="/foodfleet/mobile1.png" alt="" className="img-fluid position-absolute img_position" />
                        </div>

                    </div>
                </div>
            </section>

            <section className="challenges pb-2xl-0 position-relative">
                <img src="/foodfleet/app_img.jpg" alt="" className="app_img img-fluid position-absolute z-2 bottom-0 d-none d-xxl-block" />
                <div className="bg_shape"></div>
                <div className="container position-relative z-2">
                    <div className="row align-items-center">
                        <div className="col-sm-8 col-lg-6 mx-auto">
                            <img src="/foodfleet/app_img.jpg" alt="" className="img-fluid mb-4 mb-lg-0 d-xxl-none" />
                        </div>
                        <div className="col-lg-6 right-side">
                            <div className="heading_text ">
                                <h2 className="heading_h2 pt-lg-4 pt-xl-0 mb-lg-4  pb-xxl-5">
                                    Challenges Our Restaurant Aggregator App Solves
                                </h2>
                            </div>
                            {challenges.map(({ number, title, description }) => (
                                <div className="challenge_item" key={number}>
                                    <div className="row align-items-end mb-xxl-4">
                                        <div className=" col-xl-5 col-xxl-4">
                                            <div className="number">{number}</div>
                                            <div className="title">{title}</div>
                                        </div>
                                        <div className="col-xl-7 col-xxl-8">

                                            <div className="description">{description}</div>
                                        </div>
                                    </div>

                                </div>
                            ))}

                            <p className="sub_description mt-5 pt-xxl-5"> Build your own <b className="text-black">restaurant aggregator app</b> or <b className="text-black">food delivery marketplace app</b> designed for
                                scalability.</p>

                        </div>
                    </div>
                </div>
            </section>


            <section className="choose_foodfleet bg-black">
                <div className="container">
                    <div className="row justify-content-between align-items-center mb-lg-5">
                        <div className="col-md-6">
                            <div className="heading_text text-center text-md-start">
                                <h2 className="heading_h2 text-white lh-bas">
                                    Why Choose Us for Your Food Delivery App Development?
                                </h2>
                            </div>
                        </div>
                        <div className="col-md-6 col-xxl-6 text-center text-md-start">
                            <p className="sub_description mt-4">With our white-label restaurant delivery software, you launch faster and scale smarter.</p>
                        </div>
                    </div>

                    <div className="row">
                        {fleetApp.map(({ hoverImg, number, title, description }) => (
                            <div className="challenge_item" key={number}>
                                <div className="row align-items-center pt-0 pb-4 py-lg-4  border_b">
                                    <div className="col-lg-2">
                                        <div className="number">{number}</div>
                                    </div>
                                    <div className="col-md-4 col-lg-3">
                                        <div className="title">{title}</div>
                                    </div>
                                    <div className="col-md-8 col-lg-7">

                                        <div className="description">{description}</div>
                                    </div>
                                    <div className="">
                                        <img src={hoverImg} alt="" className="img-fluid fleet_hover" />
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="software_sec position-relative">
                <div className="yellow same ">
                    <img src="/foodfleet/pattren.png" alt="" className="img-fluid" />
                </div>
                <div className="white same"></div>
                <div className="container position-relative z-2">
                    <div className="row mb-5 pb-xxl-5">
                        <div className="col-lg-9 mx-auto">
                            <div className="heading_text text-center ">
                                <h2 className="heading_h2">
                                    More Than Just Food Delivery Software
                                </h2>
                                <p className="sub_description mt-4 text-black">Our on-demand delivery platform ensures complete flexibility for your business.</p>

                            </div>
                        </div>
                    </div>
                    <div className="row justify-content-center">
                        {feature.map((feature, idx) => (
                            <div key={idx} className="col-12 col-md-6 col-lg-4 d-flex justify-content-center">
                                <div className={`${feature.bgColor} ${feature.textColor} text-center shadow-sm mb-5 mb-lg-0`} >
                                    <div className="h-100 d-flex flex-column align-items-center">
                                        <div className="icon p-3 mb-3 mb-lg-5 bg-light  d-inline-flex align-items-center justify-content-center" >
                                            <img src={feature.iconUrl} alt={`${feature.title} icon`} />
                                        </div>
                                        <h5 className="heading_h5 mb-3">{feature.title}</h5>
                                        <p className="sub_description">{feature.description}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <FeaturesTabsSection />


            <section className="section_faq">
                <div className="container">
                    <div className="row g-4 align-items-start justify-content-between">
                        {/* LEFT SIDE */}
                        <div className="col-lg-5 ">
                            <div className="mb-4 pb-2 text-center text-lg-start">

                                <h3 className="heading_h3 lh-bas text-black">
                                    Frequently Asked <br className="d-none d-xl-block" />Questions
                                </h3>
                                <p className="sub_description fs_24 mt-4 lh-bas">Curious about how our platform works? We’ve simplified the answers. Discover insights that make your digital journey smarter and smoother.</p>
                            </div>
                            {/* SUPPORT BOX */}
                            <div className="bg-darkgreen text-white border_radius p-4 py-xl-5 p-xl-5  d-flex flex-column align-items-center text-center">
                                <img
                                    src="/foodfleet/profile.png"
                                    alt="Support"
                                    className="profile rounded-circle mb-3 "
                                />
                                <h5 className="title mb-3 text-white">Still have questions?</h5>
                                <p className="description px-xl-5 mx-xxl-3">
                                Schedule a call with our team and get clear, simple answers tailored to your needs
                                </p>
                                <Link href="/contact" className="btn mt-3">
                                    Talk to our team for your query
                                </Link>
                            </div>
                        </div>
                        {/* RIGHT SIDE - ACCORDION */}
                        <div className="col-lg-6">
                            <Accordion defaultActiveKey="0">
                                {accordionData.map((item, index) => (
                                    <Accordion.Item
                                        eventKey={item.eventKey}
                                        key={index}
                                        className="mb-3 custom-accordion-item"
                                    >
                                        <Accordion.Header>
                                            <span className="fw-semibold lh-base">
                                                {index + 1}. {item.header}
                                            </span>
                                        </Accordion.Header>
                                        <Accordion.Body>{item.body}</Accordion.Body>
                                    </Accordion.Item>
                                ))}
                            </Accordion>
                        </div>
                    </div>
                </div>

            </section>

            <section className="testimonials-section py-5">
                <div className="container">
                    <div className="row mb-xl-5 mb-5 ">
                        <div className="col-12 col-xxl-10 mx-auto">
                            <div className="heading_text text-center">
                                <h2 className="heading_h2 text-white lh-base">
                                    Trusted by Restaurants & Food Delivery Businesses Worldwide
                                </h2>
                            </div>
                        </div>
                    </div>

                    <div className="row g-4">
                        {testimonials.map((item) => (
                            <div className="col-12 col-sm-6 col-xl-3" key={item.id}>
                                <div className="testimonial-card  d-flex flex-column justify-content-between">
                                    <div className="padding">
                                        {/* Star Rating */}
                                        <div className="stars mb-5">
                                            {[...Array(item.rating)].map((_, index) => (
                                                <span key={index}>★</span>
                                            ))}
                                        </div>

                                        {/* Quote */}
                                        <p className="testimonial-text flex-grow-1 position-relative">
                                            <img src="/foodfleet/quotes.png" alt="" className="img-fluid position-absolute" />
                                            {item.text}</p>
                                    </div>

                                    {/* User Info */}
                                    <div className="user-info d-flex align-items-center mt-3 pt-3 ">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="rounded-circle me-3"

                                        />
                                        <div>
                                            <h6 className="mb-0 fw-bold">{item.name}</h6>
                                            <small className="">{item.title}</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="container my-5 py-lg-5">
                    <hr />
                </div>

                <div className="container contact_section ">
                    <div className="row align-items-center mt-xl-5 flex-column-reverse flex-lg-row ">
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <div className="d-none">
                                <p className="title">Contact Us</p>
                                <h3 className="heading_h3 my-4">Ready To Fuel Your Vision With AI-Powered Innovation?</h3>
                                <p className="title">Our Presence</p>

                                <div className="mt-5">
                                    <p className="address">Level- 26, Dubai World Trade Centre Tower, <br className="d-none d-xl-block" />Sheikh Rashid Tower, Sheikh Zayed Rd,<br className="d-none d-xl-block" /> Dubai, UAE</p>
                                    {/* ✅ Email with mailto */}
                                    <a href="mailto:business@lbmsolution.com" className="address mt-4 d-block text-white">
                                        business@lbmsolution.com
                                    </a>

                                    {/* ✅ Phone number with tel */}
                                    <a href="tel:+971504668497" className="address mt-4 d-block text-white">
                                        +971-504668497
                                    </a>
                                </div>
                            </div>
                            <div className="mb-5">
                                {contactData.map((val, i) => {
                                    return (
                                        <div
                                            className=" col-lg-12 col-xl-12   mb-5 "
                                            key={i}
                                        >
                                            <div className="row align-items-center">
                                                <div className="col-3">
                                                    <img
                                                        src={`/contactIcon/${val.svg}`}
                                                        alt="svg"
                                                        className="img-fluid w-full"
                                                    />
                                                </div>
                                                <div className="col-8 text-black">
                                                    <h5 className="fw-bold text-white">{val.heading}</h5>
                                                    <p className="text-white m-0">{val.text}</p>
                                                    <a
                                                        href={`${val.location}`}
                                                        className="text-white fw-semibold p-0 mt-4 d-inline-block"
                                                        target="_blank"
                                                    >
                                                        <span className={`me-2 ${val.add_cls}`}>
                                                            {val.arrow}
                                                        </span>
                                                        {val.direction}
                                                    </a>
                                                </div>
                                                <div className=""></div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="row">
                                <div className="col-3">
                                    <Image
                                        src="/homeImg/clutch.png"
                                        alt="banner"
                                        className="img-fluid"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        style={{ width: "auto", height: "auto" }}
                                        priority
                                        quality={100}
                                    />
                                </div>
                                <div className="col-3">
                                    <Image
                                        src="/homeImg/google.png"
                                        alt="banner"
                                        className="img-fluid"
                                        width={0}
                                        height={0}
                                        sizes="100vw"
                                        style={{ width: "auto", height: "auto" }}
                                        priority
                                        quality={100}
                                    />
                                </div>
                            </div>

                        </div>
                        <div className="col-lg-6 mb-5 mb-lg-0">
                            <div
                                className="w-100 outer_form"
                                style={{
                                    background: '#212121',
                                    boxShadow: '0 0 20px 0 #232323',
                                    padding: '32px 40px',
                                    border: '1px solid #4d3d23'
                                    // border: '1px solid #3a3b29'
                                }}
                            >
                                <h5 className="fw-bold mb-4 text-white heading_h5 pb-4">
                                    Partner With Experts Who Leverage AI & Tech To Transform Ideas Into Market-Leading Solutions.
                                </h5>
                                {/* <form>
                                    <div className="row g-3 mb_5">
                                        <div className="col">
                                            <input
                                                type="text"
                                                className="form-control form-control-lg  text-white  "
                                                placeholder="FIRST NAME"
                                                required
                                            />
                                        </div>
                                        <div className="col">
                                            <input
                                                type="text"
                                                className="form-control form-control-lg  text-white  "
                                                placeholder="FIRST NAME"
                                                required
                                            />
                                        </div>
                                    </div>
                                    <div className="mb_5">
                                        <input
                                            type="email"
                                            className="form-control form-control-lg  text-white  "
                                            placeholder="EMAIL ADDRESS"
                                            required
                                        />
                                    </div>
                                    <div className="mb_5">
                                        <input
                                            type="tel"
                                            className="form-control form-control-lg  text-white  "
                                            placeholder="PHONE NUMBER"
                                            required
                                        />
                                    </div>
                                    <div className="mb_5">
                                        <textarea
                                            className="form-control form-control-lg text-white  "
                                            rows="4"
                                            placeholder="MESSAGE"
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="btn w-100  fw-bold text-black mt-4"
                                        style={{ backgroundColor: '#FFCB40' }}
                                    >
                                        LET&apos;S CONNECT
                                    </button>
                                </form> */}
                                <FormFoodFleepComp  cols_cls="col-sm-6" fields={["firstName", "lastName", "email", "phone", "message"]}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Overlay for backdrop effect */}
            {showModal && (
                <div
                    className="modal-backdrop fade show"
                    onClick={() => setShowModal(false)}
                ></div>
            )}

        </div>
    );
};

export default FoodFleet;
