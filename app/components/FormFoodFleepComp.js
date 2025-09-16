import { useState } from "react";
import { useRouter } from "next/navigation"; // ✅ Correct for App Router

const FormFoodFleepComp = ({ bttn_cls, cols_cls, set_cls, fields = [], showLabels = false, labelText = {}, onClose }) => {
  const router = useRouter(); // ✅ Works properly now

  // ✅ Single form state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    countryCode: "+1", // default USA
    phone: "",
    requirement: "",
  });

  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  // ✅ Validation function
  const validateForm = () => {
    const errors = {};
    if (fields.includes("firstName") && !formData.firstName.trim())
      errors.firstName = "First name is required";
    if (fields.includes("lastName") && !formData.lastName.trim())
      errors.lastName = "Last name is required";
    if (fields.includes("email") && !formData.email.trim())
      errors.email = "Email is required";
    if (fields.includes("phone") && !formData.phone.trim())
      errors.phone = "Phone number is required";
    return errors;
  };

  // ✅ Handle Input Change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ Submit Handler (CRM API)
  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitting(true);

    const fullPhone = `${formData.countryCode} ${formData.phone}`;

    // Prepare API body
    const formBody = new URLSearchParams({
      title: "FoodFleet Landing Page",
      firstName: formData.firstName.trim() || "N/A",
      lastName: formData.lastName.trim() || "N/A",
      email: formData.email.trim(),
      phone: fullPhone,
      requirement: formData.requirement.trim() || "N/A",
    }).toString();

    const postUrl = `https://crm.lbmsolution.com/api/public/leads/11?${formBody}`;

    try {
      const res = await fetch(postUrl, { method: "POST" });
      if (!res.ok) throw new Error("Failed to submit form");

      await res.json();

      // ✅ Redirect user to thank-you page
      router.push("/thank-you");
      
      setSuccess(true);

      // Reset Form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        countryCode: "+1",
        phone: "",
        requirement: "",
      });

      // Close modal after success
      setTimeout(() => {
        setSuccess(false);
        if (onClose) onClose();
      }, 2000);
    } catch (err) {
      alert(err.message || "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="food_fleet_comp" onSubmit={handleSubmit}>
      <div className={`${set_cls} row g-3 mb_5`}>
        {/* First Name */}
        {fields.includes("firstName") && (
          <div className={`${cols_cls} col-12`}>
            {showLabels && <label className="text-white mb-3">{labelText.firstName || "First Name"}</label>}
            <input
              type="text"
              name="firstName"
              className="form-control form-control-lg text-white input"
              placeholder="FIRST NAME"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
            {formErrors.firstName && <p className="text-danger mt-1">{formErrors.firstName}</p>}
          </div>
        )}

        {/* Last Name */}
        {fields.includes("lastName") && (
          <div className="col-12 col-sm-6">
            {showLabels && <label className="text-white mb-3">{labelText.lastName || "Last Name"}</label>}
            <input
              type="text"
              name="lastName"
              className="form-control form-control-lg text-white input"
              placeholder="LAST NAME"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
            {formErrors.lastName && <p className="text-danger mt-1">{formErrors.lastName}</p>}
          </div>
        )}
      </div>

      {/* Email */}
      {fields.includes("email") && (
        <div className="mb_5">
          {showLabels && <label className="text-white mb-3">{labelText.email || "Email"}</label>}
          <input
            type="email"
            name="email"
            className="form-control form-control-lg text-white input"
            placeholder="EMAIL ADDRESS"
            value={formData.email}
            onChange={handleChange}
            required
          />
          {formErrors.email && <p className="text-danger mt-1">{formErrors.email}</p>}
        </div>
      )}

      {/* Phone with Country Code */}
      {fields.includes("phone") && (
        <div className="mb_5">
          {showLabels && <label className="text-white mb-3">{labelText.phone || "Phone Number"}</label>}
          <div className="d-flex align-items-center gap-2 input border custome_input">
            {/* Country Code Select */}
            <select
              name="countryCode"
              value={formData.countryCode}
              onChange={handleChange}
              className="form-select bg-transparent text-white border-0 shadow-none"
              style={{ width: "90px" }}
            >
              <option value="+1">🇺🇸 +1</option>
              <option value="+91">🇮🇳 +91</option>
              <option value="+44">🇬🇧 +44</option>
              <option value="+61">🇦🇺 +61</option>
            </select>

            {/* Phone Input */}
            <input
              type="text"
              name="phone"
              placeholder="PHONE NUMBER"
              value={formData.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "").slice(0, 10); // only numbers
                setFormData((prev) => ({ ...prev, phone: value }));
              }}
              className="form-control bg-transparent border-0 text-white shadow-none"
              required
            />
          </div>
          {formErrors.phone && <p className="text-danger mt-1">{formErrors.phone}</p>}
        </div>
      )}

      {/* Message */}
      {fields.includes("message") && (
        <div className="mb_5">
          {showLabels && <label className="text-white mb-3">{labelText.message || "Message"}</label>}
          <textarea
            name="requirement"
            className="form-control form-control-lg text-white"
            rows="4"
            placeholder="MESSAGE"
            value={formData.requirement}
            onChange={handleChange}
          ></textarea>
        </div>
      )}

      {/* Success Message */}
      {success && <p className="text-success text-center">✅ Details submitted successfully!</p>}

      {/* Submit Button */}
      <button
        type="submit"
        className={`${bttn_cls} btn w-100 fw-bold text-black mt-4`}
        style={{ backgroundColor: "#FFCB40" }}
        disabled={submitting}
      >
        {submitting ? "Submitting..." : "LET'S CONNECT"}
      </button>
    </form>
  );
};

export default FormFoodFleepComp;
