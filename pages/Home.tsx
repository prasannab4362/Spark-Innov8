import React from 'react';
import Slide from '../components/Slide';
import Button from '../components/Button';
import { Cpu, Globe, TrendingUp, Users } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll no-scrollbar scroll-smooth">
      {/* Hero Slide */}
      <Slide theme="dark" className="relative">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-20 right-20 w-96 h-96 bg-teal-500 rounded-full blur-[128px]"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-gold-500 rounded-full blur-[128px]"></div>
        </div>
        
        <div className="space-y-8 animate-fade-in-up">
          <div className="inline-block px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <span className="text-teal-400 font-bold tracking-wider text-sm uppercase">Under Green Automation Solution</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight leading-tight">
            Spark <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">Innov8</span>
          </h1>
          
          <p className="text-2xl md:text-3xl text-slate-300 font-light max-w-3xl">
            Industry 4.0 Skill & Innovation Program.<br />
            <span className="text-white font-semibold">Empowering Future-Ready Students.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-8">
            <Button to="/school" variant="primary">For Schools</Button>
            <Button to="/college" variant="secondary">For Colleges</Button>
            <Button to="/investor" variant="outline">Investor Deck</Button>
          </div>
        </div>
      </Slide>

      {/* Overview Slide */}
      <Slide theme="light">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-5xl font-bold text-navy-900 mb-6">Bridging the Gap Between Education & Industry</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Spark Innov8 is a comprehensive ecosystem designed to integrate advanced technologies like Robotics, AI, and IoT directly into the academic curriculum.
            </p>
            <p className="text-xl text-slate-600 leading-relaxed">
              We move beyond textbooks to provide hands-on, project-based learning that prepares students for the workforce of tomorrow.
            </p>
            
            <ul className="space-y-4 pt-4">
              {[
                "Hands-on Innovation Labs",
                "Industry-Standard Curriculum",
                "Real-world Project Execution"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-lg font-semibold text-navy-800">
                  <div className="w-2 h-2 bg-teal-500 rounded-full" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-navy-50 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
              <Cpu className="w-12 h-12 text-teal-600" />
              <h3 className="text-xl font-bold text-navy-900">Robotics & Embedded</h3>
            </div>
            <div className="bg-navy-900 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
              <Globe className="w-12 h-12 text-teal-400" />
              <h3 className="text-xl font-bold text-white">IoT & Networking</h3>
            </div>
            <div className="bg-gold-100 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
              <TrendingUp className="w-12 h-12 text-gold-600" />
              <h3 className="text-xl font-bold text-navy-900">Future Skills</h3>
            </div>
            <div className="bg-teal-50 p-8 rounded-2xl flex flex-col items-center justify-center text-center space-y-4">
              <Users className="w-12 h-12 text-teal-600" />
              <h3 className="text-xl font-bold text-navy-900">Leadership</h3>
            </div>
          </div>
        </div>
      </Slide>

      {/* Target Audience / Navigation Helper Slide */}
      <Slide theme="accent">
        <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-5xl font-bold mb-6">Choose Your Pathway</h2>
            <p className="text-xl text-slate-300">Detailed presentations tailored to your role.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            <div className="group relative bg-white/5 border border-white/10 p-10 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer">
                <div className="mb-6 bg-teal-500/20 w-16 h-16 rounded-lg flex items-center justify-center text-teal-400">
                    <Users className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Schools</h3>
                <p className="text-slate-400 mb-8">K-12 integration of STEM labs and future-ready skills.</p>
                <Button to="/school" variant="outline" className="w-full justify-center">View Deck</Button>
            </div>

            <div className="group relative bg-white/5 border border-white/10 p-10 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer">
                <div className="mb-6 bg-gold-500/20 w-16 h-16 rounded-lg flex items-center justify-center text-gold-400">
                    <Cpu className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Colleges</h3>
                <p className="text-slate-400 mb-8">Bridging the industry-academia gap with practical tech courses.</p>
                <Button to="/college" variant="outline" className="w-full justify-center">View Deck</Button>
            </div>

            <div className="group relative bg-white/5 border border-white/10 p-10 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer">
                <div className="mb-6 bg-indigo-500/20 w-16 h-16 rounded-lg flex items-center justify-center text-indigo-400">
                    <TrendingUp className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Investors</h3>
                <p className="text-slate-400 mb-8">Business model, growth roadmap, and partnership opportunities.</p>
                <Button to="/investor" variant="outline" className="w-full justify-center">View Deck</Button>
            </div>
        </div>
      </Slide>
    </div>
  );
};

export default Home;