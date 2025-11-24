import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Four() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    {
      title: "Business Understanding",
      desc: "We recognize that each business possesses its array of challenges and opportunities, acknowledging its uniqueness. That’s why we work closely with you to understand your specific needs, tailoring our solutions to ensure they align perfectly with your goals.",
    },
    {
      title: "Strategic Planning",
      desc: "Our team analyzes your objectives and crafts a strategic roadmap that aligns with your long-term vision, ensuring sustainable growth and efficiency.",
    },
    {
      title: "Execution & Delivery",
      desc: "We implement solutions with precision and transparency, keeping you involved at every step to ensure smooth execution and timely delivery.",
    },
  ];

  return (
    <div className="w-full min-h-screen bg-white px-6 md:px-20 py-16">

      {/* HEADING */}
      <div className="text-center mb-12">
        <h3 className="text-blue-600 font-semibold text-lg tracking-wide">
          Your Vision, Our Expertise – Choose Growth
        </h3>
        <h1 className="text-4xl font-bold mt-2">
          Why We're the Right Partner for You
        </h1>
      </div>

      {/* MAIN FLEX (NO WRAP ON LARGE SCREENS) */}
      <div className="flex flex-col md:flex-row md:flex-nowrap items-start gap-10">

        {/* LEFT – ACCORDION */}
        <div className="w-full md:w-1/2 space-y-4">
          {items.map((item, index) => (
            <div key={index} className="border rounded-xl p-5 shadow-sm">

              {/* HEADER */}
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <h2 className="text-xl font-semibold">{item.title}</h2>

                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl"
                >
                  ▼
                </motion.span>
              </div>

              {/* ANIMATED TEXT */}
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <p className="mt-4 text-gray-700">{item.desc}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
{/* RIGHT – FIXED IMAGE WITH FULL-COVER FRAME */}
<div className="w-full md:w-1/2 flex justify-center sticky top-20 h-64">
  <div className="border-[6px] border-black-300 rounded-2xl shadow-xl overflow-hidden w-full max-w-md h-full">
    <img
      src="https://images.unsplash.com/photo-1521791136064-7986c2920216"
      alt="Business"
      className="w-full h-full object-cover"
    />
  </div>
</div>

        

      </div>
    </div>
  );
}
