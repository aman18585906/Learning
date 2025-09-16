"use client";
import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

// Diverse Job Templates
const jobTemplates = [
  {
    image: "figma", 
    title: "Frontend Developer",
    location: "Bangalore, India",
    salary: "40K - 50K",
    experience: "2 Years minimum",
    type: "Full Time",
    isUrgent: false,
    skills: ["react", "javascript", "css"],
    role: "frontend-developer",
    experienceLevel: "1-3",
    content: {
      overview:
        "We are seeking a Senior UX Designer with a strong user-centered mindset to lead and craft exceptional digital experiences. You will be responsible for the full UX design process—research, ideation, wireframing, prototyping, and user testing—while working closely with product managers, engineers, and fellow designers. Your work will directly impact the usability and success of our products.",
      responsibilities: [
        "Lead UX design efforts across multiple digital products and platforms.",
        "Collaborate with cross-functional teams to define user problems and create intuitive solutions.",
        "Conduct user research, usability testing, and heuristic evaluations to inform design decisions.",
        "Create wireframes, user flows, journey maps, and high-fidelity prototypes.",
        "Ensure consistency in design language across all platforms through design systems and documentation.",
        "Advocate for accessibility and usability best practices.",
        "Mentor junior designers and help maintain a strong, user-focused design culture.",
        "Work with developers to ensure accurate implementation of design specs.",
        "Present and articulate design decisions to stakeholders clearly and confidently.",
      ],
      qualifications: [
        "Bachelor’s or Master’s degree in Design, HCI, Psychology, or related field.",
        "4+ years of experience as a UX Designer (with a strong portfolio).",
        "Expertise in design tools such as Figma, Sketch, Adobe XD, or similar.",
        "Deep understanding of UX principles, interaction design, and user research methods.",
        "Strong communication, collaboration, and problem-solving skills.",
      ],
      offers: [
        "Competitive salary and benefits.",
        "Flexible working hours and remote options.",
        "A creative and inclusive work environment.",
        "Opportunities for growth and learning.",
      ],
      conclusion:
        "Join us to shape impactful user experiences and drive product success through design.",
    },
  },
  {
    image: "figma", 
    title: "Backend Developer",
    location: "Hyderabad, India",
    salary: "45K - 55K",
    experience: "3 Years minimum",
    type: "Full Time",
    isUrgent: true,
    skills: ["nodejs", "express", "mongodb"],
    role: "backend-developer",
    experienceLevel: "3-5",
    content: {
      overview:
        "Seeking a Backend Developer experienced in Node.js and databases.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Work on scalable APIs and microservices.",
    },
  },
  {
    image: "figma", 
    title: "Marketing Specialist",
    location: "Delhi, India",
    salary: "25K - 35K",
    experience: "2 Years minimum",
    type: "Part Time",
    isUrgent: false,
    skills: ["seo", "content", "analytics"],
    role: "marketing-specialist",
    experienceLevel: "1-3",
    content: {
      overview: "Join our marketing team to drive campaigns and growth.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Create impact through strategic content and insights.",
    },
  },
  {
    image: "figma", 
    title: "UI/UX Designer",
    location: "Remote",
    salary: "30K - 40K",
    experience: "1 Year minimum",
    type: "Remote",
    isUrgent: false,
    skills: ["figma", "adobe-xd", "prototyping"],
    role: "ui-ux-designer",
    experienceLevel: "0-1",
    content: {
      overview:
        "We're hiring a UI/UX Designer who is passionate about intuitive design.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Design experiences that delight our users.",
    },
  },
  {
      image: "figma", 
    title: "Data Analyst",
    location: "Chandigarh, India",
    salary: "35K - 45K",
    experience: "3 Years minimum",
    type: "Full Time",
    isUrgent: false,
    skills: ["python", "excel", "data-visualization"],
    role: "data-analyst",
    experienceLevel: "3-5",
    content: {
      overview: "Looking for a Data Analyst to help interpret large datasets.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Uncover insights that drive better decisions.",
    },
  },
  {
    image: "figma", 
    title: "AI Research Intern",
    location: "Pune, India",
    salary: "10K - 15K",
    experience: "Fresher",
    type: "Internship",
    isUrgent: false,
    skills: ["python", "ml", "pytorch"],
    role: "ai-intern",
    experienceLevel: "fresher",
    content: {
      overview:
        "Join our AI lab as an intern and explore cutting-edge technologies.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Great opportunity to learn from top AI mentors.",
    },
  },
  {
     image: "figma", 
    title: "Product Manager",
    location: "Mumbai, India",
    salary: "60K - 70K",
    experience: "5 Years minimum",
    type: "Full Time",
    isUrgent: false,
    skills: ["agile", "roadmapping", "communication"],
    role: "product-manager",
    experienceLevel: "more-than-5",
    content: {
      overview:
        "Lead the roadmap and execution of innovative digital products.",
      responsibilities: [],
      qualifications: [],
      offers: [],
      conclusion: "Shape the future of our product portfolio.",
    },
  },
];

// Generate unique job data
const jobsData = jobTemplates.map((job, index) => ({
  ...job,
  id: `${job.role}-${index + 1}`,
}));

export default function JobsComponent() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredJobs, setFilteredJobs] = useState(jobsData);
  const [showFilter, setShowFilter] = useState(false);
  const [currentPage, setCurrentPage] = useState("jobs");
  const [currentJob, setCurrentJob] = useState(jobsData[0]);

  const [selectedRoles, setSelectedRoles] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);
  const [selectedEducation, setSelectedEducation] = useState([]);
  const [selectedExperience, setSelectedExperience] = useState([]);

  const handleCheckboxChange = (value, setState) => (e) => {
    const checked = e.target.checked;
    setState((prev) =>
      checked ? [...prev, value] : prev.filter((v) => v !== value)
    );
  };

  const resetFilters = () => {
    setSelectedRoles([]);
    setSelectedSkills([]);
    setSelectedEducation([]);
    setSelectedExperience([]);
    setSearchTerm("");
  };

  useEffect(() => {
    const term = searchTerm.toLowerCase();

    const filtered = jobsData.filter((job) => {
      const matchesSearch =
        job.title.toLowerCase().includes(term) ||
        job.location.toLowerCase().includes(term) ||
        job.skills.some((skill) => skill.toLowerCase().includes(term));

      const matchesRole =
        selectedRoles.length === 0 || selectedRoles.includes(job.role);
      const matchesSkills =
        selectedSkills.length === 0 ||
        selectedSkills.some((skill) =>
          job.skills.map((s) => s.toLowerCase()).includes(skill)
        );
      const matchesExperience =
        selectedExperience.length === 0 ||
        selectedExperience.includes(job.experienceLevel);

      return matchesSearch && matchesRole && matchesSkills && matchesExperience;
    });

    setFilteredJobs(filtered);
  }, [searchTerm, selectedRoles, selectedSkills, selectedExperience]);

  const handleSearch = (e) => setSearchTerm(e.target.value);
  const selectJob = (job) => {
    setCurrentJob(job);
    setCurrentPage("description");
    window.scrollTo(0, 0);
  };

  const goBack = () => {
    setCurrentJob(null);
    setCurrentPage("jobs");
  };

  const applyForJob = () => {
    setCurrentPage("form");
    window.scrollTo(0, 0);
  };

  const submitApplication = (e) => {
    e.preventDefault();
    alert("Application submitted successfully!");
    setSearchTerm("");
    setCurrentJob(null);
    setCurrentPage("jobs");
  };

  const renderFilters = () => (
    <div className="filter-group py-3">
      <div className="filter_bar d-flex align-items-center justify-content-between px-2 px-xl-3 mb-3">
        <p className="fs_14 m-0 onest_rg" style={{ color: "#626262" }}>
          <Icon icon="mdi:location" width="20" height="20" />
          <span className="text-decoration-underline"> Mohali</span>
        </p>
        {/* <p className="fs_14 m-0 fw-semibold">Filter</p> */}
        <p className="fs_12 mb-0" onClick={resetFilters}>
          <Icon icon="material-symbols:refresh" width="16" /> Reset
        </p>
      </div>

      <div className="filter-section px-2 px-xl-3 py-2">
        <p className="title">Job Role</p>
        <div className="search-input mb-2 d-flex align-items-center">
          <Icon
            icon="material-symbols:search-rounded"
            width="18"
            style={{ color: "#626262" }}
          />
          <input type="text" placeholder="Search Role here..." />
        </div>
        {[
          "Frontend Developer",
          "Backend Developer",
          "Marketing Specialist",
          "UI/UX Designer",
          "Data Analyst",
          "AI Intern",
          "Product Manager",
        ].map((role) => {
          const value = role.toLowerCase().replace(/\s+/g, "-");
          return (
            <label key={role} className="filter-option">
              <input
                type="checkbox"
                value={value}
                checked={selectedRoles.includes(value)}
                onChange={handleCheckboxChange(value, setSelectedRoles)}
              />
              <span>{role}</span>
            </label>
          );
        })}
      </div>

      <div className="filter-section px-2 px-xl-3 py-2">
        <p className="title">Skills / Technologies</p>
        <div className="search-input mb-2 d-flex align-items-center">
          <Icon
            icon="material-symbols:search-rounded"
            width="18"
            style={{ color: "#626262" }}
          />
          <input type="text" placeholder="Search Skills here..." />
        </div>
        {[
          "React",
          "NodeJS",
          "Python",
          "Figma",
          "Marketing",
          "MongoDB",
          "ML",
        ].map((skill) => (
          <label key={skill} className="filter-option">
            <input
              type="checkbox"
              value={skill.toLowerCase()}
              checked={selectedSkills.includes(skill.toLowerCase())}
              onChange={handleCheckboxChange(
                skill.toLowerCase(),
                setSelectedSkills
              )}
            />
            <span>{skill}</span>
          </label>
        ))}
      </div>

      <div className="filter-section px-2 px-xl-3 py-2">
        <p className="title">Experience Level</p>
        <div className="search-input mb-2 d-flex align-items-center">
          <Icon
            icon="material-symbols:search-rounded"
            width="18"
            style={{ color: "#626262" }}
          />
          <input type="text" placeholder="Search Experience here..." />
        </div>
        {["0-1", "1-3", "3-5", "more-than-5", "fresher"].map((exp) => (
          <label key={exp} className="filter-option">
            <input
              type="checkbox"
              value={exp}
              checked={selectedExperience.includes(exp)}
              onChange={handleCheckboxChange(exp, setSelectedExperience)}
            />
            <span>{exp.replace(/-/g, " ")}</span>
          </label>
        ))}
      </div>
    </div>
  );

  return (
    <div className="Job_portal jobs-container">
      <div className="first_page">
        {currentPage === "jobs" && (
          <div id="jobs-page" className="active">
            <section className="hero_banner">
              <div className="container">
                <div className="row align-items-center flex-column-reverse flex-md-row text-center">
                  <div className="col-12">
                    <div className="inner_text text-center ">
                      <h1 className="text-center">
                        Innovation Collaborate Grow{" "}
                        <br className="d-none d-sm-block" />
                        Join The{" "}
                        <span className="common_blueclr">LBM Solutions</span>
                      </h1>
                      <button
                        id="apply-for-position"
                        onClick={applyForJob}
                        className="buttton mt-4"
                      >
                        Apply Now for this Job
                      </button>
                    </div>
                  </div>
                  <div className="col-8 col-sm-7 col-md-4 col-xxl-5 mx-auto d-none">
                    <img
                      src="/career/banner.png"
                      alt=""
                      className="img-fluid"
                    />
                  </div>
                </div>
              </div>
            </section>

            <div className="container mt-5">
              <div className="row align-items-center ">
                <div className="col-md-7 text-center text-md-start">
                  <h3 className="mb-md-0">Our Current Open Positions</h3>
                </div>
                <div className="col-md-5 mx-auto mt-4 mt-md-0">
                  <div className="d-flex justify-content-between">
                    <div className="search-inpt d-flex align-items-center w-100">
                      <Icon
                        icon="material-symbols:search-rounded"
                        style={{ color: "#626262" }}
                      />
                      <input
                        id="job-search"
                        type="text"
                        placeholder="Job title, keyword...."
                        value={searchTerm}
                        onChange={handleSearch}
                        className="w-100 border-0"
                      />
                    </div>
                    <button
                      className="border-0 bg-transparent d-md-none"
                      onClick={() => setShowFilter(true)}
                    >
                      <Icon
                        icon="cil:filter"
                        width="40"
                        height="40"
                        className="p-2 rounded-2"
                        style={{ color: "#017bec", backgroundColor: "#e1effe" }}
                      />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="container mt-4 mb-5 my-md-5">
              <div className="row">
                <div className="col-md-3 mb-4 mb-md-0 d-none d-md-block">
                  <div className="filter-sidebar">{renderFilters()}</div>
                </div>
                {showFilter && (
                  <div className="filter-sidebar open d-md-none">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="m-0">Filters</h5>
                      <button
                        className="btn-close"
                        onClick={() => setShowFilter(false)}
                      />
                    </div>
                    {renderFilters()}
                  </div>
                )}

                <div className="col-md-9">
                  <div className="jobs-list">
                    {filteredJobs.length > 0 ? (
                      filteredJobs.map((job) => (
                        <div
                          key={job.id}
                          className={`job-card d-lg-flex ${
                            job.isUrgent ? "urgent" : ""
                          }`}
                          onClick={() => selectJob(job)}
                        >
                          <div className="job-info">
                            <div className="d-lg-flex align-items-center gap-3 gap-xxl-4">
                              <div style={{ width: "72px" }}>
                                <img
                                  src={`/career/${
                                    currentJob.image || "default"
                                  }.png`}
                                  alt="Company Logo"
                                  className="img-fluid"
                                />
                              </div>
                              <div className="d-flex flex-column gap-3">
                                <div className="d-flex align-items-center mt-3 mt-lg-0">
                                  <p className="fw-normal m-0 set_title">
                                    {job.title}
                                  </p>
                                  <div className="job-badges ms-3 onest_rg">
                                    <span className="badge full-time">
                                      {job.type}
                                    </span>
                                    {job.isUrgent && (
                                      <span className="badge urgent-hiring">
                                        Urgent Hiring
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <div className="job-meta flex-colum flex-sm-row">
                                  <span>
                                    <img
                                      src="/career/location.png"
                                      alt="Location"
                                    />{" "}
                                    {job.location}
                                  </span>
                                  <span>
                                    <img
                                      src="/career/currency.png"
                                      alt="Salary"
                                    />{" "}
                                    {job.salary}
                                  </span>
                                  <span>
                                    <img
                                      src="/career/time.png"
                                      alt="Experience"
                                    />{" "}
                                    {job.experience}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                          <button className="job-details-btn mt-4 mt-lg-0">
                            Job Details ⟶
                          </button>
                        </div>
                      ))
                    ) : (
                      <p>No jobs found matching your filters.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="second_page position-relative ">
        <div className="max-w-3xl mx-auto p-6 font-sans ">
          {currentPage === "description" && currentJob && (
            <>
              <div className="set_bg">
                <img
                  src="/career/abs_banner.jpg"
                  alt=""
                  className="img-fluid position-absolute top-0 left-0 "
                />
              </div>
              <div className="container">
                <div
                  id="description-page"
                  className="active  position-relative"
                >
                  <button
                    onClick={goBack}
                    className="common_blueclr bg-transparent border-0"
                  >
                    ⟵ Back to Jobs
                  </button>

                  <div className="row align-items-center align-items-lg-end justify-content-between py-6 mt-5 pt-xxl-4">
                    <div className="col-lg-8">
                      <div className="d-xl-flex align-items-center align-items-lg-end gap-3 gap-lg-4">
                        <div className="figam_logo">
                          <img
                            src={`/career/${currentJob.image || "default"}.png`}
                            alt="Company Logo"
                            className="img-fluid"
                          />
                        </div>
                        <div className="d-flex flex-column gap-3  my-4 my-xl-0 ">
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
                                src="/career/location.png"
                                alt="Location icon"
                                className="img-fluid"
                              />{" "}
                              {currentJob.location}
                            </span>
                            <span>
                              <img
                                src="/career/currency.png"
                                alt="Currency icon"
                                className="img-fluid"
                              />{" "}
                              {currentJob.salary}
                            </span>
                            <span>
                              <img
                                src="/career/time.png"
                                alt="Time icon"
                                className="img-fluid"
                              />{" "}
                              {currentJob.experience}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* add the button applay for job */}
                    <div className="col-lg-4 text-lg-end">
                      <div className="pb-lg-5 ">
                        <button
                          id="apply-for-position"
                          onClick={applyForJob}
                          className="button"
                        >
                          Apply Now for this Job
                        </button>
                        {/* <button
                          id="apply-for-position"
                          onClick={applyForJob}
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
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              stroke-width="4"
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
                        </button> */}
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    {currentJob.content.overview && (
                      <div className="mb-4 my-5">
                        <h3 className=" mb-3">Job Overview</h3>
                        <p className="lh-lg m-0">
                          {currentJob.content.overview}
                        </p>
                      </div>
                    )}

                    <div className="border border-2 border-b-0 my-4  border-bottom-0 border-light"></div>
                    {[
                      {
                        label: "Key Responsibilities",
                        key: "responsibilities",
                      },
                      { label: "Qualifications", key: "qualifications" },
                      { label: "What We Offer", key: "offers" },
                    ].map(({ label, key }) => (
                      <div key={label}>
                        <h3 className="mb-3">{label}</h3>
                        <ul className="d-flex flex-column gap-3 list-disc p-0 ps-md-2">
                          {Array.isArray(currentJob.content[key]) &&
                          currentJob.content[key].length > 0 ? (
                            currentJob.content[key].map((item, index) => (
                              <li
                                key={index}
                                className="d-flex align-items-lg-center"
                              >
                                <span className="dot me-1">●</span> {item}
                              </li>
                            ))
                          ) : (
                            <li>Not specified</li>
                          )}
                        </ul>
                      </div>
                    ))}

                    <div className="border border-2 border-b-0 my-4  border-bottom-0 border-light"></div>
                    {currentJob.content.conclusion && (
                      <p className="fw-bold text-black fs-5">
                        {currentJob.content.conclusion}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="second_page second_last position-relative mb-5">
        {currentPage === "form" && currentJob && (
          <>
            <div className="set_bg">
              <img
                src="/career/abs_banner.jpg"
                alt=""
                className="img-fluid position-absolute top-0 left-0 "
              />
            </div>

            <div className="container position-relative">
              <div id="form-page" className="active">
                <button
                  onClick={() => setCurrentPage("description")}
                  className="common_blueclr bg-transparent border-0"
                >
                  ⟵ Back to Jobs
                </button>
                <div className="row align-items-center align-items-lg-end justify-content-between py-6 mt-5 pt-xxl-4">
                  <div className="col-12">
                    <div className="d-md-flex align-items-center align-items-lg-end gap-4">
                      <div className="figam_logo">
                        <img
                          src={`/career/${currentJob.image || "default"}.png`}
                          alt="Company Logo"
                          className="img-fluid"
                        />
                      </div>
                      <div className="d-flex flex-column gap-3 my-4 my-xl-0">
                        <div className="d-flex align-items-center ">
                          <h2 className=" fw-bold m-0">{currentJob.title}</h2>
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
                              src="/career/location.png"
                              alt=""
                              className="img-fluid"
                            />{" "}
                            {currentJob.location}
                          </span>
                          <span>
                            <img
                              src="/career/currency.png"
                              alt=""
                              className="img-fluid"
                            />{" "}
                            {currentJob.salary}
                          </span>
                          <span>
                            <img
                              src="/career/time.png"
                              alt=""
                              className="img-fluid"
                            />
                            {currentJob.experience}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-lg-4">
                  <h3 className="my-4 my-xl-5">
                    Fill This Form to Apply
                    {/* <span id="applying-position">{currentJob.title}</span> */}
                  </h3>
                  <form id="application-form" onSubmit={submitApplication}>
                    <div className="row">
                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>First Name</label>
                        <input
                          type="text"
                          placeholder="Enter First Name"
                          name="firstname"
                          required
                          className="input"
                        />
                      </div>
                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>Last Name</label>
                        <input
                          type="text"
                          placeholder="Enter Last Name"
                          name="lastname"
                          required
                          className="input"
                        />
                      </div>

                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>Email</label>
                        <input
                          type="text"
                          placeholder="Enter Email Address "
                          name="email"
                          required
                          className="input"
                        />
                      </div>

                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>Phone Number</label>
                        <input
                          type="number"
                          placeholder="Enter Phone number "
                          name="number"
                          required
                          className="input"
                        />
                      </div>

                      <div className="col-6 mb-3 mb-md-4">
                        {/* <label>Experience (in Years)</label> */}
                        <label> Select your experience level</label>

                        <label
                          htmlFor="experience"
                          className="form-label"
                        ></label>
                        <select
                          name="experience"
                          id="experience"
                          className="w-100 bg-transparent"
                        >
                          <option value="fresher">Fresher</option>
                          <option value="1-2">1 - 2 years</option>
                          <option value="3-4">2 - 3 years</option>
                          <option value="3-4">3 - 4 years</option>
                          <option value="3-4">4 - 5 years</option>
                          <option value="5+">more-than-5</option>
                        </select>
                      </div>

                      <div className="col-6 mb-3 mb-md-4">
                        <label> Notice period</label>

                        <select
                          id="noticePeriod"
                          name="noticePeriod"
                          className="w-100 bg-transparent"
                        >
                          <option value="immediate">Immediate Joiner</option>
                          <option value="15">15 Days</option>
                          <option value="30">30 Days</option>
                          <option value="60">60 Days</option>
                          <option value="90">90 Days</option>
                        </select>
                      </div>

                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>Current Salary</label>
                        <input
                          type="number"
                          placeholder="Enter current salary"
                          name="sallery"
                          required
                          className="input"
                        />
                      </div>
                      <div className="col-md-6 mb-3 mb-md-4">
                        <label>Expected Salary</label>
                        <input
                          type="number"
                          placeholder="Enter expected salary"
                          name="sallery"
                          required
                          className="input"
                        />
                      </div>

                      {/* Resume Upload Section */}
                      <div className="">
                        <div className="row">
                          <div className="col-6">
                            <label>Resume</label>
                          </div>
                          <div className="col-6 text-md-end">
                            <small>.doc, .docx, .pdf</small>
                          </div>
                          <div className="col-12">
                            <div className="brows_file d-flex align-items-center justify-content-center">
                              <div className="d-flex align-items-center justify-content-center brow_view position-relative">
                                <p>Upload Resume</p>
                                <input type="file" className="opacity-0" />
                              </div>
                            </div>
                          </div>
                          <div className="col-12">
                            <p className="d-flex align-items-center text-black mt-4 ">
                              <input
                                type="checkbox"
                                className="checkbox me-2 "
                              />
                              By submitting this application, you consent to
                              being contacted via email, phone, or text message
                              regarding your candidacy and future opportunities
                              at LBM Solutions.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="col  text-center text-md-start">
                        {" "}
                        <button
                          type="submit"
                          className="inline-block  text-white border-0 data_submit semib_bold mt-4 mt-lg-5"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
