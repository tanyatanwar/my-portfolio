import React from 'react';
import { GraduationCap, Calendar, MapPin } from 'lucide-react';

const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-700 dark:text-gray-200">
          Education
        </h2>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-gradient-to-r from-[#E48F8F] to-[#d67a7a] p-1 rounded-lg">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg">
              <div className="flex items-center mb-6">
                <div className="bg-[#E48F8F] p-3 rounded-full mr-4">
                  <GraduationCap size={24} className="text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-700 dark:text-gray-200">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-[#E48F8F] font-semibold text-lg">
                    Poornima University, Jaipur
                  </p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 text-gray-600 dark:text-gray-300">
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2" />
                  <span>Graduating 2026</span>
                </div>
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2" />
                  <span>Jaipur, Rajasthan</span>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <p className="text-gray-600 dark:text-gray-300">
                  Currently pursuing a comprehensive program in computer applications, 
                  focusing on software development, web technologies, and modern programming practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;