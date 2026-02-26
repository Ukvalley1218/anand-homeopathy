import React from "react";

const TermsAndConditions = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Terms & Conditions
      </h1>

      <p className="mb-4">
        Welcome to Anand Homeopathy. By accessing or using our website and
        services, you agree to comply with and be bound by the following Terms
        and Conditions. Please read them carefully.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        1. Website Usage
      </h2>
      <p className="mb-4">
        The content provided on this website is for general informational
        purposes only. You agree to use this website for lawful purposes and in
        a manner that does not infringe the rights of others or restrict their
        use of the website.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        2. Consultation Services
      </h2>
      <p className="mb-4">
        Booking a consultation through our website does not guarantee a
        diagnosis or specific treatment outcome. All medical advice and
        treatments provided are based on professional judgment and individual
        health conditions.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        3. User Responsibilities
      </h2>
      <ul className="list-disc pl-6 mb-4">
        <li>Provide accurate and complete personal information</li>
        <li>Do not misuse the consultation booking system</li>
        <li>Do not provide false or misleading health information</li>
        <li>Maintain confidentiality of your personal data</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        4. Payments
      </h2>
      <p className="mb-4">
        Any payments made for consultation services are processed securely
        through third-party payment gateways. We are not responsible for any
        technical issues or payment failures that may occur during the
        transaction process.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        5. Intellectual Property
      </h2>
      <p className="mb-4">
        All content, including text, graphics, logos, and website design, is
        the property of Anand Homeopathy and may not be reproduced or used
        without prior permission.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        6. Limitation of Liability
      </h2>
      <p className="mb-4">
        Anand Homeopathy shall not be held liable for any direct, indirect, or
        consequential loss or damage arising from the use of this website or
        consultation services.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        7. Changes to Terms
      </h2>
      <p className="mb-4">
        We reserve the right to update or modify these Terms and Conditions at
        any time without prior notice. Continued use of the website constitutes
        acceptance of the revised terms.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        8. Contact Information
      </h2>
      <p className="mb-4">
        If you have any questions regarding these Terms and Conditions, please
        contact us through the details provided on our website.
      </p>

      <p className="mt-6 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default TermsAndConditions;