import React from "react";
import {
  MapPin,
  Mail,
  Facebook,
  Linkedin,
  Instagram,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">

        {/* ----------------- LOGO + ADDRESS ----------------- */}
        <div>
          <img
            src="/src/assets/newLogo.png" // 👉 your logo path
            alt="Aadishri Softech"
            className="h-16 mb-6"
          />

          <h2 className="text-xl font-semibold mb-4">Head Office</h2>

          <p className="flex items-start gap-2 text-gray-600 mb-3">
            <MapPin size={20} />
            H-221, Suite No. 309, 3rd Floor,<br />
            Sector-63, Infinity Tower Noida, UP-201301
          </p>

          <p className="flex items-center gap-2 text-gray-600">
            <Mail size={20} />
            sales@aadishrisoftech.com
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">
            <Facebook className="text-gray-600 hover:text-blue-600 cursor-pointer" size={26} />
            <Linkedin className="text-gray-600 hover:text-blue-700 cursor-pointer" size={26} />
            <Instagram className="text-gray-600 hover:text-pink-600 cursor-pointer" size={26} />
            <Youtube className="text-gray-600 hover:text-red-600 cursor-pointer" size={26} />
          </div>
        </div>

        {/* ----------------- QUICK LINKS ----------------- */}
        <div>
          <h2 className="text-xl font-semibold mb-6">Quick Links</h2>
          <ul className="space-y-3 text-gray-700">
            <li>Home</li>
            <li>About Us</li>
            <li>Services</li>
            <li>Industries</li>
            <li>Portfolio</li>
            <li>Career</li>
            <li>Our Blogs</li>
            <li>Contact Us</li>
          </ul>
        </div>

        {/* ----------------- TOP SERVICES ----------------- */}
        <div>
          <h2 className="text-xl font-semibold mb-6">Top Services</h2>
          <ul className="space-y-3 text-gray-700">
            <li>Web Development</li>
            <li>Mobile App Development</li>
            <li>Software Development</li>
            <li>Digital Marketing</li>
            <li>IoT Based Services</li>
            <li>IT Outsourcing Solutions</li>
            <li>AR/VR/Metaverse</li>
            <li>Aadishri EMM</li>
          </ul>
        </div>

        {/* ----------------- NEWSLETTER + GLOBAL ----------------- */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Get to Know More</h2>
          <p className="text-gray-700 mb-4">Sign up for a Newsletter.</p>

          <div className="flex mb-8">
            <input
              type="email"
              placeholder="sample@mail.com"
              className="border px-3 py-2 w-full rounded-l-md"
            />
            <button className="bg-blue-600 text-white px-4 py-2 rounded-r-md">
              Subscribe
            </button>
          </div>

         
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="text-center py-4 bg-gray-100 text-gray-600 text-sm">
        © {new Date().getFullYear()} Aadishri Softech. All rights reserved.
      </div>
    </footer>
  );
}
