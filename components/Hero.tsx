import React from 'react';
import { ChevronRight, Wind, Droplets, Sprout } from 'lucide-react';

interface HeroProps {
    onCtaClick: () => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick }) => {
  return (
    <div className="relative overflow-hidden bg-slate-50 pt-16 pb-32">
        {/* Abstract Background Shapes */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[600px] h-[600px] bg-sky-100 rounded-full blur-3xl opacity-50 mix-blend-multiply animate-pulse"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[500px] h-[500px] bg-emerald-100 rounded-full blur-3xl opacity-50 mix-blend-multiply"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">
        <div className="lg:w-1/2 text-left z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-sky-200 bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-wide mb-6">
            <span className="w-2 h-2 bg-sky-500 rounded-full mr-2 animate-pulse"></span>
            Now Live: AeroAI Precision Tracking
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-tight">
            Cultivating the Future <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-600">
              From the Sky Down
            </span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
            Harness the power of autonomous drones and Gemini-powered AI to optimize crop yields, monitor forest health, and reduce environmental impact.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
                onClick={onCtaClick}
                className="flex items-center justify-center px-8 py-4 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 transform hover:-translate-y-1">
              Launch Platform
              <ChevronRight className="ml-2 w-5 h-5" />
            </button>
            <button className="flex items-center justify-center px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
              Watch Demo
            </button>
          </div>
          
          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-slate-200 pt-8">
            <div className="flex flex-col">
                <div className="flex items-center text-emerald-600 mb-2">
                    <Sprout className="w-5 h-5 mr-2" />
                    <span className="font-bold text-2xl">30%</span>
                </div>
                <span className="text-sm text-slate-500">Yield Increase</span>
            </div>
            <div className="flex flex-col">
                <div className="flex items-center text-sky-600 mb-2">
                    <Droplets className="w-5 h-5 mr-2" />
                    <span className="font-bold text-2xl">-45%</span>
                </div>
                <span className="text-sm text-slate-500">Water Usage</span>
            </div>
             <div className="flex flex-col">
                <div className="flex items-center text-indigo-600 mb-2">
                    <Wind className="w-5 h-5 mr-2" />
                    <span className="font-bold text-2xl">Zero</span>
                </div>
                <span className="text-sm text-slate-500">Carbon Net</span>
            </div>
          </div>
        </div>

        <div className="lg:w-1/2 mt-12 lg:mt-0 relative">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-1 hover:rotate-0 transition-transform duration-500">
            {/* Using picsum images but with nature themes */}
            <img 
              src="https://picsum.photos/800/600?grayscale" 
              alt="Drone Agriculture View" 
              className="w-full h-auto object-cover opacity-90 mix-blend-overlay absolute inset-0"
            />
            {/* Overlay gradient to force color theme */}
            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-900/60 to-sky-900/40 mix-blend-multiply"></div>
             <img 
              src="https://picsum.photos/800/600" 
              alt="Drone Agriculture View" 
              className="relative w-full h-auto object-cover"
            />
            
            {/* Floating Card UI Element over image */}
            <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-lg">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-emerald-600 uppercase">Live Analysis</span>
                    <span className="flex h-2 w-2 relative">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5 mb-2">
                    <div className="bg-emerald-500 h-1.5 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <p className="text-xs text-slate-500">Sector 4 Nitrogen Levels: Optimal</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;