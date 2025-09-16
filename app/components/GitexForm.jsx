import React, { useState } from "react";
import contactNumber from "../../contactNumber.json";
import Image from "next/image";
import { Icon } from "@iconify/react";

const GitexForm = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    projectstage: "",
    gitexplan: "",
    projectimeline: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const [numberError, setNumberError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // Country code state
  const [flagsCode, setFlagsCode] = useState({
    flag: "US",
    code: "+1",
  });
  const [showFlags, setShowFlags] = useState(false);
  const [inputSearch, setInputSearch] = useState("");

  // Filter country list for dropdown search
  const contactNumberFilter = contactNumber.filter(
    (item) =>
      item.country_name.toLowerCase().includes(inputSearch.toLowerCase()) ||
      item.country_code.includes(inputSearch) ||
      (item.flag && item.flag.toLowerCase().includes(inputSearch.toLowerCase()))
  );

  // Validation function
  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.email.trim()) errors.email = "Email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email))
      errors.email = "Invalid email address";
    if (!formData.mobile.trim()) errors.mobile = "Contact number is required";
    return errors;
  };

  // Form field change handler
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFormErrors((prev) => ({ ...prev, [name]: null }));
    if (name === "mobile") setNumberError("");
  };

  // Toggle dropdown for flags
  const handleOnClick = () => {
    setShowFlags((prev) => !prev);
    setInputSearch("");
  };

  // When a country is selected from dropdown
  const handleOnClickCode = (item) => {
    setFlagsCode({ flag: item.flag, code: item.country_code });
    setShowFlags(false);
  };

  // Handle phone input change
  const handleMobileChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, mobile: value }));
    if (value.trim() === "") {
      setNumberError("Contact number is required");
    } else {
      setNumberError("");
    }
  };

  // Submit handler
  async function handleSubmit(e) {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    setSubmitting(true);

    const formBody = new URLSearchParams({
      title: "Gitex From",
      firstName: formData.name.trim(),
      lastName: "N/A",
      email: formData.email.trim(),
      phone: `${flagsCode.code} ${formData.mobile.trim()}`,
      projectStage: formData.projectstage.trim() || "N/A",
      gitexPlan: formData.gitexplan.trim() || "N/A",
      timeline: formData.projectimeline.trim() || "N/A",
    }).toString();

    const postUrl = `https://crm.lbmsolution.com/api/public/leads/11?${formBody}`;

    try {
      const res = await fetch(postUrl, { method: "POST" });
      if (!res.ok) throw new Error("Something went wrong.");
      await res.json();
      setSuccess(true);
      setFormData({
        name: "",
        email: "",
        mobile: "",
        projectstage: "",
        gitexplan: "",
        projectimeline: "",
      });
      setTimeout(() => {
        setSuccess(false);
        if (typeof onClose === "function") onClose();
      }, 2000);
    } catch (err) {
      alert(err.message || "An error occurred");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      {success ? (
        <div
          className="thank-you-message"
          style={{
            padding: "2rem",
            textAlign: "center",
            color: "green",
            fontSize: "1.25rem",
          }}
        >
          <h2>Thank you!</h2>
          <p>Your form has been submitted successfully.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <div className="row">
            {/* Name */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">Name*</label>
              <input
                type="text"
                className={`form-control ${formErrors.name ? "is-invalid" : ""}`}
                placeholder="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                disabled={submitting}
              />
            </div>

            {/* Email */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">Email Address*</label>
              <input
                type="email"
                className={`form-control ${formErrors.email ? "is-invalid" : ""}`}
                placeholder="example@mail.com"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                disabled={submitting}
              />
            </div>

            {/* Contact Number with Flag Selector */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">Contact Number*</label>
              <div className="d-flex align-items-center form-control border rounded-1 position-relative tel">
                <div>
                  <div
                    className="d-flex align-items-center pointer"
                    onClick={handleOnClick}
                    style={{ userSelect: "none" }}
                  >
                    <Image
                      className="me-2"
                      src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${flagsCode.flag}.svg`}
                      width={20}
                      height={20}
                      alt="Flag"
                    />
                    <p
                      style={{ marginBottom: "0px" }}
                      className="d-flex align-items-center text-black"
                    >
                      {flagsCode.code}{" "}
                      <Icon
                        icon="mdi:arrow-down-drop"
                        width="1.2em"
                        height="1.2em"
                        style={{ marginLeft: "4px" }}
                      />
                    </p>
                  </div>
                  {showFlags && (
                    <div
                      style={{
                        background: "white",
                        maxHeight: "300px",
                        overflowY: "scroll",
                        position: "absolute",
                        left: "0px",
                        top: "54px",
                        width: "100%",
                        padding: "10px",
                        borderRadius: ".3rem",
                        boxShadow: "0px 0px 12px 0px #0002",
                        zIndex: "99",
                      }}
                    >
                      <div
                        style={{
                          position: "sticky",
                          top: "0px",
                          background: "white",
                          zIndex: "999",
                          marginBottom: "5px",
                        }}
                      >
                        <input
                          type="text"
                          placeholder="Search"
                          onChange={(e) => setInputSearch(e.target.value)}
                          className="rounded-1 form-control"
                          value={inputSearch}
                        />
                      </div>
                      {contactNumberFilter.length === 0
                        ? "No Data Found"
                        : contactNumberFilter.map((item, i) => (
                            <div
                              key={i}
                              style={{
                                display: "flex",
                                gap: "5px",
                                alignItems: "center",
                                marginBottom: "5px",
                                marginTop: "5px",
                                padding: "10px",
                                cursor: "pointer",
                              }}
                              onClick={() => handleOnClickCode(item)}
                            >
                              <Image
                                src={`https://purecatamphetamine.github.io/country-flag-icons/3x2/${item.flag}.svg`}
                                width={20}
                                height={20}
                                alt="Flag"
                              />
                              <p className="text-black" style={{ marginBottom: "0px" }}>
                                {item.country_code} ({item.country_name})
                              </p>
                            </div>
                          ))}
                    </div>
                  )}
                </div>

                <input
                  type="text"
                  name="mobile"
                  placeholder="Enter your mobile"
                  value={formData.mobile}
                  onChange={handleMobileChange}
                  required
                  disabled={submitting}
                  className={`border-0 bg-transparent ms-2 ${
                    formErrors.mobile || numberError ? "is-invalid" : ""
                  }`}
                  style={{ flex: 1 }}
                />
              </div>
             
            </div>

            {/* Project Stage */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">Current Project Stage</label>
              <div className="select-wrapper">
                <select
                  className="form-control"
                  name="projectstage"
                  value={formData.projectstage}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="">Select Here</option>
                  <option value="Just an idea">Just an idea</option>
                  <option value="Have wireframes/mockups">Have wireframes/mockups</option>
                  <option value="Development started">Development started</option>
                  <option value="Need technical partner">Need technical partner</option>
                </select>
                <span className="select-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Gitex Plans */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">GITEX 2025 Plans</label>
              <div className="select-wrapper">
                <select
                  className="form-control"
                  name="gitexplan"
                  value={formData.gitexplan}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="">Select Here</option>
                  <option value="Confirmed attendee">Confirmed attendee</option>
                  <option value="Planning to attend">Planning to attend</option>
                  <option value="Considering attendance">Considering attendance</option>
                  <option value="Not attending but interested">Not attending but interested</option>
                </select>
                <span className="select-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>

            {/* Timeline */}
            <div className="col-md-12 mb-3">
              <label className="text-black mb-1">Timeline Urgency</label>
              <div className="select-wrapper">
                <select
                  className="form-control"
                  name="projectimeline"
                  value={formData.projectimeline}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  <option value="">Select Here</option>
                  <option value="Need prototype before GITEX">Need prototype before GITEX</option>
                  <option value="Need MVP before GITEX">Need MVP before GITEX</option>
                  <option value="Flexible timeline">Flexible timeline</option>
                  <option value="Exploring options">Exploring options</option>
                </select>
                <span className="select-icon">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="text-center">
            <button
              className="btn btn-primary fw-bold fs-6 mt-4"
              type="submit"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Book Free Call"}
            </button>
          </div>
        </form>
      )}
    </>
  );
};

export default GitexForm;
