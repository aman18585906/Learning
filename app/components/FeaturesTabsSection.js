"use client";
import { useState } from "react";
import { Icon } from "@iconify/react";
import Image from "next/image";

const tabsData = {
    customer: {
        image: "/foodfleet/mob.png",
        features: [
            { icon: "cus_app01", title: "Real-time Tracking", desc: "Browse menus and order instantly." },
            { icon: "cus_app02", title: "Easy Payments ", desc: "Customize meals with seamless checkout." },
            { icon: "cus_app03", title: "Live Tracking ", desc: "Track orders in real-time." },
            { icon: "cus_app04", title: "Smart Deals ", desc: "Get personalized offers and recommendations." },
            { icon: "cus_app05", title: "Multiple Addresses", desc: "Save and manage different delivery addresses for convenience." },
            { icon: "cus_app06", title: "Order History ", desc: "Reorder favorite meals quickly from past orders." },
            { icon: "cus_app07", title: "Push Notifications", desc: "Stay updated with order status, offers, and alerts." },
            { icon: "cus_app08", title: "Social Login", desc: "Sign up or log in instantly using Google, Facebook, or Apple ID." },
            { icon: "cus_app09", title: "Ratings & Reviews ", desc: "Share feedback and rate restaurants or dishes." },
            { icon: "cus_app10", title: "Scheduled Orders", desc: "Place orders in advance for delivery at your chosen time." },
        ]
    },
    store: {
        image: "/foodfleet/mob.png",
        features: [
            { icon: "store_app01", title: "Profile Management", desc: "Update restaurant details, timings, and contact information easily." },
            { icon: "cus_app04", title: "Offer Creation", desc: "Launch discounts, coupons, and special deals to attract more customers." },
            { icon: "store_app03", title: "Delivery Coordination ", desc: "Assign and manage delivery partners for smoother operations." },
            { icon: "store_app04", title: "Secure Transactions", desc: "Track and manage all payments with complete security." },
            { icon: "store_app06", title: "Inventory Tracking", desc: "Monitor stock levels and avoid running out of key items." },
            { icon: "cus_app06", title: "Order History", desc: "View past orders to analyze customer trends." },
            { icon: "store_app08", title: "Multi-Outlet Support ", desc: "Manage multiple branches or outlets from a single dashboard." },
            { icon: "cus_app07", title: "Instant Notifications", desc: "Get real-time alerts for new orders, cancellations, or updates." },
        ]
    },
    driver: {
        image: "/foodfleet/mob.png",
        features: [
            { icon: "db_app01", title: "Route Optimization", desc: "Get optimized routes for faster deliveries." },
            { icon: "cus_app06", title: "Order Updates", desc: "Receive order details and navigate easily to customer locations." },
            { icon: "store_app03", title: "Delivery Tracking", desc: "Track deliveries and stay connected with store and users." },
            { icon: "db_app04", title: "Earnings Dashboard", desc: "Monitor earnings, incentives, and delivery history effortlessly." },
            { icon: "store_app01", title: "Profile Management ", desc: "Update personal details, documents, and availability." },
            { icon: "cus_app07", title: "Instant Notifications", desc: "Get real-time alerts for new orders and status updates." },
            { icon: "store_app04", title: "Secure Payments", desc: "Receive payouts directly with complete transparency." },
            { icon: "store_app08", title: "Support Access", desc: "Reach out to support for quick help during deliveries." },
        ]
    }
};

const FeaturesTabsSection = () => {
    const [activeTab, setActiveTab] = useState("customer");

    const { image, features } = tabsData[activeTab];

    return (
        <section className="features_tabs ">
            <div className="container">
                {/* Heading */}
                <div className="text-center mb-4">
                    <div className="row mb-xl-5">
                        <div className="col-lg-10 mx-auto">
                            <div className="heading_text text-center">
                                <h2 className="heading_h2 text-white lh-base">
                                    Features You Get in Our On-Demand Delivery App
                                </h2>
                                <p className="sub_description mt-4">Our on-demand delivery app includes innovative and modern features to simplify your delivery operations and ensure a smooth experience for businesses and users alike.</p>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="d-flex flex-wrap justify-content-sm-center gap-4 mt-4">
                        {["customer", "store", "driver"].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`bg-transparent border-0 pb-2 text-capitalize active_tab  ${activeTab === tab ? "active-tab" : "text-white-50"
                                    }`}
                                style={{
                                    borderBottom: activeTab === tab ? "3px solid #FFD700" : "3px solid transparent",
                                    color: activeTab === tab ? "#fff" : "",
                                    fontWeight: activeTab === tab ? "bold" : "normal",
                                    transition: "all 0.3s ease",
                                }}
                            >
                                {tab === "customer" ? "Customer App" : tab === "store" ? "Store App" : "Driver App"}
                            </button>
                        ))}
                    </div>

                </div>

                {/* Content Row */}
                <div className="row align-items-start mt-5 pt-xl-5">
                    {/* Left Side - Image */}
                    <div className="col-7 col-sm-5 col-lg-4 text-center mb-4 mb-lg-0 mx-auto">
                        <img src={image} alt="App Preview" className="img-fluid" />
                    </div>

                    {/* Right Side - Features Grid */}
                    <div className="col-12 col-lg-8">
                        <div className="row g-3">
                            {features.map((item, idx) => (
                                <div key={idx} className="col-12 col-md-6">
                                    <div className="feature-card p-3 rounded h-100" style={{ background: "#151F1C", border: "1px solid #1e463bd0" }}>
                                        <div className="d-flex align-items-center mb-2">
                                            <div className="outer_icon me-3">
                                                {/* <Icon icon={item.icon}   /> */}
                                                <img src={`/foodfleet/icons/${item.icon}.png`} alt="" width="24" height="24" className="icon text-warning" />
                                            </div>
                                            <h6 className="mb-0 fw-bold">{item.title}</h6>
                                        </div>
                                        <p className="small text-white-50">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FeaturesTabsSection;