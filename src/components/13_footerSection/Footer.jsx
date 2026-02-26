import { Link } from "react-router-dom";
import {
  Phone,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  MapPin,
  Clock,
} from "lucide-react";

import logo from "../../assets/footer/AnandHomeopathy_logo1.webp"; // replace with your logo

const Footer = () => {
  return (
    <footer className="bg-[#D9E6F2] px-4 sm:px-6 md:px-8 lg:px-8 py-10 md:py-14 lg:py-12">
      <div className="max-w-7xl mx-auto">
        {/* Mobile Layout - Below sm breakpoint */}
        <div className="block sm:hidden text-center">
          {/* Logo */}
          <img src={logo} alt="Clinic Logo" className="mx-auto w-40 mb-2" />

          {/* Description */}
          <p className="text-[#000000CC] text-[14px] leading-relaxed mb-6 max-w-xs md:max-w-md mx-auto">
            Anand Homoeopathy provides personalized, root cause based care
            focused on mental, emotional, and physical well being for gentle,
            ethical, long term healing.
          </p>

          {/* Quick Links */}
          <FooterSection title="Quick Links" center>
            <a
              href="#about"
              className="block text-[#3A3A3ACC] text-[12px] hover:text-[#FF6D00] transition-colors"
            >
              About Us
            </a>

            <a
              href="#approach"
              className="block text-[#3A3A3ACC] text-[12px] hover:text-[#FF6D00] transition-colors"
            >
              Our Approach
            </a>

            <a
              href="#who"
              className="block text-[#3A3A3ACC] text-[12px] hover:text-[#FF6D00] transition-colors"
            >
              Who This Is For
            </a>

            <a
              href="#conditions"
              className="block text-[#3A3A3ACC] text-[12px] hover:text-[#FF6D00] transition-colors"
            >
              Conditions We Treat
            </a>

            <a
              href="#process"
              className="block text-[#3A3A3ACC] text-[12px] hover:text-[#FF6D00] transition-colors"
            >
              Treatment Process
            </a>
          </FooterSection>

          {/* Terms */}
          <FooterSection title="Terms & Privacy" center>
            <p className="text-[#3A3A3ACC] text-[12px]"><a href="/trust-safety">Trust & Safety</a></p>
            <p className="text-[#3A3A3ACC] text-[12px]"><a href="/terms-and-conditions">Terms & Conditions</a></p>
            <p className="text-[#3A3A3ACC] text-[12px]"><a href="/privacy-policy">Privacy Policy</a></p>
          </FooterSection>

          {/* Contact */}
          <FooterSection title="Contact" center>
            <div className="flex justify-center items-center gap-2 text-[#000000CC] text-[14px]">
              <Phone size={16} className="flex-shrink-0" /> (+91) 832 903 7328
            </div>
            <div className="flex justify-center items-center gap-2 text-[#000000CC] text-[14px]">
              <Phone size={16} className="flex-shrink-0" /> (+91) 963 789 9903
            </div>
            <div className="flex justify-center items-center gap-2 text-[#000000CC] text-[14px]">
              <Mail size={16} className="flex-shrink-0" />{" "}
              drgautamtathed03@gmail.com
            </div>
          </FooterSection>

          {/* Social Icons */}
          <div className="flex justify-center gap-4">
            <SocialIcon href="https://facebook.com">
              <Facebook size={18} />
            </SocialIcon>

            <SocialIcon href="https://www.instagram.com/anandhomoeopathicclinic369/">
              <Instagram size={18} />
            </SocialIcon>

            <SocialIcon href="https://linkedin.com">
              <Linkedin size={18} />
            </SocialIcon>

            <SocialIcon href="https://youtube.com">
              <Youtube size={18} />
            </SocialIcon>
          </div>
        </div>

        {/* Tablet Layout - Enhanced version from sm to lg */}
        <div className="hidden sm:block lg:hidden">
          {/* Logo & Brand Section */}
          <div className="text-center mb-10">
            <img
              src={logo}
              alt="Clinic Logo"
              className="mx-auto w-32 md:w-36 mb-4"
            />
            <p className="text-[#000000CC] text-[15px] md:text-[16px] leading-relaxed max-w-2xl mx-auto px-4">
              Anand Homoeopathy provides personalized, root cause based care
              focused on mental, emotional, and physical well being for gentle,
              ethical, long term healing.
            </p>
          </div>

          {/* Main Links Grid - 2 columns centered */}
          <div className="grid grid-cols-2 gap-8 md:gap-12 mb-10 max-w-3xl mx-auto">
            {/* Quick Links - Centered */}
            <div className="text-center">
              <h4 className="text-[#023E84] font-semibold mb-4 text-[18px] md:text-[20px] relative inline-block">
                Quick Links
                <span className="block w-12 h-0.5 bg-[#FF6D00] mt-1 mx-auto"></span>
              </h4>
              <div className="space-y-3">
                <a
                  href="#about"
                  className="block text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors"
                >
                  About Us
                </a>

                <a
                  href="#approach"
                  className="block text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors"
                >
                  Our Approach
                </a>

                <a
                  href="#who"
                  className="block text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors"
                >
                  Who This Is For
                </a>

                <a
                  href="#conditions"
                  className="block text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors"
                >
                  Conditions We Treat
                </a>

                <a
                  href="#process"
                  className="block text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors"
                >
                  Treatment Process
                </a>
              </div>
            </div>

            {/* Terms & Privacy - Centered */}
            <div className="text-center">
              <h4 className="text-[#023E84] font-semibold mb-4 text-[18px] md:text-[20px] relative inline-block">
                Terms & Privacy
                <span className="block w-12 h-0.5 bg-[#FF6D00] mt-1 mx-auto"></span>
              </h4>
              <div className="space-y-3">
                <p className="text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors">
                  Trust & Safety
                </p>
                <p className="text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors">
                  <a href="/terms-and-conditions">Terms of Service</a>
                </p>
                <p className="text-[#3A3A3ACC] text-[15px] md:text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors">
                  <a href="/privacy-policy">Privacy Policy</a>
                </p>
              </div>
            </div>
          </div>

          {/* Contact & Social Section - Card style on tablet */}
          <div className="bg-[#CFE0F1] rounded-xl p-6 md:p-8 mb-8 max-w-4xl mx-auto">
            <h4 className="text-[#023E84] font-semibold mb-6 text-[20px] text-center">
              Get in Touch
            </h4>

            {/* Contact Info - 2 columns on tablet - Centered */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-6 max-w-3xl mx-auto">
              <div className="flex items-center gap-3 justify-center bg-white/50 p-3 rounded-lg">
                <Mail size={20} className="text-[#023E84] flex-shrink-0" />
                <span className="text-[#000000CC] text-[14px] md:text-[15px] break-all">
                  drgautamtathed03@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-3 justify-center bg-white/50 p-3 rounded-lg">
                <MapPin size={20} className="text-[#023E84] flex-shrink-0" />
                <span className="text-[#000000CC] text-[14px] md:text-[15px]">
                  Nashik - 422002
                </span>
              </div>

              <div className="flex items-center gap-3 justify-center bg-white/50 p-3 rounded-lg">
                <Phone size={20} className="text-[#023E84] flex-shrink-0" />
                <span className="text-[#000000CC] text-[14px] md:text-[15px]">
                  (+91) 963 789 9903
                </span>
              </div>

              <div className="flex items-center gap-3 justify-center bg-white/50 p-3 rounded-lg">
                <Phone size={20} className="text-[#023E84] flex-shrink-0" />
                <span className="text-[#000000CC] text-[14px] md:text-[15px]">
                  (+91) 832 903 7328
                </span>
              </div>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center gap-4">
              <SocialIcon href="https://facebook.com">
                <Facebook size={20} />
              </SocialIcon>

              <SocialIcon href="https://www.instagram.com/anandhomoeopathicclinic369/">
                <Instagram size={20} />
              </SocialIcon>

              <SocialIcon href="https://linkedin.com">
                <Linkedin size={20} />
              </SocialIcon>

              <SocialIcon href="https://youtube.com">
                <Youtube size={20} />
              </SocialIcon>
            </div>
          </div>

          {/* Clinic Hours - Additional info for tablet */}
          <div className="text-center bg-white/30 rounded-lg p-4 max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-2 text-[#023E84]">
              <Clock size={18} />
              <span className="font-semibold">Clinic Hours:</span>
            </div>
            <p className="text-[#000000CC] text-[14px] mt-1">
              Monday - Saturday | 11 AM - 6 PM
            </p>
          </div>
        </div>

        {/* Desktop Layout - Visible from lg breakpoint */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr] gap-x-12 xl:gap-x-16 gap-y-8 text-left">
            {/* Column 1 */}
            <div className="text-center md:text-left">
              <img
                src={logo}
                alt="Clinic Logo"
                className="w-40 mb-4 mx-auto md:mx-0"
              />
              <p className="text-[#000000CC] text-[16px] leading-relaxed max-w-[250px] text-justify">
                Anand Homoeopathy provides personalized, root cause based care
                focused on mental, emotional, and physical well being for
                gentle, ethical, long term healing.
              </p>
            </div>

            {/* Column 2 */}
            <div className="text-center md:text-left">
              <h4 className="text-[#023E84] text-[16px] font-semibold mb-3">
                Quick Links
              </h4>
              <div className="space-y-2">
                <a
                  href="#about"
                  className="block text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00]"
                >
                  About Us
                </a>
                <a
                  href="#approach"
                  className="block text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00]"
                >
                  Our Approach
                </a>
                <a
                  href="#who"
                  className="block text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00]"
                >
                  Who This Is For
                </a>
                <a
                  href="#conditions"
                  className="block text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00]"
                >
                  Conditions We Treat
                </a>

                <a
                  href="#process"
                  className="block text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00]"
                >
                  Treatment Process
                </a>
              </div>
            </div>

            {/* Column 3 */}
            <div className="text-center md:text-left">
              <h4 className="text-[#023E84] text-[16px] font-semibold mb-3">
                Terms & Privacy
              </h4>
              <div className="space-y-2">
                <p className="text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors whitespace-nowrap">
                  <a href="/trust-safety">Trust & Safety</a> 
                </p>
                <p className="text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors whitespace-nowrap">
                  <a href="/terms-and-conditions">Terms of Service</a>
                </p>
                <p className="text-[#3A3A3ACC] text-[16px] hover:text-[#FF6D00] cursor-pointer transition-colors whitespace-nowrap">
                  <a href="/privacy-policy">Privacy Policy</a>
                </p>
              </div>
            </div>

            {/* Column 4 */}
            <div className="text-center md:text-left">
              <h4 className="text-[#023E84] text-[16px] font-semibold mb-3">
                Contact
              </h4>

              <div className="space-y-2">
                <div className="flex items-center gap-2 justify-center md:justify-start text-[#000000CC] text-[16px]">
                  <Mail size={16} className="flex-shrink-0 text-[#023E84]" />
                  <span className="break-all">drgautamtathed03@gmail.com</span>
                </div>

                <div className="flex items-center gap-2 justify-center md:justify-start text-[#000000CC] text-[16px] whitespace-nowrap">
                  <Phone size={16} className="flex-shrink-0 text-[#023E84]" />
                  <span>(+91) 832 903 7328</span>
                </div>

                <div className="flex items-center gap-2 justify-center md:justify-start text-[#000000CC] text-[16px] whitespace-nowrap">
                  <Phone size={16} className="flex-shrink-0 text-[#023E84]" />
                  <span>(+91) 963 789 9903</span>
                </div>

                <div className="flex items-center gap-2 justify-center md:justify-start text-[#000000CC] text-[16px] whitespace-nowrap">
                  <Clock size={16} className="flex-shrink-0 text-[#023E84]" />
                  <span>Mon-Sat | 11AM-6PM</span>
                </div>
              </div>

              {/* Social icons */}
              <div className="flex gap-3 mt-4 justify-center md:justify-start">
                <SocialIcon href="https://facebook.com">
                  <Facebook size={18} />
                </SocialIcon>

                <SocialIcon href="https://www.instagram.com/anandhomoeopathicclinic369/">
                  <Instagram size={18} />
                </SocialIcon>

                <SocialIcon href="https://linkedin.com">
                  <Linkedin size={18} />
                </SocialIcon>

                <SocialIcon href="https://youtube.com">
                  <Youtube size={18} />
                </SocialIcon>
              </div>
            </div>
          </div>
        </div>

        {/* Divider - visible on all screens */}
        <div className="border-t border-[#023E8440] my-6 md:my-8 lg:my-8" />

        {/* Bottom row - responsive with all breakpoints */}
        <div className="flex flex-col sm:flex-row md:flex-row justify-between items-center gap-4 sm:gap-0 text-[12px] sm:text-[13px] text-[#023E84]">
          <p className="text-center sm:text-left order-2 sm:order-1 text-[#000000CC]">
            © 2026 Anand Homoeopathy. All rights reserved.
          </p>

          <div className="flex gap-4 sm:gap-6 md:gap-8 order-1 sm:order-2">
            <span className="cursor-pointer hover:text-[#FF6D00] transition-colors whitespace-nowrap text-[#000000CC]">
              <a href="/privacy-policy">Privacy Policy</a>
            </span>
            <span className="cursor-pointer hover:text-[#FF6D00] transition-colors whitespace-nowrap text-[#000000CC]">
              <a href="/terms-and-conditions">Terms & Conditions</a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FooterSection = ({ title, children, center = false }) => (
  <div className="mb-6">
    <h4 className="text-[#023E84] font-semibold mb-2 text-[16px]">{title}</h4>
    <div className={`space-y-1 ${center ? "text-center" : ""}`}>{children}</div>
  </div>
);

const SocialIcon = ({ children, href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 bg-[#023E841A] rounded-full flex items-center justify-center text-[#023E84] hover:bg-[#FF6D00] hover:text-white transition-colors cursor-pointer shadow-md hover:shadow-lg"
  >
    {children}
  </a>
);

export default Footer;
