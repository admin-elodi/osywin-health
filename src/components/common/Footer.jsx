// src/components/Footer.jsx
import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/images/wellness-logo.png";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">

        {/* OSYWIN Brand Section */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img src={logo} alt="OSYWIN Logo" className="h-12 w-auto" />
            <span className="text-2xl font-bold text-white">OSYWIN Healthcare Services Limited</span>
          </div>
          <p className="text-gray-400 leading-relaxed">
            A unified family-centered healthcare system providing psychiatric care,
            mental health services, addiction recovery, and whole-person wellness.
          </p>
        </div>

        {/* WINN Psychiatry Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            WINN Psychiatry & Mental Health Services
          </h3>
          <ul className="space-y-2 text-gray-400">
            <li>Psychiatric Evaluation</li>
            <li>Medication Management</li>
            <li>Child & Adolescent Psychiatry</li>
            <li>Crisis Stabilization</li>
            <li>Telepsychiatry</li>
          </ul>
        </div>

        {/* Renewed Wellness Services Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Renewed Wellness & Recovery Services
          </h3>
          <ul className="space-y-2 text-gray-400">
            <li>Substance Abuse Counseling</li>
            <li>Intensive Outpatient Program (IOP)</li>
            <li>Mental Health Therapy</li>
            <li>Peer Recovery Coaching</li>
            <li>Life Skills & Wellness Support</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Contact Us</h3>

          <div className="flex items-start gap-3 mb-3">
            <Phone size={18} className="text-blue-400 mt-1" />
            <span className="text-gray-400">215-868-2542</span>
          </div>

          <div className="flex items-start gap-3 mb-3">
            <Phone size={18} className="text-blue-400 mt-1" />
            <span className="text-gray-400">215-681-1972</span>
          </div>

          <div className="flex items-start gap-3 mb-3">
            <Mail size={18} className="text-blue-400 mt-1" />
            <a href="mailto:osita.ogbunamiri@osywin.com" className="text-gray-400 hover:text-blue-400 transition">
              osita.ogbunamiri@osywin.com
            </a>
          </div>

          <div className="flex items-start gap-3 mb-3">
            <Mail size={18} className="text-blue-400 mt-1" />
            <a href="mailto:winifred.ogbunamiri@osywin.com" className="text-gray-400 hover:text-blue-400 transition">
              winifred.ogbunamiri@osywin.com
            </a>
          </div>

          <div className="flex items-start gap-3">
            <MapPin size={18} className="text-blue-400 mt-1" />
            <span className="text-gray-400">
              113 Gloucester Blvd, Lower Level Suite
              Middletown, DE 19709, USA
            </span>
          </div>
        </div>
      </div>

      {/* QUICKLINKS */}
      <div className="max-w-7xl mx-auto px-6 mt-10">
        <div className="flex flex-wrap items-center justify-center gap-6 text-gray-400 text-sm">
          <Link
            to="/about-us"
            onClick={scrollToTop}
            className="hover:text-white transition"
          >
            About
          </Link>
          <span className="text-gray-500">|</span>
          <a href="/programs" className="hover:text-white transition">
            Programs
          </a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-8 pt-6 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} OSYWIN Health Services Limited. All rights reserved.
        </p>

        {/* SITE DESIGN CREDIT */}
        <p className="text-gray-600 text-[9px] mt-2 tracking-wide">
          Site Design by <span className="text-gray-400">JungleX</span> • 08136573235
        </p>
      </div>
    </footer>
  );
}
