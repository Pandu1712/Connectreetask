import React from "react";
import logo from "../assets/Vector.png"; // ✅ Update path if needed

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-10 px-4 sm:px-6 lg:px-8 border-t border-gray-200">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
            Connecting{" "}
            <span className="bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Businesses, People & Opportunities
            </span>
          </h2>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          {/* Company Info with Logo */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-3">
              <img
                src={logo}
                alt="Logo"
                className="h-20 w-32 object-contain"
              />
            </div>
            <p className="text-gray-600 text-sm leading-relaxed">
              Building digital bridges between businesses and customers through
              innovative technology and trusted connections.
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {/* Company Links */}
              <div>
                <h4 className="text-base font-semibold text-gray-900 mb-3">
                  Company
                </h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Home</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">About</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Features</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Career</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Contact</a></li>
                </ul>
              </div>

              {/* Help Links */}
              <div>
                <h4 className="text-base font-semibold text-gray-900 mb-3">
                  Help
                </h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Customer Support</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Free listing</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Terms & Conditions</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Privacy Policy</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Legal</a></li>
                </ul>
              </div>

              {/* Features Links */}
              <div>
                <h4 className="text-base font-semibold text-gray-900 mb-3">
                  Features
                </h4>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Business Listings</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Digital card generation</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Networking</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Software solutions</a></li>
                  <li><a href="#" className="text-gray-600 hover:text-blue-500 text-sm">Video platform</a></li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-center text-gray-500 text-xs">
            © 2025 Connectree. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
