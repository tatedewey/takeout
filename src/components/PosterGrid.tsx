import React from 'react';
import LogoTakeout from './LogoTakeout';
import InlineDragon from './InlineDragon';
import Starburst from './Starburst';

export default function PosterGrid() {
  return (
    <main className="relative mx-auto max-w-[700px] border border-primary bg-white text-primary aspect-[8.5/11] overflow-hidden">
      
      {/* Top headline - "yum! 好吃" - exact Lucky Dragon positioning */}
      <header className="absolute top-8 left-8 flex items-baseline">
        <span className="text-primary font-display font-bold text-8xl md:text-9xl lg:text-[10rem] leading-none">
          yum!
        </span>
        <span className="text-primary font-body font-medium text-4xl md:text-5xl ml-6 leading-none">
          好吃
        </span>
      </header>

      {/* Vertical Chinese text on left - exact Lucky Dragon positioning */}
      <aside 
        className="absolute left-8 top-40 bottom-40 flex items-center"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        <div className="text-primary font-body font-medium text-2xl md:text-3xl leading-relaxed">
          堪萨斯城品牌影片與聲音
        </div>
      </aside>

      {/* Center title block - exact Lucky Dragon hierarchy */}
      <section className="absolute top-32 left-1/2 transform -translate-x-1/2 text-center">
        <h1 className="text-primary font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-3 leading-tight">
          TAKEOUT CREATIVE
        </h1>
        <p className="text-accent font-body font-semibold text-xl md:text-2xl mb-3 tracking-wider">
          VIDEO  •  SOUND  •  EDITING
        </p>
        <p className="text-primary font-body italic text-xl md:text-2xl mb-3">
          Cinematic brand launches
        </p>
        <p className="text-accent font-body font-medium text-sm uppercase tracking-wider mb-2">
          Our team is from Los Angeles!
        </p>
        <p className="text-primary font-body font-medium text-sm uppercase tracking-wider">
          REEL OR CAMPAIGN LAUNCH
        </p>
      </section>

      {/* Takeout box SVG + starburst - exact Lucky Dragon positioning */}
      <figure className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        {/* Starburst positioned above and to the left - exact Lucky Dragon position */}
        <div className="absolute -top-24 -left-28">
          <Starburst className="w-32 h-32" />
        </div>
        
        {/* Main takeout box - exact Lucky Dragon size */}
        <LogoTakeout className="w-72 h-72" />
        
        {/* Chopsticks - exact Lucky Dragon positioning */}
        <div className="absolute -top-8 -left-16 w-40 h-0.5 bg-primary rotate-12"></div>
        <div className="absolute -top-4 -left-12 w-40 h-0.5 bg-primary rotate-12"></div>
        
        {/* Fortune cookie to the left - exact Lucky Dragon position */}
        <svg 
          className="absolute -left-24 top-20 w-20 h-16" 
          viewBox="0 0 80 64" 
          fill="none" 
          stroke="#E41513" 
          strokeWidth="4"
        >
          <path d="M16 32 Q40 12 64 32 Q40 52 16 32" />
        </svg>
      </figure>

      {/* Dragon SVG on right - exact Lucky Dragon positioning */}
      <aside className="absolute right-8 top-40 bottom-40 w-36 flex flex-col items-center">
        <div className="w-0.5 h-full bg-primary mb-6"></div>
        <InlineDragon className="w-full h-auto flex-1" />
        
        {/* Yin-yang symbol below dragon - exact Lucky Dragon position */}
        <div className="mt-6 w-10 h-10 relative">
          <div className="w-10 h-10 bg-primary rounded-full"></div>
          <div className="absolute top-0 left-0 w-5 h-10 bg-white rounded-l-full"></div>
          <div className="absolute top-5 left-2.5 w-2.5 h-2.5 bg-primary rounded-full"></div>
          <div className="absolute top-2.5 left-5 w-2.5 h-2.5 bg-white rounded-full"></div>
        </div>
      </aside>

      {/* Contact box bottom right - exact Lucky Dragon styling */}
      <div className="absolute bottom-8 right-8 text-right">
        <div className="border border-primary rounded-sm px-4 py-2 bg-white">
          <p className="text-primary font-body font-medium text-sm">
            deliveredbytakeout@gmail.com
          </p>
        </div>
      </div>

      {/* Footer city name bottom center - exact Lucky Dragon styling */}
      <footer className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center">
        <div className="w-20 h-0.5 bg-accent mr-4"></div>
        <p className="text-accent font-body font-bold text-sm uppercase tracking-wide">
          KANSAS CITY, MISSOURI
        </p>
        <div className="w-20 h-0.5 bg-accent ml-4"></div>
      </footer>

    </main>
  );
}
