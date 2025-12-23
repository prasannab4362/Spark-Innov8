import React from 'react';
import Slide from '../components/Slide';
import { AlertTriangle, Lightbulb, PenTool, Award, TrendingUp, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const SchoolPresentation: React.FC = () => {
  return (
    <div className="snap-y snap-mandatory h-screen overflow-y-scroll no-scrollbar scroll-smooth">
      
      {/* 1. Title Slide */}
      <Slide theme="dark" className="text-center">
        <h1 className="text-7xl font-bold mb-6 tracking-tight">Spark Innov8 <span className="text-teal-400">for Schools</span></h1>
        <p className="text-2xl text-slate-400 max-w-3xl mx-auto">Transforming K-12 education with Industry 4.0 Labs and Future Skills.</p>
        <div className="mt-12 animate-bounce">
            <span className="text-sm text-slate-500 uppercase tracking-widest">Scroll to begin presentation</span>
        </div>
      </Slide>

      {/* 2. Problem */}
      <Slide theme="light">
        <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
                <div className="bg-red-50 w-20 h-20 rounded-2xl flex items-center justify-center mb-8">
                    <AlertTriangle className="w-10 h-10 text-red-500" />
                </div>
                <h2 className="text-5xl font-bold text-navy-900 mb-6">The Current Challenge</h2>
                <div className="space-y-6 text-xl text-slate-700">
                    <p>Traditional education focuses heavily on <strong className="text-red-500">rote learning</strong> and theoretical knowledge.</p>
                    <p>Students graduate without exposure to the technologies that run the modern world.</p>
                    <div className="p-6 bg-slate-100 rounded-lg border-l-4 border-red-500 mt-8">
                        <p className="italic">"We are preparing students for jobs that don't exist yet, using technologies that haven't been invented."</p>
                    </div>
                </div>
            </div>
            <div className="flex-1 h-full flex justify-center">
                 <img src="https://picsum.photos/seed/school_problem/600/400" alt="Students looking bored" className="rounded-2xl shadow-2xl grayscale hover:grayscale-0 transition-all duration-500" />
            </div>
        </div>
      </Slide>

      {/* 3. Why Industry 4.0 */}
      <Slide theme="accent">
        <h2 className="text-5xl font-bold mb-12">Why Industry 4.0 Matters?</h2>
        <div className="grid md:grid-cols-3 gap-8">
            {[
                { title: "Automation", desc: "Robots and AI are replacing repetitive tasks." },
                { title: "Connectivity", desc: "IoT is connecting billions of devices globally." },
                { title: "Smart Decisions", desc: "Data analytics is driving every business decision." }
            ].map((card, i) => (
                <div key={i} className="bg-navy-900 p-8 rounded-xl border border-white/10 hover:border-teal-500/50 transition-all duration-300">
                    <h3 className="text-2xl font-bold text-teal-400 mb-4">{card.title}</h3>
                    <p className="text-slate-300 text-lg">{card.desc}</p>
                </div>
            ))}
        </div>
      </Slide>

      {/* 4. What is Spark Innov8 */}
      <Slide theme="light">
        <div className="grid md:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-5xl font-bold text-navy-900 mb-8">The Spark Innov8 Solution</h2>
                <p className="text-xl text-slate-700 mb-6">We don't just teach code; we build mindsets.</p>
                <ul className="space-y-6">
                    <li className="flex items-start gap-4">
                        <div className="bg-teal-100 p-3 rounded-lg"><Lightbulb className="w-6 h-6 text-teal-600" /></div>
                        <div>
                            <h4 className="text-xl font-bold text-navy-900">Innovation Labs</h4>
                            <p className="text-slate-600">Physical spaces equipped with kits, sensors, and bots.</p>
                        </div>
                    </li>
                    <li className="flex items-start gap-4">
                        <div className="bg-blue-100 p-3 rounded-lg"><PenTool className="w-6 h-6 text-blue-600" /></div>
                        <div>
                            <h4 className="text-xl font-bold text-navy-900">Maker Culture</h4>
                            <p className="text-slate-600">DIY approach where failure is part of learning.</p>
                        </div>
                    </li>
                </ul>
            </div>
             <div className="bg-navy-900 p-12 rounded-3xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500 rounded-full blur-[100px] opacity-20"></div>
                <h3 className="text-3xl font-bold mb-6">Curriculum Focus</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div className="border border-white/20 p-4 rounded-lg">Robotics</div>
                    <div className="border border-white/20 p-4 rounded-lg">Coding (Python/C++)</div>
                    <div className="border border-white/20 p-4 rounded-lg">3D Printing</div>
                    <div className="border border-white/20 p-4 rounded-lg">IoT Basics</div>
                </div>
             </div>
        </div>
      </Slide>

      {/* 5. 21st Century Skills */}
      <Slide theme="dark">
        <h2 className="text-5xl font-bold mb-16 text-center">Developing the <span className="text-gold-400">4Cs</span></h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
                { l: "C", t: "Critical Thinking", d: "Solving complex problems systematically." },
                { l: "C", t: "Creativity", d: "Thinking outside the box to innovate solutions." },
                { l: "C", t: "Collaboration", d: "Working effectively in team environments." },
                { l: "C", t: "Communication", d: "Articulating ideas clearly and persuasively." }
            ].map((c, i) => (
                <div key={i} className="bg-white/5 backdrop-blur-sm p-8 rounded-2xl border-t-4 border-teal-500 hover:bg-white/10 transition-colors">
                    <div className="text-6xl font-black text-white/10 mb-4">{c.l}</div>
                    <h3 className="text-2xl font-bold text-white mb-3">{c.t}</h3>
                    <p className="text-slate-400">{c.d}</p>
                </div>
            ))}
        </div>
      </Slide>

      {/* 6. Benefits */}
      <Slide theme="light">
         <h2 className="text-5xl font-bold text-navy-900 mb-12">Benefits for Schools</h2>
         <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <Award className="w-12 h-12 text-gold-500 mb-6" />
                <h3 className="text-2xl font-bold text-navy-900 mb-4">Brand Elevation</h3>
                <p className="text-slate-600">Position your school as a leader in future-tech education, attracting modern parents.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <TrendingUp className="w-12 h-12 text-teal-500 mb-6" />
                <h3 className="text-2xl font-bold text-navy-900 mb-4">Student Success</h3>
                <p className="text-slate-600">Higher engagement rates and better preparedness for competitive exams and future careers.</p>
            </div>
             <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
                <Lightbulb className="w-12 h-12 text-blue-500 mb-6" />
                <h3 className="text-2xl font-bold text-navy-900 mb-4">Turnkey Solution</h3>
                <p className="text-slate-600">We handle setup, curriculum, and trainer training. You focus on administration.</p>
            </div>
         </div>
      </Slide>

      {/* 7. Future Pathway */}
      <Slide theme="accent">
        <div className="flex flex-col items-center justify-center text-center">
             <h2 className="text-6xl font-bold mb-8">The Roadmap to 2026</h2>
             <p className="text-2xl text-slate-300 max-w-3xl mb-12">
                 Schools partnering today will be part of our exclusive <span className="text-white font-bold">National Innovation League</span> by 2026, offering top students internships and incubator access.
             </p>
             <Link to="/vision" className="inline-flex items-center gap-2 text-teal-400 text-xl font-bold hover:text-white transition-colors">
                 See our Vision & Mission <ArrowRight />
             </Link>
        </div>
      </Slide>

    </div>
  );
};

export default SchoolPresentation;