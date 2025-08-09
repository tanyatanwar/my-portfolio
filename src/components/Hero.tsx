import React from 'react';
import { Download, Briefcase, ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <div className="animate-fadeIn">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-700 dark:text-gray-200">
            Tanya Tanwar
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-600 dark:text-gray-300 animate-fadeInDelay">
            Web Developer & Digital Creator
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto text-gray-500 dark:text-gray-400 animate-fadeInDelay2">
            Passionate about creating beautiful, functional web experiences. 
            Currently pursuing BCA and building innovative digital solutions.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <button className="hire-me-btn bg-[#E48F8F] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#d67a7a] transition-all duration-300 transform hover:scale-105 flex items-center gap-3">
              <Briefcase size={20} />
              Hire Me
              <div className="blink-light"></div>
            </button>
            
            <button className="resume-btn border-2 border-[#E48F8F] text-[#E48F8F] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#E48F8F] hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center gap-3">
              <Download size={20} />
              Resume
              <div className="blink-light"></div>
            </button>
            
            <button className="bg-teal-600 text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-teal-700 transition-all duration-300 transform hover:scale-105">
              Explore Projects
            </button>
          </div>
        </div>
        
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown size={24} className="text-gray-400" />
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInDelay {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes fadeInDelay2 {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.3; }
        }
        
        .animate-fadeIn {
          animation: fadeIn 1s ease-out;
        }
        
        .animate-fadeInDelay {
          animation: fadeInDelay 1s ease-out 0.3s both;
        }
        
        .animate-fadeInDelay2 {
          animation: fadeInDelay2 1s ease-out 0.6s both;
        }
        
        .blink-light {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: #10B981;
          animation: blink 2s infinite;
          box-shadow: 0 0 10px #10B981;
        }
        
        .hire-me-btn, .resume-btn {
          box-shadow: 0 4px 15px rgba(228, 143, 143, 0.3);
        }
        
        .hire-me-btn:hover, .resume-btn:hover {
          box-shadow: 0 8px 25px rgba(228, 143, 143, 0.4);
        }
      `}</style>
    </section>
  );
};

export default Hero;