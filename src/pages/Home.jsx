import React from "react";

import Hero from "@/components/sections/Hero";



const Home = () => {
  // ✅ Toggle visibility of sections here
  
  const showHero = true;

  

  return (
    <div className="w-full min-h-screen bg-white">
      {showHero && <Hero />}
    
    </div>
  );
};

export default Home;
