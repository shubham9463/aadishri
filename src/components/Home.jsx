import React from "react";

// Import all your homepage sections
import First from "./House/First";
import Second from "./House/Second";
import Third from "./House/Third";
import Four from "./House/Four.jsx";

export default function Home() {
  return (
    <div className="w-full">

      
        {/* First Section */}
        <First />
        {/* Second Section */}
        <Second />
        {/* Third Section */}
        <Third />
        {/* Fourth Section */}
        <Four />


    </div>
  );
}
