"use client";
import React, { useRef } from "react";
import Image from "next/image";

import Heading from "../../app/components/Heading";
import Heading_h2 from "../../app/components/Heading_h2";
import BannerText from "../components/BannerText";
import Commonbttn from "../../app/components/CommonBtn";
import ParaText from "../components/ParaText";
import Card from "../components/Card";
import Cta from "../components/Cta";

import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";

import Client from "../components/Client";
import TechSection from "../components/TeachSection";
import Accordion from "../components/Accordion";

import ClutchGoogle from "../components/ClutchGoggle";
import Counters from "../components/Counters";
import BusinessCta from "../components/BusinessCta";
import GoogleClutch from "../components/GoogleClutch";

const CryptoTokenDevelopement = () => {
  const bottomSectionRef = useRef(null);

  const sectionsData = [
    {
      heading:
        "Hire Expert Blockchain Developers for Transparent Blockchain Solutions",
      paraText:
        "We have a veteran team of 200+ blockchain developers to create blockchain projects tailored to diverse industry needs. Our team uses advanced technologies for scalable blockchain development that reduce operational costs and drive new revenue streams for businesses.",
      imgSrc: "/blockchain_page/teach_img.webp",
      imgAlt: "hire blockchain developers",
    },
  ];

  const CardLoop = [
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      p_opacity: "opacity-100",
      heading: "Blockchain Smart Contract Development",
      text:
        "As a prestigious blockchain development company in Canada and USA, we craft secure contracts to automate agreements and reduce manual errors. ",
      isLink: true,
      linkUrl: "/smart-contract-development-company ",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Metaverse Development Services",
      text: "Our",
      LinkData: " metaverse development solutions,",
      LinkHref: "/metaverse-development-company",
      text1:
        "provide interactive P2E games, 3D avatars, and revenue-generating 3D spaces. ",
      isLink: true,
      linkUrl: "/metaverse-development-company",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Token Development",
      text:
        "Our crypto coin developers create secure crypto tokens for decentralized data exchange across diverse blockchain networks.",
      isLink: true,
      linkUrl: "/crypto-token-development-company",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Custom NFT Development",
      text:
        "We develop unique Non-Fungible Token (NFT) solutions from NFT marketplaces to games with digital assets security.",
      isLink: true,
      linkUrl: "/nft-development-company",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Crypto Exchange Platform Development",
      text:
        "We offer secure centralized and decentralized exchanges with features like trading bots, multi-wallet systems, and",
      LinkData: " Crypto Exchange Development",
      LinkHref: "/cryptocurrency-exchange-development-company",
      text1: "solutions.",

      isLink: true,
      linkUrl: "/cryptocurrency-exchange-development-company",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Cryptocurrency Wallet Development",
      text: "Our custom blockchain development services offer",
      LinkData: " Crypto Wallet Development",
      LinkHref: "/crypto-wallet-development-company",
      text1: " for secure storage and transfer of crypto",

      isLink: true,
      linkUrl: "/crypto-wallet-development-company",
    },

    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Blockchain Development & Integration",
      text:
        "Our solutions combine blockchain into your existing system for enhanced business efficiency.",

      isLink: false,
      linkUrl: "javascript:void(0)",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Layer 1 & Layer 2 Solution",
      text:
        "We assist in building blockchain ecosystems using layer 1 and layer 2 solutions, aligned with your goals for scalability.",
      isLink: true,
      linkUrl: "javascript:void(0)",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Private Blockchain Development",
      text:
        "Our team creates a secure private blockchain with restricted access for enhanced traceability for your business.",

      isLink: true,
      linkUrl: "javascript:void(0)",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Public Blockchain Development",
      text:
        "We offer advanced public blockchain development services to enable easy information access within the ecosystem.",

      isLink: true,
      linkUrl: "javascript:void(0)",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Enterprise Blockchain Development",
      text:
        "Our services provide a shared, trusted database for effective business operations across different industries.",

      isLink: true,
      linkUrl: "javascript:void(0)",
    },
    {
      img_class: "d-none",
      svg_cls: "",
      add_class: "h-100 on_hover pointer",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Blockchain Game Development",
      text:
        "Our blockchain game developers craft interactive gameplays to attract global players and generate revenue.",

      isLink: true,
      linkUrl: "/blockchain-game-development-company",
    },
  ];

  const DevelopmentProcess_a = [
    {
      img: "/blockchain_page/icons/process01.png",
      svg_cls: "d-none",
      add_class: "right_arrow",
      columns: "col-sm-6 col-md-4 mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Requirement Analysis ",
    },
    {
      img: "/blockchain_page/icons/process02.png",
      svg_cls: "d-none",
      add_class: "right_arrow",
      columns: "col-sm-6 col-md-4 mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Framework Selection",
    },
    {
      img: "/blockchain_page/icons/process03.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-sm-12 col-md-4 mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Designing Phase",
    },
  ];

  const DevelopmentProcess_b = [
    {
      img: "/blockchain_page/icons/process06.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-sm-12 col-md-4  mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Testing & QA",
    },
    {
      img: "/blockchain_page/icons/process05.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-sm-6 col-md-4 mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Blockchain Integration ",
    },
    {
      img: "/blockchain_page/icons/process04.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-sm-6 col-md-4 mb-4 ",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Smart Contract Development",
    },
  ];

  const DevelopmentProcess_c = [
    {
      img: "/blockchain_page/icons/process07.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-sm-6 col-md-4  mb-4",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
      heading: "Launch and Updates",
    },
    {
      img: "process_h.png",
      svg_cls: "d-none",
      add_class: "opacity-0",
      columns: "col-sm-6 col-md-4 ",
      heading: "",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
    },
    {
      img: "",
      svg_cls: "d-none",
      add_class: "opacity-0",
      columns: "col-sm-6 col-md-4  mb-4 d-none d-md-block",
      heading: "",
      text: "",
      p_opacity: "d-none",
      custome_col_a: "col-2 col-sm-3",
      custome_col_b: "col-10 col-sm-9",
    },
  ];

  const BasicFeatures = [
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Smart Contracts ",
      text:
        "Our blockchain development service providers craft self-executing contracts with coded terms to automate and enforce agreements.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Decentralization",
      text:
        " We develop a distributed network structure that ensures transparency and enables peer-to-peer transactions and reliable interactions.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Tokenization ",
      text: "Our blockchain development services in Canada, USA provide",
      LinkData: " crypto token development",
      LinkHref: "/crypto-token-development-company",
      text1:
        "for trading, investment, or other purposes with complete ownership. ",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Consensus Mechanisms",
      text:
        "We implement suitable consensus algorithms that maintain integrity and security and validate transactions in the blockchain.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Enhanced Security",
      text:
        "We deploy cryptographic techniques in the development of blockchain to protect transactions and data against fraud and attacks.",
    },
  ];

  const TechnicalFeatures = [
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Token Standards",
      text:
        "We utilize different platforms, such as ERC-20 and ERC-721, to develop and manage crypto tokens, enabling interoperability.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Interoperability",
      text:
        "Our solutions enable compatibility with other blockchain networks to transfer data and collaborate across different platforms.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Wallet Development",
      text: "Our blockchain   ",
      LinkData: " software development services",
      LinkHref: "/custom-software-development-services",
      text1:
        "offer responsive design or dedicated mobile app versions to ensure smooth functionality.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Encryption",
      text:
        "We utilize encryption techniques to develop blockchain platforms that keep sensitive information and data confidential on the blockchain networks.",
    },
    {
      img_class: "d-none",
      svg_cls: "d-none",
      add_class: "h-100 on_hover",
      columns: "col-sm-6 col-lg-3 mb-4",
      p_opacity: "opacity-100",
      heading: "Scalability Solutions",
      text:
        "We implement an innovative tech to develop customizable blockchains that can handle increased transaction volumes and network growth.",
    },
  ];

  const technology = [
    {
      img: "/cryptocoin_page/icons/coin_01.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "Ethereum ",
    },
    {
      img: "/cryptocoin_page/icons/coin_02.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "EOS  ",
    },
    {
      img: "/cryptocoin_page/icons/coin_03.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "tron",
    },
    {
      img: "/cryptocoin_page/icons/coin_04.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: " mx-auto mb-0 mt-3",
      heading: "TEzos",
    },
    {
      img: "/cryptocoin_page/icons/coin_05.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "hyperledger",
    },
    {
      img: "/cryptocoin_page/icons/coin_06.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: " mx-auto mb-0 mt-3",
      heading: "Stellar",
    },
    {
      img: "/cryptocoin_page/icons/coin_07.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: " mx-auto mb-0 mt-3",
      heading: "matic",
    },
    {
      img: "/cryptocoin_page/icons/coin_08.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "Chainlink",
    },
    {
      img: "/cryptocoin_page/icons/coin_09.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "ripple",
    },
    {
      img: "/cryptocoin_page/icons/coin_10.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "Fantom",
    },
    {
      img: "/cryptocoin_page/icons/coin_11.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "Binance",
    },
    {
      img: "/cryptocoin_page/icons/coin_12.png",
      svg_cls: "d-none",
      add_class: "",
      columns: "col-6 col-sm-4 col-lg-2 mb-4 margin_btm",
      heading_h5: "mx-auto mb-0 mt-3",
      heading: "Huobi",
    },
  ];

  const sectionsData_a = [
    {
      heading: "Our Tech Stack Approach to Blockchain Development Platform",
      paraText:
        "We utilize the latest security protocols, platforms, and technologies to provide scalable enterprise blockchain development services to reduce costs and drive growth. Our technical blockchain development approach ensures alignment with global market trends and standards.",
      imgSrc: "/blockchain_page/teach_img_a.webp",
      imgAlt: "blockchain platform development tech stack",
    },
  ];

  const Crafting = [
    {
      img: "/blockchain_page/icons/resoures01.png",
      svg_cls: "d-none",
      add_class: "bg_ligh_see h-100 rounded-3 p-4",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Finance ",
      text:
        "Blockchain in banking enhances transaction security, reduces fraud, and ensures transparency in financial services, enabling faster payments.",
    },
    {
      img: "/blockchain_page/icons/resoures02.png",
      svg_cls: "d-none",
      add_class: "bg_dark_cream p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Healthcare ",
      text:
        " Our blockchain development solutions secure patient data and re-organize medical records organization, ensuring data privacy across healthcare systems.",
    },
    {
      img: "/blockchain_page/icons/resoures03.png",
      svg_cls: "d-none",
      add_class: "bg_light_blander p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Supply Chain  ",
      text:
        "Our blockchain development company provides cutomized software to track goods from origin to delivery and improve efficiency in supply chain management.",
    },
    {
      img: "/blockchain_page/icons/resoures04.png",
      svg_cls: "d-none",
      add_class: "bg_light_red p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Real Estate",
      text:
        "Blockchain in real estate facilitates property transactions to ensure safe and tamper-proof records, reduce fraud and simplify the process.",
    },
    {
      img: "/blockchain_page/icons/resoures05.png",
      svg_cls: "d-none",
      add_class: "bg_light_yellowgreen p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Government ",
      text:
        "Our blockchain development team crafts innovative blockchain platforms to keep public records secure and augment processes like voting verification.",
    },
    {
      img: "/blockchain_page/icons/resoures06.png",
      svg_cls: "d-none",
      add_class: "bg_light_sky p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Insurance",
      text:
        " We develop blockchain software that helps to automate claims processing, ensure data accuracy, and improve trust between insurers and policyholders.",
    },
    {
      img: "/blockchain_page/icons/resoures07.png",
      svg_cls: "d-none",
      add_class: "bg_light_pink h-100 rounded-3 p-4",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Education ",
      text:
        "We create a blockchain platform for education to ensure credential authenticity and keep the educational administration and certification processes transparent.",
    },
    {
      img: "/blockchain_page/icons/resoures08.png",
      svg_cls: "d-none",
      add_class: "bg_ligh_see p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Entertainment ",
      text:
        "Our blockchain-based mobile app solutions are designed to secure content distribution and protect royalty payments for creators.",
    },
    {
      img: "/blockchain_page/icons/resoures09.png",
      svg_cls: "d-none",
      add_class: "bg_light_blander  p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Logistics",
      text:
        " We provide blockchain development services to create coherent software for real-time tracking, which reduces paperwork and enhances transparency in logistics.",
    },
    {
      img: "/blockchain_page/icons/resoures10.png",
      svg_cls: "d-none",
      add_class: " bg_light_sky p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Agriculture ",
      text:
        "Blockchain solutions in agriculture allow farmers to track productivity from farm to table, ensure food safety, and improve sustainability.",
    },
    {
      img: "/blockchain_page/icons/resoures11.png",
      svg_cls: "d-none",
      add_class: "bg_dark_cream p-4 h-100 rounded-3",
      columns: "col-sm-6 col-lg-4 mb-4",
      heading: "Automotive ",
      text:
        "We are proficient in the development of blockchain for recording vehicle history and enabling safe transactions for buying, selling, and leasing vehicles.",
    },
  ];

  // const AboutLbm = [
  //   {
  //     img: "/blockchain_page/icons/why01.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_ligh_see h-100 rounded-3 px-lg-4",
  //     columns: "col-sm-6 col-lg-4 mb-4",
  //     p_opacity: "",
  //     custome_col_a: "col-2",
  //     heading: "Expertise in Blockchain",
  //     text:
  //       "Our team provides extensive blockchain development consultation with smart contracts, dApps, and blockchain integration, ensuring optimal performance.  ",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why02.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_dark_cream px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-4",
  //     p_opacity: "",
  //     custome_col_a: "col-2",
  //     heading: "Security Solutions",
  //     text:
  //       " Our custom blockchain development solutions provide data reliability with decentralized platforms to safeguard transactions and protect assets from threats.",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why03.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_light_blander px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-4",
  //     p_opacity: "",
  //     custome_col_a: "col-2",
  //     heading: "Innovation ",
  //     text:
  //       "Being an outstanding USA based blockchain development firm, we deliver advanced solutions to create versatile and efficient blockchain systems.",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why04.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_light_red px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-4",
  //     p_opacity: "mb-0",
  //     custome_col_a: "col-2",
  //     heading: "Cost Efficiency",
  //     text:
  //       "We deliver consistent blockchain solutions that optimize costs without compromising quality, maximizing return on investment (RoI).",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why05.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_light_yellowgreen px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-4",
  //     p_opacity: "mb-0",
  //     custome_col_a: "col-2",
  //     heading: "Tailored Solutions",
  //     text:
  //       "Our team customizes blockchain platforms to fit your unique business needs, enhancing efficiency and aligning with specific industry trends.",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why06.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_light_sky px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-md-4",
  //     p_opacity: "mb-0",
  //     custome_col_a: "col-2",
  //     heading: "Comprehensive Approach",
  //     text:
  //       "We employ a holistic strategy in blockchain development, from thorough analysis and strategic planning to successful deployment and launch. ",
  //   },
  //   {
  //     img: "/blockchain_page/icons/why07.png",
  //     svg_cls: "d-none",
  //     add_class: "bg_light_sky px-lg-4 h-100 rounded-3",
  //     columns: "col-sm-6 col-lg-4 mb-md-4",
  //     p_opacity: "mb-0",
  //     custome_col_a: "col-2",
  //     heading: "Complete Support",
  //     text:
  //       "Our commitment extends beyond implementation, providing ongoing assistance with updates, maintenance, and proactive monitoring to augment performance.",
  //   },
  // ];

  const ClientData_aa = [
    {
      clientName: "Mae Nichols",
      text:
        "We reached LBM Solutions to create a crypto wallet with blockchain. They developed a highly secure and user-friendly blockchain wallet for us. The team’s attention to detail and technical skills resulted in a reliable product.",
    },
    {
      clientName: "Ann Lawrence",
      text:
        "We hired LBM for blockchain-based mobile app development. Their team provided an intriguing app. Their innovative design and integration ensured a smooth, secure, and user-friendly application. ",
    },
    {
      clientName: "Olivia Francis",
      text:
        "Our experience with team LBM was great. They delivered a tailored blockchain solution that integrated with our operations, enhancing security and efficiency. They offered end-to-edd solutions and stayed available even after the launch of our project.",
    },
  ];

  const ClientData_bb = [
    {
      clientName: "Naomi Chase",
      text:
        "The team at LBM Solutions was professional and supportive. They utilized an innovative approach to create an engaging and virtual world for our blockchain based metaverse platform. ",
    },
    {
      clientName: "Juliet Armstrong",
      text:
        "Hiring LBM’s team for our blockchain software was transformative for our business. Their blockchain development expertise delivered a secure and efficient platform, enhancing our operational capabilities.",
    },
    {
      clientName: "Bella Rose Gilbert",
      text:
        " One of my friends suggested LBM Solutions for blockchain development. Their developers were capable of integrating blockchain into our existing systems, and the results were remarkable. Their technical and strategic approach provided us with a secure and efficient integration.",
    },
  ];

  const Faq = [
    {
      eventKey: "0",
      header: "How much does it cost to build a blockchain platform?  ",
      body:
        "Building a blockchain platform can cost between $35,000 and $200,000. The final cost is based on various factors like platform complexity, required features, security needs, and the development team's expertise.",
    },
    {
      eventKey: "1",
      header: "How much does it cost to build a private blockchain?",
      body:
        "Creating a private blockchain costs between $20,000 and $100,000. The price varies based on the level of customization, security requirements, scalability, and the specific needs of the enterprise.",
    },
    {
      eventKey: "2",
      header: "How long does it take to build a blockchain?",
      body:
        "Developing a blockchain can take anywhere from 4 to 12 months. The timeline depends on the project's complexity, scope, specific requirements, and the experience and efficiency of the development team.",
    },
    {
      eventKey: "3",
      header: "Which programming language is used in blockchain?  ",
      body:
        "JavaScript is a major programming language used in blockchain. Moreover, Solidity for Ethereum, Python, Go, and C++ are other languages that are used to develop blockchain, depending on the blockchain platform and the specific needs of the project.",
    },
    {
      eventKey: "4",
      header: "How much does it cost to hire a blockchain developer?",
      body:
        "Hiring a blockchain developer costs between $50 and $150 per hour. The rate varies based on the developer's experience, expertise, geographic location, and the complexity of the project.",
    },
  ];

  const statsData = [
    {
      value: 10,
      label: "Years of Experience",
      icon: "/play_to_earn/icons/experience.png",
    },
    {
      value: 40,
      label: "Blockchain Platforms Delivered ",
      icon: "/blockchain_game/icons/02.png",
    },
    {
      value: 25,
      label: "Token Standards Implemented ",
      icon: "/blockchain_game/icons/03.png",
    },
    {
      value: 35,
      label: "Layer 2 Solutions Launched",
      icon: "/blockchain_game/icons/04.png",
    },
    {
      value: 47,
      label: "Smart Contracts Deployed",
      icon: "/blockchain_game/icons/05.png",
    },
  ];

  const BusinessData = {
    heading: {
      textA: "Start Your ",
      clrtext: "Blockchain Journey",
      textB: " With Us Now",
      className: "heading_h2 text-white text-start",
    },
    paragraph:
      "With you to shape a well-defined roadmap and proposal according to your business goals and needs, starting from MVP development and market-fit scalable product launch. We remain fully transparent at every stage and provide absolute clarity on investment, timelines, and deliverables.",
    subheading: "Our experts collaborate",
    lists: [
      [
        "Client-Centric Development Focus",
        "Smooth Multi-System Integration",
        "Strategic Blockchain Network Selection",
      ],
      [
        "Enterprise-Grade Security Frameworks",
        "Cross-Chain Connectivity Options",
      ],
    ],
    button: {
      name: "Request Proposal Now",
      path: "/contact",
      btnClass: "btn_cls p-2 px-3 fs-6 fw-medium",
      imgClass: "d-none",
      addClass: "d-none",
    },
    image: {
      src: "/blockchain_page/with_us.png",
      alt: "Blockchain roadmap illustration",
    },
  };

  const playToEarnCards = [
    { src: "./homeImg/002.png", alt: "Clutch" },
    { src: "./homeImg/001.png", alt: "Upwork" },
    { src: "./homeImg/003.png", alt: "GoodFirms" },
    { src: "./homeImg/004.png", alt: "DesignRush" },
  ];

  return (
    <>
      <section className="banner ">
        <div className="container">
          <div className="row flex-column-reverse flex-md-row align-items-center">
            <div className="col-md-7 mt-4 mt-md-0">
              <div className="inner_text">
                <Heading
                  textA="Custom Blockchain"
                  clrtext="Development Services"
                  textB=""
                  heading="banner_h"
                />
                <BannerText text="Leading the industry as a top custom blockchain development company, we help startups and enterprises build real-world blockchain and Web3 platforms that support long-term growth. Our experts specialize in creating smart contracts, cryptocurrency, and dApps based on business demands." />
                <div className="mt-4 mt-md-5">
                  <Commonbttn
                    btn_name="Free Demo!"
                    path="/contact"
                    commonbtn="btn_cls"
                    img_cls="d-none"
                    add_cls="d-none"
                  />
                </div>
              </div>
            </div>
            <div className="col-9 col-sm-8 col-md-5 mx-auto">
              <div className="img ">
                <Image
                  src="/blockchain_page/banner.png"
                  alt="USA based blockchain development comapny"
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
        </div>
      </section>

      <section className="pt-0">
        <Counters stats={statsData} />
      </section>

      <section className="p-0">
        <GoogleClutch
          headingText=" Online Blockchain Development Company With Real Results"
          paraText1="LBM Solutions is an outstanding custom"
          paraText="and is known for creating easy-to-use blockchain solutions. We help businesses protect their digital assets and maximize ROI."
          LinkHref="/blockchain-development-company"
          LinkData="blockchain development company"
          cards={playToEarnCards}
        />
      </section>

      <section className="crypt_wallet" ref={bottomSectionRef}>
        <div className="container">
          <div className="row ">
            <div className="col-sm-12">
              <div className="inner_text">
                <Heading_h2
                  textA="Secure  "
                  clrtext="Blockchain Development Services "
                  textB="for Business Innovation"
                  heading="heading_h2 mb-4 mb-lg-5 mb-xl-0"
                />
                <ParaText
                  f_custome=""
                  para_text1="Our blockchain development team designs and builds efficient blockchain platforms, choosing the best consensus (PoS, PoW, etc.) algorithms for optimal performance. Our solutions support secure data collection, generate revenue, and meet your business requirements."

                  // para_text=" "
                  // LinkHref="/custom-software-development-services"
                  // LinkData="software development"
                />
              </div>
            </div>
            <div className="col-sm-12  mt-4">
              <div className="row">
                <Card CardData={CardLoop} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="row flex-column-reverse flex-md-row align-items-lg-start align-items-center">
          <div className="col-md-7">
            <div className="innter_text">
              <Heading_h2
                textA="Blockchain’s Business Impact by 2030:"
                clrtext="Major Predictions"
                textB=""
                heading="heading_h2 mb-4"
              />
              <div class="d-md-flex">
                <ul class="ps-0 me-4">
                  <li class="mb-1 d-flex align-items-start">
                    <span class="common_blueclr me-1">●</span>
                    <ParaText
                      f_custome="mt-0"
                      para_text1="By 2028, the global blockchain market is projected to
                      reach $825 billion."
                    />
                  </li>
                  <li class="mb-1 d-flex align-items-start">
                    <span class="common_blueclr me-1">●</span>
                    <ParaText
                      f_custome="mt-0"
                      para_text1=" By 2030, blockchain is expected to boost global GDP by
                      $1.76 trillion."
                    />
                  </li>
                  <li class="mb-1 d-flex align-items-start">
                    <span class="common_blueclr me-1">●</span>
                    <ParaText
                      f_custome="mt-0"
                      para_text1="   By 2030, over 10% of global GDP is anticipated to be
                      stored on blockchain networks."
                    />
                  </li>
                </ul>
              </div>

              <Commonbttn
                btn_name="Request Proposal Now"
                path="/contact"
                commonbtn="btn_cls mt-0"
                img_cls="d-none"
                add_cls="d-none"
              />
            </div>
          </div>
          <div className="col-8 col-md-5 mx-auto mb-4">
            <div className="img overflow-hidden rounded-4">
              <img
                src="/blockchain_page/predictions.png"
                alt=""
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </section>

      {/* <TechSection /> */}
      {sectionsData.map((section, index) => (
        <TechSection
          key={index}
          heading={section.heading}
          paraText={section.paraText}
          imgSrc={section.imgSrc}
          imgAlt={section.imgAlt}
          paraText1={section.paraText1}
          Link_href={section.Link_href}
          Link_data={section.Link_data}
        />
      ))}

      <section className="devel_process">
        <div className="container">
          <div className="row mb-4 mb-lg-5 ">
            <div className="col-12">
              <div className="inner_text">
                <Heading_h2
                  textA="Our Structured  "
                  clrtext="Blockchain Application Development Workflow"
                  textB=""
                  heading="heading_h2 mb-0"
                />

                <ParaText
                  f_custome=""
                  para_text="Our blockchain developers understand your needs and follow a comprehensive blockchain development process from initial planning and designing to final deployment and launch, to minimize project risks and ensure future-ready products."
                />
              </div>
            </div>
          </div>
          <div className="row justify-content-between aling-items-center position-relative box_a">
            <Card CardData={DevelopmentProcess_a} status="false" />
          </div>
          <div className="row justify-content-between aling-items-center move_right  my-xl-5 position-relative box_a box_b">
            <Card CardData={DevelopmentProcess_b} status="false" />
          </div>
          <div className="row justify-content-between aling-items-center position-relative box_a box_c">
            <Card CardData={DevelopmentProcess_c} status="false" />
          </div>
        </div>
      </section>

      <section className="wallet_features">
        <div className="container">
          <div className="row  ">
            <div className="col-12 ">
              <Heading_h2
                textA="Discover Benefits of "
                clrtext="Our Blockchain Software "
                textB="Development Company"
                heading="heading_h2 mb-4 mb-lg-5 mb-xl-0 "
              />

              <ParaText
                f_custome=""
                para_text="Our custom blockchain development services include everything from initial consultation to after-launch support. We prioritize the development of blockchain projects that are scalable and perfectly aligned with your business objectives."
              />
            </div>
            <div className="col-12 mt-4">
              <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                <Row>
                  <Col sm={12}>
                    <Nav variant="pills" className="">
                      <Nav.Item>
                        <Nav.Link eventKey="first">
                          <h3>Business Features</h3>
                        </Nav.Link>
                      </Nav.Item>
                      <Nav.Item>
                        <Nav.Link eventKey="second" className="ms-3">
                          <h3> Technical Features</h3>
                        </Nav.Link>
                      </Nav.Item>
                    </Nav>
                  </Col>
                  <Col sm={12} className="mt-4">
                    <Tab.Content>
                      <Tab.Pane eventKey="first">
                        <div className="row">
                          <Card CardData={BasicFeatures} />
                        </div>
                      </Tab.Pane>
                      <Tab.Pane eventKey="second">
                        <div className="row">
                          <Card CardData={TechnicalFeatures} />
                        </div>
                      </Tab.Pane>
                    </Tab.Content>
                  </Col>
                </Row>
              </Tab.Container>
            </div>
          </div>
        </div>
      </section>

      <section className="currencyes bg-black">
        <div className="container">
          <div className="row mb-4 mb-lg-5">
            <div className="col-12">
              <div className="inner_text">
                <Heading_h2
                  textA="Tailored Solutions Backed by"
                  clrtext=" Advanced Blockchain Networks"
                  textB=""
                  heading="heading_h2 text-white"
                />

                <ParaText
                  f_custome="text-white"
                  para_text="Our skilled blockchain development team have deep expertise in Layer 2, Layer 3, and leading blockchain networks and frameworks to deliver customized solutions that boost performance, scalability, and meet evolving industry demands.  "
                />
              </div>
            </div>
          </div>

          <div className="row text-center">
            <Card CardData={technology} />
          </div>
        </div>
      </section>

      {sectionsData_a.map((section, index) => (
        <TechSection
          key={index}
          heading={section.heading}
          paraText={section.paraText}
          imgSrc={section.imgSrc}
          imgAlt={section.imgAlt}
        />
      ))}

      <section className="crafting pt-0">
        <div className="container">
          <div className="row mb-4 mb-lg-5">
            <div className="col-12">
              <div className="inner_text">
                <Heading_h2
                  textA="We Offer "
                  clrtext="Blockchain Development Services Across"
                  textB="Various Industries"
                  heading="heading_h2"
                />
                <ParaText
                  f_custome=""
                  para_text1="Our experts excel in creating custom blockchain application development solutions. We empower various businesses and firms with blockchain platforms,"
                  LinkHref="/nft-development-company"
                  LinkData=" NFT development,"
                  para_text=" and smart contracts to enhance dominance with absolute integration."
                />
              </div>
            </div>
          </div>
          <div className="row">
            <Card CardData={Crafting} />
          </div>
        </div>
      </section>

      <section className="cta position-relative pt-lg-0 py-3 mx-2 mx-lg-0 ">
        <div className="container">
          <Cta />
        </div>
      </section>

      <section className="">
        <div className="container">
          <Heading_h2
            textA="Why LBM Leads As"
            clrtext="The Top Blockchain Development Company "
            textB="In USA, Canada?"
            heading="heading_h2 mb-4 mb-lg-5"
          />
          <div className="row">
            <div className="col-6 d-none d-lg-block">
              <div className="inner_text">
                <img
                  src="/blockchain_page/lbm_leads.png"
                  className="img-fluid"
                  alt=""
                />
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="inner_text">
                <ParaText
                  f_custome=""
                  para_text="As a prestigious blockchain app development company, we offer diverse blockchain development solutions and innovative strategies. Our blockchain developers specialize in providing client-centric solutions tailored to meet unique business needs. We focus on cost-efficiency while delivering the latest technologies, including layer 1 & 2 solutions, smart contracts, and cryptocurrencies across blockchain networks. We take pride in our blockchain development team, which brings 10+ years of experience and a proven track record across numerous blockchain projects."
                />
                <ParaText
                  f_custome=""
                  para_text="Our blockchain development and consulting experts work closely with clients to develop blockchain platforms as per their requirements that drive real value, deliver higher ROI, ensure consistent business growth, and achieve measurable outcomes. Our transparent approach guarantees that when you hire blockchain developers from us, you gain access to comprehensive solutions covering every stage of the development lifecycle, from ideation to post-launch."
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <BusinessCta data={BusinessData} />

      <section className="clients">
        <div className="container">
          <div className="row">
            <div className="col-12">
              <Heading_h2
                textA="A Client's "
                clrtext="First-Hand Experience"
                textB="of Partnership"
                heading="heading_h2"
              />
              <ParaText para_text="Catering to diverse industries with our innovative blockchain development services, we delivered several blockchain projects. Their satisfaction reflects our commitment to innovation, security, and excellence. Let’s read how we transformed their businesses." />
            </div>
          </div>

          <div className="row  client_review mt-4 mt-lg-5">
            <Client ClientData_a={ClientData_aa} />
          </div>
        </div>
        <div className="row client_review justify-content-center mt-4">
          <Client ClientData_b={ClientData_bb} />
        </div>
      </section>

      <section className="faq bg-black">
        <div className="container">
          <div className="row mb-4 mb-lg-5">
            <div className="col-12">
              <Heading_h2
                textA="Frequently "
                clrtext="Asked Questions"
                textB=""
                heading="heading_h2 text-white"
              />
              <ParaText para_text="" />
            </div>
          </div>

          <Accordion accordionData={Faq} />
        </div>
      </section>
    </>
  );
};

export default CryptoTokenDevelopement;
