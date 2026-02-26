import {
  ArrowLeft,
  Clock,
  Shield,
  CheckCircle,
  CreditCard,
  Lock,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const CheckOut = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  if (!state?.lead_id) {
    navigate("/");
    return null;
  }

  const handleBack = () => {
    navigate(-1); // Goes back to previous page
  };

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

    const handlePayment = async () => {
      const res = await loadRazorpay();

      if (!res) {
        alert("Razorpay failed to load");
        return;
      }

      // 🔴 CREATE ORDER + UPDATE PACKAGE
      const orderData = await fetch(
        "https://backendanand.valleyhoster.com/api/updatePackageAndCreateOrder",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            lead_id: state?.lead_id,
            book_name: "Lifetime Consultation",
            book_amount: 999,
          book_code:"consultancy",
            quantity: 1,
            items: [{ name: "Consultation", price: 999 }],
          }),
        },
      ).then((res) => res.json());

          console.log(orderData.booking_code);
          console.log(orderData.lead_id);
      if (!orderData.success) {
        alert("Order creation failed");
        return;
      }

      // 🟢 OPEN RAZORPAY
      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency,
        order_id: orderData.order_id,

        name: "Tathed Clinic",
        description: "Consultation Plan",

        prefill: {
          name: orderData.name,
          email: orderData.email,
          contact: orderData.mobile,
        },
        
        handler: async function (response) {
          // 🔴 VERIFY PAYMENT
          const verifyRes = await fetch(
            "https://backendanand.valleyhoster.com/api/verifyPayment_l2",
            {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature: response.razorpay_signature,
                lead_id: orderData.lead_id,
                booking_code: orderData.booking_code,
                book_code:"consultancy"
              }),
            },
          );
          
          const result = await verifyRes.json();
          console.log(result);
          console.log(orderData.booking_code);
          console.log(orderData.lead_id);
          

          if (result?.success) {
            navigate("/success", {
              state: {
        booking_code: orderData.book_code, // optional
      },
            });
          } else {
            alert(result?.message || "Payment Verification Failed");
          }
        },

        theme: {
          color: "#0D3F7A",
        },
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    };

  return (
    <div className="min-h-screen bg-[#F4F4F4] px-4 py-5 font-[Poppins]">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-[24px] font-semibold">Your Cart</h1>
          <button
            onClick={handleBack}
            className="flex items-center gap-1 text-[14px] text-gray-600"
          >
            <ArrowLeft size={16} />
            Back
          </button>
        </div>

        <div className="border-b mb-4" />

        {/* Plan Title */}
        <div className="flex items-center gap-2 text-[#023E84] text-[14px] font-medium mb-3">
          <Clock size={16} className="text-red-400" />
          <span>One-Time Lifetime Consultation Plan</span>
        </div>

        {/* Blue Plan Card */}
        <div className="bg-[#0D3F7A] text-white rounded-2xl p-5 shadow-md mb-5">
          <div className="flex justify-between items-start mb-2">
            <h2 className="text-[16px] font-semibold leading-snug">
              Personalized Homoeopathic Consultation
            </h2>

            <div className="text-right">
              <p className="text-[18px] font-bold">₹999</p>
              <p className="text-[12px] line-through text-white/60">₹2,000</p>
            </div>
          </div>

          <p className="text-[#FF6D00] text-[13px] mb-3">
            Dr. Gautam Tathed / Dr. Leena Tathed
          </p>

          <p className="text-[13px] mb-2">What This Session Includes:</p>

          <ul className="text-[12px] text-white/80 space-y-1">
            <li>• Detailed case evaluation</li>
            <li>• Root-cause analysis</li>
            <li>• Personalized treatment plan</li>
            <li>• Lifetime consultation access</li>
          </ul>
        </div>

        {/* Info Text */}
        <p className="text-center text-[14px] text-[#023E84] font-medium mb-5">
          One payment. Lifetime consultation. <br />
          <span className="text-gray-500 text-[12px]">
            Medicines charged separately.
          </span>
        </p>

        {/* Package Summary */}
        <div className="bg-white rounded-2xl border p-4 mb-6">
          <p className="text-[13px] text-gray-500 mb-2">Selected Package</p>

          <div className="flex justify-between text-[14px] mb-3">
            <p>Personalized Homoeopathic Consultation</p>
            <div className="text-right">
              <p className="font-semibold">₹999</p>
              <p className="text-[11px] line-through text-gray-400">₹2,000</p>
            </div>
          </div>

          <div className="border-t pt-3 flex justify-between font-bold text-[16px]">
            <p>Total</p>
            <p>₹999</p>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={handlePayment}
          className="w-full bg-[#FF6D00] text-black font-semibold py-3 rounded-full shadow"
        >
          Proceed Payment
        </button>

        <p className="text-[10px] text-center text-gray-400 mt-2">
          Secure checkout powered by industry-standard encryption
        </p>
      </div>
    </div>
  );
};

export default CheckOut;
