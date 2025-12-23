import React from 'react';
import Slide from '../components/Slide';
import { TrendingUp, PieChart, ShieldCheck, Users, Globe } from 'lucide-react';

const InvestorPresentation: React.FC = () => {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll no-scrollbar scroll-smooth">
      
      {/* 1. Overview */}
      <Slide theme="dark" className="bg-gradient-to-br from-navy-900 to-slate-900">
        <div className="max-w-5xl mx-auto text-center">
            <h1 className="text-6xl md:text-8xl font-bold mb-4 tracking-tight">Investment <br/><span className="text-teal-400">Opportunity</span></h1>
            <p className="text-2xl text-slate-400 mb-8">Scaling Tech Education for the AI Era.</p>
            <div className="flex justify-center gap-8 text-left">
                <div>
                    <p className="text-sm text-slate-500 uppercase">Market</p>
                    <p className="text-xl font-bold text-white">EdTech B2B</p>
                </div>
                <div>
                    <p className="text-sm text-slate-500 uppercase">Focus</p>
                    <p className="text-xl font-bold text-white">Hardware/IoT/AI</p>
                </div>
                <div>
                    <p className="text-sm text-slate-500 uppercase">Stage</p>
                    <p className="text-xl font-bold text-white">Growth</p>
                </div>
            </div>
        </div>
      </Slide>

      {/* 2. Problem/Solution */}
      <Slide theme="light">
        <div className="grid md:grid-cols-2 gap-16">
            <div>
                <h2 className="text-4xl font-bold text-navy-900 mb-6">The Gap</h2>
                <p className="text-xl text-slate-600 mb-8">
                    India produces 1.5M engineers annually, yet only 20% are employable in core sectors. Schools lack infrastructure; Colleges lack updated curriculum.
                </p>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[20%] bg-red-500"></div>
                </div>
                <p className="text-sm text-red-500 mt-2 font-bold">20% Employability Rate</p>
            </div>
            <div>
                <h2 className="text-4xl font-bold text-navy-900 mb-6">The Spark Solution</h2>
                <p className="text-xl text-slate-600 mb-8">
                    An integrated hardware + software ecosystem. We don't just sell kits; we implement a 4-year learning path with measurable outcomes.
                </p>
                <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full w-[90%] bg-teal-500"></div>
                </div>
                <p className="text-sm text-teal-600 mt-2 font-bold">Target: 90% Skill Proficiency</p>
            </div>
        </div>
      </Slide>

      {/* 3. Market & Business Model */}
      <Slide theme="accent">
        <h2 className="text-5xl font-bold mb-12 text-center">Business Model</h2>
        <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="bg-navy-900 p-8 rounded-2xl border border-white/10">
                <Globe className="w-12 h-12 text-teal-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">B2B Institutional</h3>
                <p className="text-slate-400">Recurring revenue via annual Lab setup & maintenance contracts with schools/colleges.</p>
            </div>
            <div className="bg-navy-900 p-8 rounded-2xl border border-white/10">
                <Users className="w-12 h-12 text-gold-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">B2C Workshops</h3>
                <p className="text-slate-400">Weekend bootcamps, summer internships, and certification courses for individual students.</p>
            </div>
            <div className="bg-navy-900 p-8 rounded-2xl border border-white/10">
                <ShieldCheck className="w-12 h-12 text-blue-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-4">Kit Retailing</h3>
                <p className="text-slate-400">Direct sales of proprietary robotic kits and IoT development boards.</p>
            </div>
        </div>
      </Slide>

      {/* 4. Differentiation (The Moat) */}
      <Slide theme="light">
         <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
                <h2 className="text-5xl font-bold text-navy-900 mb-8">Why We Win</h2>
                <ul className="space-y-6">
                    <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                        <div>
                            <h4 className="text-xl font-bold text-navy-900">Industry Backing</h4>
                            <p className="text-slate-600">Green Automation Solution provides real industry problem statements, not just textbook theory.</p>
                        </div>
                    </li>
                    <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                        <div>
                            <h4 className="text-xl font-bold text-navy-900">Physical Presence</h4>
                            <p className="text-slate-600">Unlike pure online EdTechs, we build physical labs, creating high switching costs for clients.</p>
                        </div>
                    </li>
                    <li className="flex gap-4">
                        <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                        <div>
                            <h4 className="text-xl font-bold text-navy-900">Affordability</h4>
                            <p className="text-slate-600">Proprietary hardware manufacturing allows us to price competitively against imported kits.</p>
                        </div>
                    </li>
                </ul>
            </div>
            <div className="flex-1">
                 <div className="bg-slate-100 p-8 rounded-3xl">
                    <PieChart className="w-full h-64 text-navy-800" />
                    <p className="text-center text-slate-500 mt-4 text-sm font-mono">Market Share Projection</p>
                 </div>
            </div>
         </div>
      </Slide>

      {/* 5. Team & Ask */}
      <Slide theme="dark">
        <div className="grid md:grid-cols-2 gap-16">
            <div>
                <h2 className="text-5xl font-bold mb-8">The Ask</h2>
                <p className="text-2xl text-slate-300 mb-8">
                    We are seeking strategic partnerships to expand into 50+ new institutions by 2026.
                </p>
                <div className="space-y-4">
                    <div className="bg-white/5 p-4 rounded-lg border-l-4 border-gold-400">
                        <p className="font-bold text-white">Capital Allocation</p>
                        <p className="text-slate-400">40% Lab Inventory, 30% Team Expansion, 30% Marketing.</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col justify-center">
                 <h3 className="text-3xl font-bold text-teal-400 mb-6">Core Team</h3>
                 <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-700 rounded-full"></div>
                        <div>
                            <p className="font-bold text-lg">Founder</p>
                            <p className="text-slate-400 text-sm">15+ Years in Automation</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-700 rounded-full"></div>
                        <div>
                            <p className="font-bold text-lg">Head of Curriculum</p>
                            <p className="text-slate-400 text-sm">PhD in Robotics</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-700 rounded-full"></div>
                        <div>
                            <p className="font-bold text-lg">Tech Lead</p>
                            <p className="text-slate-400 text-sm">Embedded Systems Expert</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>
      </Slide>

    </div>
  );
};

export default InvestorPresentation;