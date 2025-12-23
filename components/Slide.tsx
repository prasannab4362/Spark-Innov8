import React from 'react';

interface SlideProps {
  children: React.ReactNode;
  theme?: 'dark' | 'light' | 'accent';
  className?: string;
  id?: string;
}

const Slide: React.FC<SlideProps> = ({ children, theme = 'dark', className = '', id }) => {
  const getThemeClasses = () => {
    switch (theme) {
      case 'light':
        return 'bg-white text-navy-900';
      case 'accent':
        return 'bg-navy-800 text-white';
      case 'dark':
      default:
        return 'bg-navy-900 text-white';
    }
  };

  return (
    <section
      id={id}
      className={`min-h-screen w-full flex flex-col justify-center snap-start relative overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 py-20 ${getThemeClasses()} ${className}`}
    >
      <div className="max-w-7xl w-full mx-auto">
        {children}
      </div>
    </section>
  );
};

export default Slide;