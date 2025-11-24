import React, { useState } from "react";
import { Globe, Smartphone, Server, Cpu, Layers, Brain } from "lucide-react";

export default function Navbar() {
  const [active, setActive] = useState("HOME");
  const [showServices, setShowServices] = useState(false);

  const menuItems = ["HOME", "ABOUT US", "SERVICES", "PORTFOLIO", "CONTACT US"];

  const servicesList = [
    { title: "Web Development", desc: "Custom Web Development Services", icon: <Globe size={26} /> },
    { title: "Mobile App Development", desc: "Innovative Mobile App Solutions", icon: <Smartphone size={26} /> },
    { title: "VPS & Data Center", desc: "Reliable VPS & Hosting Solutions", icon: <Server size={26} /> },
    { title: "Software Development", desc: "Custom Software Solutions", icon: <Layers size={26} /> },
    { title: "AI / ML", desc: "Artificial Intelligence Solutions", icon: <Brain size={26} /> },
    { title: "IOT Based Solutions", desc: "Smart IoT System Development", icon: <Cpu size={26} /> },
    
  ];

  return (
    <nav className="bg-white shadow-sm fixed top-0 left-0 right-0 z-50">
      <div
        className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6 relative"
        onMouseLeave={() => setShowServices(false)}
      >
        {/* Logo */}
        <img src="/src/assets/newLogo.png" className="h-20" alt="Logo" />

        {/* Menu */}
        <div className="hidden md:flex space-x-9 items-center">
          {menuItems.map((item) => (
            <button
              key={item}
              onMouseEnter={() => {
                setActive(item);
                if (item === "SERVICES") setShowServices(true);
              }}
              className="relative font-semibold text-[15px] hover:text-blue-500 transition"
            >
              {item}

              {active === item && (
                <span className="block absolute left-0 right-0 -bottom-1 mx-auto w-full h-[2px] bg-blue-500"></span>
              )}
            </button>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden md:flex space-x-3">
          <button className="px-4 py-2 bg-gradient-to-r from-blue-400 to-blue-500 text-white rounded-md font-medium">
            Get a Quote
          </button>
          <button className="px-4 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-md font-medium">
            Partner with Us
          </button>
        </div>

        {/* MEGA DROPDOWN – Full width + black background + hover animation */}
        <div
          className={`
            absolute top-full left-0 
            w-full

            backdrop-blur-md bg-black/60 shadow-xl 
            px-12 py-10 grid grid-cols-3 gap-10 z-50
            transition-all duration-300 ease-out

            ${showServices && active === "SERVICES"
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-4 pointer-events-none"
            }
          `}
          onMouseEnter={() => setShowServices(true)}
          onMouseLeave={() => setShowServices(false)}
        >
          {servicesList.map((service, index) => (
            <div
              key={index}
              className="
                flex space-x-4 p-3 rounded-md cursor-pointer
                transition-all duration-300 

                hover:bg-gray-800
                hover:scale-[1.03]
                hover:translate-x-1
              "
            >
              <div className="text-blue-400">{service.icon}</div>
              <div>
                <h3 className="font-bold text-lg text-white">{service.title}</h3>
                <p className="text-gray-300 text-sm">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
