import React, { useEffect, useRef, useState } from 'react';
import { Code, Database, Palette, Globe } from 'lucide-react';

const Skills: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const skills = [
    { name: 'HTML/CSS', level: 90, icon: <Code size={24} /> },
    { name: 'JavaScript', level: 85, icon: <Code size={24} /> },
    { name: 'React', level: 80, icon: <Globe size={24} /> },
    { name: 'Node.js', level: 75, icon: <Database size={24} /> },
    { name: 'UI/UX Design', level: 70, icon: <Palette size={24} /> },
    { name: 'MongoDB', level: 65, icon: <Database size={24} /> }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-800" ref={sectionRef}>
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-16 text-gray-700 dark:text-gray-200">
          Technical Skills
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="bg-white dark:bg-gray-700 p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              style={{
                animation: isVisible ? `fadeInUp 0.6s ease-out ${index * 0.1}s both` : 'none'
              }}
            >
              <div className="flex items-center mb-4">
                <div className="text-[#E48F8F] mr-3">
                  {skill.icon}
                </div>
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200">
                  {skill.name}
                </h3>
              </div>
              
              <div className="relative">
                <div className="bg-gray-200 dark:bg-gray-600 rounded-full h-3">
                  <div
                    className="bg-gradient-to-r from-black to-gray-600 rounded-full h-3 transition-all duration-1000 ease-out"
                    style={{
                      width: isVisible ? `${skill.level}%` : '0%'
                    }}
                  ></div>
                </div>
                <span className="absolute right-0 -top-1 text-sm text-gray-600 dark:text-gray-300 font-medium">
                  {skill.level}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;