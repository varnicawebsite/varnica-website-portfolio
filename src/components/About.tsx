import React from 'react';
import { Code2, Palette, Zap, Atom, Triangle, Server, Layout, Wind } from 'lucide-react';
import { skills } from '../data/skills';

const iconMap: { [key: string]: React.ComponentType<{ size?: number; className?: string }> } = {
  Code2, Palette, Zap, Atom, Triangle, Server, Layout, Wind
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* About Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              Website Designer
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              About Me
            </h2>
            <div className="prose prose-lg text-gray-600 mb-8 space-y-4">
              <p>
                I'm a passionate web designer and developer who believes in creating digital experiences 
                that are both beautiful and functional. With expertise in modern web technologies, 
                I craft custom solutions that help businesses establish a strong online presence.
              </p>
              <p>
                My approach focuses on understanding your unique needs and translating them into 
                clean, efficient code. Every website I build is handcrafted from scratch, ensuring 
                optimal performance, accessibility, and user experience across all devices.
              </p>
              <p>
                I specialize in creating responsive websites, e-commerce platforms, and web applications 
                that not only look stunning but also drive results for your business.
              </p>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">Responsive Design</span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">Modern Technologies</span>
              <span className="px-4 py-2 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">Custom Solutions</span>
            </div>
          </div>

          {/* Skills */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Technical Skills</h3>
            <div className="space-y-6">
              {skills.map((skill) => {
                const IconComponent = iconMap[skill.icon];
                return (
                  <div key={skill.name} className="group p-4 bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-100">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {IconComponent && (
                          <IconComponent 
                            size={24} 
                            className="text-purple-600 group-hover:text-pink-600 transition-colors duration-300" 
                          />
                        )}
                        <span className="font-semibold text-gray-900">{skill.name}</span>
                      </div>
                      <span className="text-sm font-semibold text-purple-600">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;