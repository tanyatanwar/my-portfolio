import React from 'react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-700 dark:text-gray-200">
          Let's Connect
        </h2>
        
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-700 dark:text-gray-200">
              Get In Touch
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              I'm always interested in new opportunities and collaborations. 
              Whether you have a project in mind or just want to chat about web development, 
              feel free to reach out!
            </p>
            
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="bg-[#E48F8F] p-3 rounded-full mr-4">
                  <Mail size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-200">Email</p>
                  <a
                    href="mailto:tanyatanwar276@gmail.com"
                    className="text-gray-600 dark:text-gray-300 hover:text-[#E48F8F] transition-colors"
                  >
                    tanyatanwar276@gmail.com
                  </a>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-[#E48F8F] p-3 rounded-full mr-4">
                  <Phone size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-200">Phone</p>
                  <a
                    href="tel:+919257329832"
                    className="text-gray-600 dark:text-gray-300 hover:text-[#E48F8F] transition-colors"
                  >
                    +91 9257329832
                  </a>
                </div>
              </div>
              
              <div className="flex items-center">
                <div className="bg-[#E48F8F] p-3 rounded-full mr-4">
                  <Linkedin size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-700 dark:text-gray-200">LinkedIn</p>
                  <a
                    href="https://www.linkedin.com/in/tanya-tanwar-7a5755347"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-600 dark:text-gray-300 hover:text-[#E48F8F] transition-colors"
                  >
                    Connect with me
                  </a>
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <button className="contact-btn bg-[#E48F8F] text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#d67a7a] transition-all duration-300 transform hover:scale-105">
                Send Email
              </button>
            </div>
          </div>
          
          <div className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg">
            <h3 className="text-xl font-bold mb-6 text-gray-700 dark:text-gray-200">
              Quick Info
            </h3>
            
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Location
                </h4>
                <div className="flex items-center">
                  <MapPin size={16} className="text-[#E48F8F] mr-2" />
                  <span className="text-gray-600 dark:text-gray-300">Jaipur, Rajasthan</span>
                </div>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Availability
                </h4>
                <span className="text-green-600 font-medium">Available for projects</span>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-700 dark:text-gray-200 mb-2">
                  Response Time
                </h4>
                <span className="text-gray-600 dark:text-gray-300">Usually within 24 hours</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Contact details in bottom right corner */}
        <div className="fixed bottom-6 right-6 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 hidden lg:block">
          <div className="text-xs space-y-1">
            <div className="font-semibold text-[#E48F8F]">Contact</div>
            <div className="text-gray-600 dark:text-gray-300">+91 9257329832</div>
            <div className="text-gray-600 dark:text-gray-300">tanyatanwar276@gmail.com</div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        
        .contact-btn {
          animation: pulse 2s infinite;
          box-shadow: 0 4px 15px rgba(228, 143, 143, 0.3);
        }
        
        .contact-btn:hover {
          animation: none;
          box-shadow: 0 8px 25px rgba(228, 143, 143, 0.4);
        }
      `}</style>
    </section>
  );
};

export default Contact;