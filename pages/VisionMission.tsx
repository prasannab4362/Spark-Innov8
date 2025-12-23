import React from 'react';
import Slide from '../components/Slide';
import { Eye, Flag, Heart } from 'lucide-react';

const VisionMission: React.FC = () => {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll no-scrollbar scroll-smooth">
      
      <Slide theme="dark" className="text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-teal-900 via-navy-900 to-navy-900"></div>
        <div className="relative z-10 max-w-4xl mx-auto space-y-16">
            
            <div className="space-y-6">
                <div className="mx-auto w-16 h-16 bg-teal-500/20 rounded-full flex items-center justify-center mb-4">
                    <Eye className="w-8 h-8 text-teal-400" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold">Our Vision</h2>
                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light">
                    "To create a generation of <span className="text-teal-400 font-semibold">innovators and problem-solvers</span> who are not just consumers of technology, but creators of the future."
                </p>
            </div>

            <div className="w-24 h-1 bg-white/10 mx-auto"></div>

            <div className="space-y-6">
                <div className="mx-auto w-16 h-16 bg-gold-500/20 rounded-full flex items-center justify-center mb-4">
                    <Flag className="w-8 h-8 text-gold-400" />
                </div>
                <h2 className="text-4xl md:text-5xl font-bold">Our Mission</h2>
                <p className="text-xl md:text-2xl text-slate-300 leading-relaxed font-light">
                    To bridge the industry-academia gap by providing accessible, high-quality training in <span className="text-gold-400 font-semibold">Industry 4.0 technologies</span>, fostering a culture of hands-on learning in schools and colleges.
                </p>
            </div>

        </div>
      </Slide>

      <Slide theme="accent" className="text-center">
        <div className="max-w-4xl mx-auto">
            <Heart className="w-20 h-20 text-teal-400 mx-auto mb-8" />
            <h2 className="text-5xl font-bold mb-8">Core Philosophy</h2>
            <div className="grid md:grid-cols-3 gap-8 text-left">
                <div className="bg-navy-900/50 p-8 rounded-xl backdrop-blur-md">
                    <h3 className="text-xl font-bold text-white mb-2">Innovation First</h3>
                    <p className="text-slate-400">We prioritize new ideas and creative solutions over rote memorization.</p>
                </div>
                <div className="bg-navy-900/50 p-8 rounded-xl backdrop-blur-md">
                    <h3 className="text-xl font-bold text-white mb-2">Hands-on Learning</h3>
                    <p className="text-slate-400">We believe in learning by doing, breaking, and building again.</p>
                </div>
                <div className="bg-navy-900/50 p-8 rounded-xl backdrop-blur-md">
                    <h3 className="text-xl font-bold text-white mb-2">Integrity</h3>
                    <p className="text-slate-400">We are committed to delivering genuine value to students and institutions.</p>
                </div>
            </div>

            <div className="mt-20">
                <p className="text-sm text-slate-500 uppercase tracking-[0.5em] mb-4">Motto</p>
                <h1 className="text-4xl md:text-6xl font-black italic text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-white to-gold-400">
                    "Innovate. Automate. Elevate."
                </h1>
            </div>
        </div>
      </Slide>

    </div>
  );
};

export default VisionMission;