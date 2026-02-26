import { useState } from "react";
import { useLeadModal } from "../../context/LeadModalContext";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
const LeadModalForm = () => {
  const { isOpen, closeModal } = useLeadModal();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // remove after  checkout implemented

  const [form, setForm] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });

    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Full name is required";
    }

    const mobileRegex = /^[0-9]{10}$/;
    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!mobileRegex.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.city.trim()) {
      newErrors.city = "City is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await fetch(
        "https://backendanand.valleyhoster.com/api/storeLead",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: form.name,
            phone_code: "91",
            mobile: form.mobile,
            email: form.email,
            city: form.city,
          }),
        },
      );

      const result = await response.json();

      console.log("Lead API Response:", result);

      if (result.success) {
        // Navigate to Checkout

        {
          /** 
        // Lead stored successfully
        closeModal();

        // Passing lead data to checkout page
        navigate("/checkout", {
          state: {
            ...form,
            lead_id: result.lead_id,
            booking_code: result.booking_code,
          },
        });
        */
        }

        // Simple checkout flow ------------ remove after checkout implementation

        setShowSuccess(true);

        setForm({
          name: "",
          mobile: "",
          email: "",
          city: "",
        });

        setTimeout(() => {
          setShowSuccess(false);
          closeModal();
        }, 4000);
      } else {
        alert(result.message || "Lead submission failed");
      }
    } catch (error) {
      console.error("API ERROR:", error);
      alert("Server not responding");
    }

    setLoading(false);
  };

  return (
    // ----------- RESPONSIVE OVERLAY -----------
    <div className="fixed inset-0 bg-black/40 z-50 flex items-start sm:items-center justify-center p-3 sm:p-6 md:p-8 overflow-y-auto">
      {/* ----------- MODAL BOX ----------- */}
      <div className="relative w-full max-w-[90%] sm:max-w-md md:max-w-lg bg-white rounded-2xl pt-14 pb-6 sm:pb-8 px-4 sm:px-6 md:px-8 shadow-xl my-auto">
        {/* CLOSE BUTTON */}
        <button
          onClick={closeModal}
          className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-[#1E4E8C] flex items-center justify-center hover:bg-[#7e93af]/10 transition cursor-pointer active:scale-98"
        >
          <X className="text-[#1E4E8C]" size={18} />
        </button>

        {/* ----------- SCROLLABLE FORM ----------- */}

        {/** After checkout implementation - remove from here  */}
        {showSuccess ? (
          <div className="text-center py-10">
            <div className="text-green-600 text-5xl mb-4">✔</div>
            <h2 className="text-xl font-semibold mb-2">Thank You!</h2>
            <p className="text-gray-600">
              Your details have been submitted successfully. Our team will
              contact you shortly.
            </p>
          </div>
        ) : (   // till here 
          <form
            onSubmit={handleSubmit}
            className="max-h-[80vh] overflow-y-auto pr-1"
          >
            {/* FULL NAME */}
            <div className="mb-4 sm:mb-5">
              <label className="block text-[15px] sm:text-[16px] font-medium mb-2">
                Full Name *
              </label>
              <input
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.name ? "border-red-500" : "border-gray-300"
                } bg-white px-4 py-3 sm:px-5 sm:py-3.5 outline-none `}
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name}</p>
              )}
            </div>

            {/* MOBILE */}
            <div className="mb-4 sm:mb-5">
              <label className="block text-[15px] sm:text-[16px] font-medium mb-2">
                Mobile Number *
              </label>
              <input
                name="mobile"
                type="tel"
                maxLength="10"
                placeholder="10-digit mobile number"
                value={form.mobile}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.mobile ? "border-red-500" : "border-gray-300"
                } bg-white px-4 py-3 sm:px-5 sm:py-3.5 outline-none `}
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm mt-1">{errors.mobile}</p>
              )}
            </div>

            {/* EMAIL */}
            <div className="mb-4 sm:mb-5">
              <label className="block text-[15px] sm:text-[16px] font-medium mb-2">
                Email Address *
              </label>
              <input
                name="email"
                type="email"
                placeholder="your.email@example.com"
                value={form.email}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.email ? "border-red-500" : "border-gray-300"
                } bg-white px-4 py-3 sm:px-5 sm:py-3.5 outline-none `}
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email}</p>
              )}
            </div>

            {/* CITY */}
            <div className="mb-6 sm:mb-7">
              <label className="block text-[15px] sm:text-[16px] font-medium mb-2">
                City (India) *
              </label>
              <input
                name="city"
                type="text"
                placeholder="Enter your city"
                value={form.city}
                onChange={handleChange}
                className={`w-full rounded-xl border ${
                  errors.city ? "border-red-500" : "border-gray-300"
                } bg-white px-4 py-3 sm:px-5 sm:py-3.5 outline-none `}
              />
              {errors.city && (
                <p className="text-red-500 text-sm mt-1">{errors.city}</p>
              )}
            </div>

            {/* SUBMIT BUTTON */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#123E7C] text-white py-3 sm:py-4 rounded-xl sm:rounded-full text-[14px] sm:text-[16px] font-semibold shadow-md hover:bg-[#0e3363] transition disabled:opacity-60 cursor-pointer active:scale-98"
            >
              {loading ? "Submitting..." : "Next"}
            </button>
          </form>
        )} {/** remove after checkout implementation  */}
      </div>
    </div>
  );
};

export default LeadModalForm;
