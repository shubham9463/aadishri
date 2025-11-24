import React from 'react';
import { motion } from "framer-motion";

const First = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.4 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="relative h-[100vh] overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=1080&fit=crop)',
          animation: 'zoomBackground 20s ease-in-out infinite'
        }}
      ></div>
      
      {/* Dark Overlay with Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0e27]/95 via-[#1a1f4d]/90 to-[#2d3561]/95"></div>

      {/* Animated Background Dots Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle, rgba(59, 130, 246, 0.5) 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
          animation: 'moveBackground 20s linear infinite'
        }}></div>
      </div>

      {/* Animated Gradient Orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '4s' }}></div>

      {/* Floating Particles */}
      <div className="absolute top-20 left-10 w-3 h-3 bg-blue-400 rounded-full opacity-60" style={{ animation: 'floatParticle1 8s ease-in-out infinite' }}></div>
      <div className="absolute top-40 right-20 w-2 h-2 bg-cyan-400 rounded-full opacity-60" style={{ animation: 'floatParticle2 10s ease-in-out infinite' }}></div>
      <div className="absolute bottom-40 left-1/4 w-4 h-4 bg-indigo-400 rounded-full opacity-60" style={{ animation: 'floatParticle3 12s ease-in-out infinite' }}></div>
      <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-purple-400 rounded-full opacity-60" style={{ animation: 'floatParticle1 9s ease-in-out infinite' }}></div>

      <div className="relative z-10 container mx-auto px-6 py-12 lg:py-16 h-full flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <div className="space-y-6">
            <div className="inline-block" style={{ animation: 'slideInLeft 1s ease-out' }}>
              <p className="text-blue-400 text-sm font-semibold tracking-wider uppercase mb-4">
                IT SERVICES
              </p>
            </div>

            <h1
              className="text-3xl lg:text-4xl xl:text-5xl font-bold text-white leading-tight"
              style={{ animation: 'slideInLeft 1s ease-out 0.2s backwards' }}
            >
              TRANSFORMING IDEAS
              <br />
              INTO POWERFUL
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                SOLUTIONS
              </span>
            </h1>

            <p
              className="text-gray-300 text-base leading-relaxed max-w-xl"
              style={{ animation: 'slideInLeft 1s ease-out 0.4s backwards' }}
            >
              Empower your business with bespoke software solutions.
               Expert development,
              innovative design. Contact us for a transformative digital experience.
            </p>

            <div
              className="flex gap-4"
              style={{ animation: 'slideInLeft 1s ease-out 0.6s backwards' }}
            >
              <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-blue-500/50 relative overflow-hidden group">
                <span className="relative z-10">Get in Touch</span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
              </button>
            </div>
          </div>

          {/* Right Image Section */}
          <div className="relative lg:block hidden">
            {/* Main Central Image */}
            <div 
              className="relative z-20 mx-auto w-80 h-80"
              style={{ animation: 'float 6s ease-in-out infinite' }}
            >
              <div 
                className="relative w-full h-full"
                style={{
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 animate-pulse"></div>
                <div className="absolute inset-1 bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop" 
                    alt="Team collaboration" 
                    className="w-full h-full object-cover"
                    style={{ animation: 'zoomIn 15s ease-in-out infinite' }}
                  />
                </div>
              </div>
              <div className="absolute inset-0 border-4 border-blue-400/30 rounded-full" style={{ animation: 'rotate 20s linear infinite', transform: 'scale(1.2)' }}></div>
            </div>

            {/* Top Right Small Image */}
            <div 
              className="absolute -top-10 -right-10 z-10 w-48 h-48"
              style={{ animation: 'float 5s ease-in-out infinite 1s' }}
            >
              <div 
                className="relative w-full h-full"
                style={{
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute inset-1 bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=600&h=600&fit=crop" 
                    alt="Business meeting" 
                    className="w-full h-full object-cover"
                    style={{ animation: 'zoomIn 12s ease-in-out infinite 2s' }}
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-cyan-400 rounded-full blur-xl opacity-20 animate-pulse"></div>
            </div>

            {/* Bottom Left Small Image */}
            <div 
              className="absolute -bottom-16 -left-16 z-10 w-56 h-56"
              style={{ animation: 'float 7s ease-in-out infinite 2s' }}
            >
              <div 
                className="relative w-full h-full"
                style={{
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-indigo-600 animate-pulse" style={{ animationDelay: '2s' }}></div>
                <div className="absolute inset-1 bg-white">
                  <img 
                    src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=600&fit=crop" 
                    alt="Team discussion" 
                    className="w-full h-full object-cover"
                    style={{ animation: 'zoomIn 18s ease-in-out infinite 4s' }}
                  />
                </div>
              </div>
              <div className="absolute inset-0 bg-purple-400 rounded-full blur-xl opacity-20 animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute top-1/4 right-0 w-20 h-20 border-4 border-blue-400/30" style={{ animation: 'rotate 15s linear infinite reverse' }}></div>
            <div className="absolute bottom-1/4 left-0 w-16 h-16 border-4 border-cyan-400/30 rounded-full" style={{ animation: 'rotate 12s linear infinite' }}></div>
            
            <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-10" style={{ animation: 'rotate 30s linear infinite' }}>
              <circle cx="50%" cy="50%" r="45%" stroke="rgba(59, 130, 246, 0.3)" strokeWidth="2" fill="none" />
              <circle cx="50%" cy="50%" r="35%" stroke="rgba(6, 182, 212, 0.3)" strokeWidth="2" fill="none" />
            </svg>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes moveBackground {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-30px) rotate(5deg); }
        }
        
        @keyframes zoomBackground {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
        
        @keyframes zoomIn {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.15); }
        }
        
        @keyframes slideInLeft {
          0% { opacity: 0; transform: translateX(-100px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        
        @keyframes rotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        @keyframes floatParticle1 {
          0%, 100% { transform: translate(0, 0); opacity: 0.6; }
          25% { transform: translate(30px, -40px); opacity: 0.8; }
          50% { transform: translate(-20px, -80px); opacity: 0.4; }
          75% { transform: translate(40px, -40px); opacity: 0.8; }
        }
        
        @keyframes floatParticle2 {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          33% { transform: translate(-40px, 30px) scale(1.5); opacity: 0.8; }
          66% { transform: translate(20px, 60px) scale(0.8); opacity: 0.4; }
        }
        
        @keyframes floatParticle3 {
          0%, 100% { transform: translate(0, 0); opacity: 0.6; }
          50% { transform: translate(50px, 50px); opacity: 0.9; }
        }
      `}</style>
    </motion.div>
  );
};

export default First;
