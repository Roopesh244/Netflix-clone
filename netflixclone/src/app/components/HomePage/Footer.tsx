import { FC } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-[#141414] mt-10 text-gray-400 px-6 sm:px-10 lg:px-20 py-10 text-sm">
      {/* Social Icons */}
      <div className="flex space-x-6 mb-6">
        <a href="#" aria-label="Facebook" className="hover:text-white">
          <FaFacebookF size={22} />
        </a>
        <a href="#" aria-label="Instagram" className="hover:text-white">
          <FaInstagram size={22} />
        </a>
        <a href="#" aria-label="Twitter" className="hover:text-white">
          <FaTwitter size={22} />
        </a>
        <a href="#" aria-label="YouTube" className="hover:text-white">
          <FaYoutube size={22} />
        </a>
      </div>

      {/* Links Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-y-3 gap-x-6 mb-6">
        <a href="#" className="hover:underline">Audio Description</a>
        <a href="#" className="hover:underline">Help Centre</a>
        <a href="#" className="hover:underline">Gift Cards</a>
        <a href="#" className="hover:underline">Media Centre</a>

        <a href="#" className="hover:underline">Investor Relations</a>
        <a href="#" className="hover:underline">Jobs</a>
        <a href="#" className="hover:underline">Terms of Use</a>
        <a href="#" className="hover:underline">Privacy</a>

        <a href="#" className="hover:underline">Legal Notices</a>
        <a href="#" className="hover:underline">Cookie Preferences</a>
        <a href="#" className="hover:underline">Corporate Information</a>
        <a href="#" className="hover:underline">Contact Us</a>
      </div>

      {/* Service Code Button */}
      <button className="border border-gray-400 px-3 py-1 text-gray-300 hover:text-white hover:border-white transition mb-4">
        Service Code
      </button>

      {/* Copyright */}
      <p className="text-xs">&copy; 1997-{new Date().getFullYear()} Netflix, Inc.</p>
    </footer>
  )
}