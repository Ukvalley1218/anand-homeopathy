import React from "react";

const PrivacyPolicy = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 text-gray-700 leading-relaxed">
      <h1 className="text-3xl font-bold mb-6 text-green-700">
        Privacy Policy
      </h1>

      <p className="mb-4">
        This Privacy Policy describes how Anand Homeopathy ("we", "our", or "us")
        collects, uses, and protects your information when you visit our website
        or use our services.
      </p>

      <p className="mb-4">
        By accessing or using our website, you agree to the collection and use
        of information in accordance with this Privacy Policy.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        1. Information We Collect
      </h2>
      <p className="mb-2">We may collect the following types of information:</p>
      <ul className="list-disc pl-6 mb-4">
        <li>Full name</li>
        <li>Email address</li>
        <li>Phone number</li>
        <li>Consultation or health-related details voluntarily provided</li>
        <li>Any other information submitted through our contact or lead forms</li>
        <li>Technical data such as IP address, browser type, and device information</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        2. How We Use Your Information
      </h2>
      <ul className="list-disc pl-6 mb-4">
        <li>To respond to inquiries or consultation requests</li>
        <li>To schedule appointments or provide services</li>
        <li>To improve website functionality and user experience</li>
        <li>To communicate important updates or service-related information</li>
        <li>For internal record keeping and administrative purposes</li>
      </ul>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        3. Cookies and Tracking Technologies
      </h2>
      <p className="mb-4">
        Our website may use cookies or similar technologies to enhance your
        browsing experience. Cookies help us understand website traffic and user
        interaction so we can improve our services. You can choose to disable
        cookies through your browser settings.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        4. Third-Party Services
      </h2>
      <p className="mb-4">
        We may use third-party tools such as analytics or communication services
        to better understand user behavior and improve our website. These third
        parties may have access to certain limited information solely for
        performing tasks on our behalf and are obligated not to disclose or use
        it for any other purpose.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        5. Data Security
      </h2>
      <p className="mb-4">
        We take reasonable security measures to protect your personal
        information from unauthorized access, misuse, or disclosure. However,
        no method of transmission over the internet is 100% secure, and we
        cannot guarantee absolute security.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        6. Sharing of Information
      </h2>
      <p className="mb-4">
        We do not sell, trade, or rent users' personal identification
        information to others. Your information will only be used for providing
        services or improving our website experience unless required by law.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        7. Your Consent
      </h2>
      <p className="mb-4">
        By using our website and submitting your information, you consent to
        our Privacy Policy.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        8. Changes to This Policy
      </h2>
      <p className="mb-4">
        Anand Homeopathy reserves the right to update or change this Privacy
        Policy at any time. Any updates will be posted on this page.
      </p>

      <h2 className="text-xl font-semibold mt-6 mb-2">
        9. Contact Us
      </h2>
      <p>
        If you have any questions about this Privacy Policy, you may contact us
        through the contact details provided on our website.
      </p>

      <p className="mt-6 text-sm text-gray-500">
        Last updated: {new Date().toLocaleDateString()}
      </p>
    </div>
  );
};

export default PrivacyPolicy;