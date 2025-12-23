import React from 'react';
import Slide from '../components/Slide';
import { Network, Cpu, Code, Layers, FileCheck, Target } from 'lucide-react';
import Button from '../components/Button';

const CollegePresentation: React.FC = () => {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll no-scrollbar scroll-smooth">
      
      {/* 1. Title Slide */}
      <Slide theme="dark" className="bg-grid-white/[0.05]">
        <div className="max-w-4xl">
            <h1 className="text-6xl md:text-8xl font-bold mb-6">Empowering <br/><span className="text-gold-500">Higher Education</span></h1>
            <p className="text-2xl text-slate-300 border-l-4 border-teal-500 pl-6 py-2">
                Bridging the gap between academic theory and Industry 4.0 reality.
            </p>
        </div>
      </Slide>

      {/* 2. Industry-Academia Gap */}
      <Slide theme="light">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-5xl font-bold text-navy-900 mb-8">The Great Disconnect</h2>
                <div className="space-y-6">
                    <div className="bg-red-50 p-6 rounded-xl border border-red-100">
                        <h3 className="text-xl font-bold text-red-600 mb-2">The Problem</h3>
                        <p className="text-slate-700">Engineering graduates often lack the practical skills required by modern automation firms. Theory is strong, but application is weak.</p>
                    </div>
                    <div className="bg-teal-50 p-6 rounded-xl border border-teal-100">
                         <h3 className="text-xl font-bold text-teal-700 mb-2">The Spark Innov8 Fix</h3>
                         <p className="text-slate-700">We bring industry-grade hardware and real-time problem statements into the college lab.</p>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-4 opacity-80">
                 <div className="bg-navy-900 h-48 rounded-xl flex items-center justify-center text-white font-bold text-2xl">Theory</div>
                 <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center text-gray-400 font-bold text-2xl">Skills Gap</div>
                 <div className="bg-gray-200 h-48 rounded-xl flex items-center justify-center text-gray-400 font-bold text-2xl">Unemployment</div>
                 <div className="bg-teal-500 h-48 rounded-xl flex items-center justify-center text-navy-900 font-bold text-2xl">Industry</div>
            </div>
        </div>
      </Slide>

      {/* 3. Technical Verticals */}
      <Slide theme="dark">
        <h2 className="text-5xl font-bold mb-16 text-center">Core Technical Verticals</h2>
        <div className="grid md:grid-cols-4 gap-6">
            {[
                { icon: <Cpu className="w-10 h-10"/>, title: "Embedded Systems", desc: "ARM, AVR, RTOS architecture & programming." },
                { icon: <Network className="w-10 h-10"/>, title: "IoT Solutions", desc: "Sensor networks, Cloud integration (AWS/Azure)." },
                { icon: <Code className="w-10 h-10"/>, title: "AI & ML", desc: "Computer Vision and predictive maintenance models." },
                { icon: <Layers className="w-10 h-10"/>, title: "PCB Design", desc: "Industrial grade circuit design and fabrication." }
            ].map((v, i) => (
                <div key={i} className="bg-navy-800 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300 border border-white/5">
                    <div className="text-teal-400 mb-6">{v.icon}</div>
                    <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                    <p className="text-slate-400 text-sm">{v.desc}</p>
                </div>
            ))}
        </div>
      </Slide>

      {/* 4. Project Based Learning */}
      <Slide theme="accent">
         <div className="flex flex-col md:flex-row gap-16">
            <div className="flex-1">
                <h2 className="text-5xl font-bold mb-8">Project-Based Learning</h2>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                    Gone are the days of "Hello World" being enough. Our curriculum is built around Capstone Projects that solve actual industry problems.
                </p>
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold-400 font-bold">1</div>
                        <p className="text-lg">Students identify a problem statement.</p>
                    </div>
                    <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold-400 font-bold">2</div>
                        <p className="text-lg">Design hardware/software architecture.</p>
                    </div>
                    <div className="flex items-center gap-4">
                         <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gold-400 font-bold">3</div>
                        <p className="text-lg">Build prototype under mentor guidance.</p>
                    </div>
                </div>
            </div>
            <div className="flex-1 bg-white/5 rounded-2xl p-8 border border-white/10 flex flex-col justify-center">
                <h3 className="text-2xl font-bold text-teal-400 mb-4">Sample Projects</h3>
                <ul className="space-y-3 text-slate-300">
                    <li>• Smart Agriculture Monitoring System via LoRaWAN</li>
                    <li>• AI-based Traffic Management System</li>
                    <li>• Industrial Home Automation using PLC</li>
                    <li>• Autonomous Line Following & Obstacle Avoidance Bot</li>
                </ul>
            </div>
         </div>
      </Slide>

      {/* 5. MoU & Roadmap */}
      <Slide theme="light">
        <h2 className="text-5xl font-bold text-navy-900 mb-12 text-center">Value Proposition</h2>
        <div className="grid md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
                <FileCheck className="w-16 h-16 text-teal-600 mb-6" />
                <h3 className="text-3xl font-bold text-navy-900 mb-4">MoU Benefits</h3>
                <ul className="space-y-3 text-slate-600 text-lg">
                    <li>✓ Faculty Development Programs (FDP)</li>
                    <li>✓ Establishment of Center of Excellence (CoE)</li>
                    <li>✓ Guest Lectures from Industry Experts</li>
                    <li>✓ Curriculum Upgradation assistance</li>
                </ul>
            </div>
            <div className="bg-navy-900 p-10 rounded-3xl shadow-xl text-white">
                <Target className="w-16 h-16 text-gold-500 mb-6" />
                <h3 className="text-3xl font-bold mb-4">2026 Roadmap</h3>
                <ul className="space-y-3 text-slate-300 text-lg">
                    <li>• Launching "Spark Internships" for top 5% performers.</li>
                    <li>• Pan-state Innovation Hackathon.</li>
                    <li>• Direct placement assistance with Green Automation partners.</li>
                </ul>
            </div>
        </div>
        <div className="mt-12 text-center">
            <Button variant="primary" onClick={() => alert("Contact form would open here.")}>Partner With Us</Button>
        </div>
      </Slide>

    </div>
  );
};

export default CollegePresentation;