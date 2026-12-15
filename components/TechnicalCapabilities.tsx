
import React from 'react';
import { TECHNICAL_CAPABILITIES } from '../constants';

const TechnicalCapabilities: React.FC = () => {

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {TECHNICAL_CAPABILITIES.map((cap) => (
        <div 
          key={cap.category} 
          className="glass p-7 md:p-9 rounded-3xl hover:border-accent/35 hover:-translate-y-0.5 transition-[translate,border-color] duration-300"
        >
          <header className="mb-6">
            <h3 className="text-2xl font-semibold tracking-tight text-ink">
              {cap.category}
            </h3>
          </header>

          <ul className="space-y-4">
            {cap.skills.map((skill, idx) => (
              <li key={idx} className="flex items-start gap-4 text-neutral-300">
                <span className="w-3 h-px bg-accent mt-3 shrink-0" aria-hidden="true"></span>
                <span className="text-base leading-relaxed">
                  {skill}
                </span>
              </li>
            ))}
          </ul>
          
        </div>
      ))}
    </div>
  );
};

export default TechnicalCapabilities;
