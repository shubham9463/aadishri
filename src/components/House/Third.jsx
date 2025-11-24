import React, { useState } from 'react';

const Third = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const industries = [
    {
      id: 1,
      title: "E-Commerce",
      description: "Digital retail solutions",
      image: "https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop"
    },
    {
      id: 2,
      title: "Travel & Tourism",
      description: "Adventure & booking platforms",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&h=600&fit=crop"
    },
    {
      id: 3,
      title: "Education",
      description: "E-learning & EdTech solutions",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop"
    },
    {
      id: 4,
      title: "Finance & Banking",
      description: "Fintech & payment solutions",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop"
    },
    {
      id: 5,
      title: "Healthcare",
      description: "Medical & wellness apps",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=600&fit=crop"
    }
  ];

  return (
    <div className="relative bg-gray-50 py-20 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-30">
        <div className="absolute top-20 right-20 w-64 h-64 bg-blue-200 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-cyan-200 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16" style={{ animation: 'fadeInDown 1s ease-out' }}>
          <p className="text-blue-500 text-sm font-semibold tracking-wider uppercase mb-4">
            Industries We Serve
          </p>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Diverse Industry Solutions
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expertise across multiple sectors with tailored technology solutions
          </p>
        </div>

        {/* Industries Grid */}
        <div className="flex flex-wrap justify-center gap-0">
          {industries.map((industry, index) => (
            <div
              key={industry.id}
              className="relative overflow-hidden transition-all duration-500 ease-out cursor-pointer border-2 border-gray-300"
              style={{
                width: hoveredIndex === index ? '35%' : '13%',
                minWidth: hoveredIndex === index ? '400px' : '200px',
                height: '500px',
                animation: `slideInUp 0.8s ease-out ${index * 0.1}s backwards`
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={industry.image}
                  alt={industry.title}
                  className="w-full h-full object-cover transition-transform duration-500"
                  style={{
                    transform: hoveredIndex === index ? 'scale(1.1)' : 'scale(1)'
                  }}
                />
                {/* Dark Overlay */}
                <div 
                  className="absolute inset-0 bg-gradient-to-t transition-all duration-500"
                  style={{
                    background: hoveredIndex === index 
                      ? 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 100%)'
                      : 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, rgba(0,0,0,0.3) 100%)'
                  }}
                ></div>
              </div>

              {/* Content Overlay */}
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                {/* Title - Always Visible */}
                <h3 
                  className="text-white font-bold mb-2 transition-all duration-500"
                  style={{
                    fontSize: hoveredIndex === index ? '2.5rem' : '1.25rem',
                    opacity: 1,
                    transform: hoveredIndex === index ? 'translateY(0)' : 'translateY(10px)',
                    textShadow: '2px 2px 8px rgba(0,0,0,0.3)'
                  }}
                >
                  {industry.title}
                </h3>

                {/* Description - Visible on Hover */}
                <p 
                  className="text-gray-100 mb-4 transition-all duration-500"
                  style={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    transform: hoveredIndex === index ? 'translateY(0)' : 'translateY(20px)',
                    fontSize: '1.1rem',
                    textShadow: '1px 1px 4px rgba(0,0,0,0.5)'
                  }}
                >
                  {industry.description}
                </p>

                {/* Decorative Arrow - Visible on Hover */}
                <div
                  className="flex items-center gap-2 text-cyan-400 font-semibold transition-all duration-500"
                  style={{
                    opacity: hoveredIndex === index ? 1 : 0,
                    transform: hoveredIndex === index ? 'translateX(0)' : 'translateX(-20px)'
                  }}
                >
                  <span className="text-sm tracking-wide">Explore More</span>
                  <svg className="w-5 h-5 animate-bounce" style={{ animationDuration: '2s' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </div>

                {/* Decorative Line */}
                <div 
                  className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 transition-all duration-500"
                  style={{
                    width: hoveredIndex === index ? '100%' : '0%',
                    boxShadow: hoveredIndex === index ? '0 0 20px rgba(59, 130, 246, 0.8)' : 'none'
                  }}
                ></div>
              </div>

              {/* Corner Decorative Elements - Visible on Hover */}
              <div 
                className="absolute top-0 left-0 w-16 h-16 border-l-4 border-t-4 border-cyan-400 transition-all duration-500"
                style={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  transform: hoveredIndex === index ? 'translate(0, 0)' : 'translate(-20px, -20px)'
                }}
              ></div>
              <div 
                className="absolute bottom-0 right-0 w-16 h-16 border-r-4 border-b-4 border-cyan-400 transition-all duration-500"
                style={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  transform: hoveredIndex === index ? 'translate(0, 0)' : 'translate(20px, 20px)'
                }}
              ></div>

              {/* Icon Overlay - Visible when not hovered */}
              <div 
                className="absolute top-8 right-8 w-16 h-16 bg-gradient-to-br from-blue-500/30 to-cyan-500/30 backdrop-blur-md rounded-full flex items-center justify-center transition-all duration-500 border-2 border-white/20"
                style={{
                  opacity: hoveredIndex === index ? 0 : 1,
                  transform: hoveredIndex === index ? 'scale(0.5) rotate(180deg)' : 'scale(1) rotate(0deg)'
                }}
              >
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
              </div>

              {/* Hover Border Effect with Gradient */}
              <div 
                className="absolute inset-0 border-4 transition-all duration-500 pointer-events-none"
                style={{
                  opacity: hoveredIndex === index ? 1 : 0,
                  borderImage: 'linear-gradient(135deg, #3b82f6, #06b6d4, #3b82f6) 1',
                  boxShadow: hoveredIndex === index ? '0 0 30px rgba(59, 130, 246, 0.6), inset 0 0 30px rgba(59, 130, 246, 0.2)' : 'none'
                }}
              ></div>

              {/* Animated Particles on Hover */}
              {hoveredIndex === index && (
                <>
                  <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                  <div className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-400 rounded-full animate-ping" style={{ animationDelay: '0.5s' }}></div>
                  <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-cyan-300 rounded-full animate-ping" style={{ animationDelay: '1s' }}></div>
                </>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA Section */}
        <div className="mt-20 text-center bg-gradient-to-r from-blue-50 to-cyan-50 py-12 px-8 rounded-3xl" style={{ animation: 'fadeInUp 1s ease-out 1s backwards' }}>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Ready to Transform Your Business?
            </h3>
            <p className="text-gray-600 mb-6">
              We deliver cutting-edge solutions tailored to your industry needs. Let's build something extraordinary together.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <div className="flex items-center gap-2 text-blue-600 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Expert Team</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 text-blue-600 font-semibold">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
                <span>Proven Results</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInDown {
          0% {
            opacity: 0;
            transform: translateY(-30px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideInUp {
          0% {
            opacity: 0;
            transform: translateY(50px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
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
      `}</style>
    </div>
  );
};

export default Third;