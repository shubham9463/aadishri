import React, { useState, useEffect } from 'react';

const Second = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [clientCount, setClientCount] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    
    // Counter animation
    const interval = setInterval(() => {
      setClientCount(prev => {
        if (prev < 900) {
          return prev + 15;
        }
        clearInterval(interval);
        return 900;
      });
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gray-50 py-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-blue-100 rounded-full opacity-20 blur-3xl animate-pulse"></div>
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-100 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      {/* Floating Particles */}
      <div className="absolute top-20 right-1/4 w-2 h-2 bg-blue-400 rounded-full opacity-40" style={{ animation: 'floatSlow 10s ease-in-out infinite' }}></div>
      <div className="absolute bottom-32 left-1/3 w-3 h-3 bg-cyan-400 rounded-full opacity-40" style={{ animation: 'floatSlow 12s ease-in-out infinite 2s' }}></div>

      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left - Image Grid with Stats */}
          <div className="relative">
            {/* Stats Card with Animation */}
            <div 
              className="absolute -left-6 top-1/4 z-30 bg-gradient-to-br from-gray-900 to-gray-800 text-white p-8 rounded-2xl shadow-2xl"
              style={{
                animation: isVisible ? 'slideInLeft 1s ease-out' : 'none'
              }}
            >
              <div className="text-5xl font-bold mb-2">
                {clientCount}+
              </div>
              <div className="text-gray-300 text-sm tracking-wide">
                worldwide clients
              </div>
            </div>

            {/* Image Grid */}
            <div className="grid grid-cols-2 gap-4 relative">
              {/* Top Left Image */}
              <div 
                className="relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-500 hover:scale-105"
                style={{
                  animation: isVisible ? 'fadeInUp 1s ease-out 0.2s backwards' : 'none'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop" 
                  alt="Team working" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Top Right Image */}
              <div 
                className="relative overflow-hidden rounded-2xl shadow-xl mt-12 transform transition-all duration-500 hover:scale-105"
                style={{
                  animation: isVisible ? 'fadeInUp 1s ease-out 0.4s backwards' : 'none'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=400&fit=crop" 
                  alt="Developer coding" 
                  className="w-full h-64 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>

              {/* Bottom Full Width Image */}
              <div 
                className="col-span-2 relative overflow-hidden rounded-2xl shadow-xl transform transition-all duration-500 hover:scale-105"
                style={{
                  animation: isVisible ? 'fadeInUp 1s ease-out 0.6s backwards' : 'none'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=400&fit=crop" 
                  alt="Team collaboration" 
                  className="w-full h-72 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -bottom-4 -right-4 w-32 h-32 border-4 border-blue-200 rounded-full opacity-50" style={{ animation: 'rotate 15s linear infinite' }}></div>
            <div className="absolute -top-4 right-1/4 w-20 h-20 border-4 border-cyan-200 opacity-50" style={{ animation: 'rotate 12s linear infinite reverse' }}></div>
          </div>

          {/* Right - Content */}
          <div 
            className="space-y-6"
            style={{
              animation: isVisible ? 'fadeInRight 1s ease-out 0.3s backwards' : 'none'
            }}
          >
            <div className="inline-block">
              <p className="text-blue-500 text-sm font-semibold tracking-wider uppercase mb-2 relative">
                Get to know us
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-500" style={{ animation: 'expandWidth 1s ease-out 1s forwards' }}></span>
              </p>
            </div>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Engaging New Audiences
              <br />
              Through Smart Approach
            </h2>

            <div className="space-y-4 text-gray-700 text-base leading-relaxed">
              <p>
                In the era of the fast & transforming world of technology, 
                Connecting and Engaging with New Audiences and business 
                prospects is not just a goal– it's a necessity now. It's not just about 
                attracting new customers only; it's about building long-lasting 
                relationships, fostering loyalty, and staying ahead of the 
                competition.
              </p>
              <p>
                At Alobha, we understand the importance of 
                reaching and engaging with new prospects to expand your 
                brand's influence and drive business growth. Our offered 
                solutions are designed with a unique audience engagement 
                approach which efficiently helps your business to automate the 
                processes, increase productivity, and facilitate workflow 
                management.
              </p>
            </div>

            {/* Animated Feature Icons */}
            <div className="grid grid-cols-3 gap-4 pt-6">
              <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-gray-700">Fast Growth</span>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" style={{ animationDelay: '0.1s' }}>
                <div className="w-12 h-12 bg-cyan-100 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-gray-700">Team Work</span>
              </div>

              <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2" style={{ animationDelay: '0.2s' }}>
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-3">
                  <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <span className="text-xs font-semibold text-gray-700">Quality</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section - Industry Expertise */}
      <div className="container mx-auto px-6 mt-20">
        <div 
          className="bg-white rounded-3xl shadow-xl p-12 relative overflow-hidden"
          style={{
            animation: isVisible ? 'fadeInUp 1s ease-out 1s backwards' : 'none'
          }}
        >
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-indigo-50 to-purple-50 rounded-full blur-3xl opacity-50"></div>
          
          <div className="relative z-10 grid lg:grid-cols-2 gap-8 items-center">
            {/* Left Content */}
            <div className="space-y-4">
              <p className="text-blue-500 text-sm font-semibold tracking-wider uppercase">
                Your Industry, Our Expertise
              </p>
              <h3 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Web & Mobile App Development Company
              </h3>
            </div>

            {/* Right Content */}
            <div className="text-gray-700 text-base leading-relaxed">
              <p>
                Discover our broad industry reach. Tailored solutions for success. 
                Explore how we serve diverse sectors with expertise and 
                commitment.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes fadeInRight {
          0% {
            opacity: 0;
            transform: translateX(-30px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes slideInLeft {
          0% {
            opacity: 0;
            transform: translateX(-50px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes rotate {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        
        @keyframes floatSlow {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(30px, -30px);
          }
        }
        
        @keyframes expandWidth {
          0% {
            width: 0;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Second;