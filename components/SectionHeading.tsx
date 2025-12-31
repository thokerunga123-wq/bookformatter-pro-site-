
import React from 'react';

interface SectionHeadingProps {
  children: React.ReactNode;
  className?: string;
  centered?: boolean;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ children, className = '', centered = false }) => {
  return (
    <div className={`mb-6 md:mb-10 relative inline-block ${centered ? 'w-full text-center' : ''} ${className}`}>
      <h2 className="text-2xl md:text-4xl font-bold text-white mb-3 md:mb-4">
        {children}
      </h2>
      <div className={`h-1 md:h-1.5 w-12 md:w-16 orange-gradient rounded-full ${centered ? 'mx-auto' : ''}`}></div>
    </div>
  );
};

export default SectionHeading;
