import { CheckCircle } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect } from "react";

const Success = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // Prevent back to payment page
  useEffect(() => {
    window.history.pushState(null, "", window.location.href);
    window.onpopstate = function () {
      navigate("/");
    };
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F4F4F4] px-4">
      <div className="bg-white rounded-2xl shadow-lg p-6 max-w-md w-full text-center">

        {/* ICON */}
        <CheckCircle size={60} className="text-green-500 mx-auto mb-4" />

        {/* TITLE */}
        <h2 className="text-2xl font-semibold text-gray-800 mb-2">
          Payment Successful 🎉
        </h2>

        {/* SUBTEXT */}
        <p className="text-gray-600 mb-4 text-sm">
          Thank you for booking your consultation.
        </p>

        {/* BOOKING CODE */}
        {state?.booking_code && (
          <div className="bg-gray-100 p-3 rounded-lg mb-4">
            <p className="text-xs text-gray-500">Booking Code</p>
            <p className="font-semibold text-lg text-[#0D3F7A]">
              {state.booking_code}
            </p>
          </div>
        )}

        {/* NEXT STEPS */}
        <p className="text-xs text-gray-500 mb-6">
          Our team will contact you shortly to schedule your session.
        </p>

        {/* HOME BUTTON */}
        <button
          onClick={() => navigate("/")}
          className="w-full bg-[#0D3F7A] text-white py-3 rounded-full font-medium"
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default Success;