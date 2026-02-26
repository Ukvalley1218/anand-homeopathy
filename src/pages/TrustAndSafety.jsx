import React from "react";

const TrustAndSafety = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Trust & Safety
      </h1>

      <p className="mb-4">
        At Anand Homeopathy, your privacy, safety, and well-being are our
        highest priorities. We are committed to maintaining the confidentiality
        and security of all personal and health-related information shared with
        us through our website or consultation services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        1. Patient Confidentiality
      </h2>
      <p className="mb-4">
        All information shared by you, including personal details and
        consultation-related health information, is treated with strict
        confidentiality and used only for providing appropriate homeopathic
        consultation and services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        2. Secure Data Handling
      </h2>
      <p className="mb-4">
        We implement reasonable administrative and technical measures to
        safeguard your information from unauthorized access, misuse, or
        disclosure.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        3. Professional Consultation
      </h2>
      <p className="mb-4">
        All consultations provided by Anand Homeopathy are conducted with
        professional care and are based on the information voluntarily provided
        by the patient.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        4. Transparency
      </h2>
      <p className="mb-4">
        We are committed to being transparent about how your information is
        collected and used. Your data will never be sold or shared with third
        parties for marketing purposes.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        5. Website Security
      </h2>
      <p className="mb-4">
        Our website follows standard security practices to ensure that all data
        submitted through forms is handled securely.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        6. Responsible Use
      </h2>
      <p className="mb-4">
        Patients are encouraged to provide accurate information to ensure that
        consultations are conducted effectively and safely.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        7. Contact Us
      </h2>
      <p className="mb-4">
        If you have any concerns regarding your safety or data privacy, please
        contact us using the information available on our website.
      </p>

      <p className="mt-6 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default TrustAndSafety;