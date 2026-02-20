'use client';

import {
    Trophy,
    Users,
    BookOpen,
    Building2,
    ArrowRight,
    Star,
    Calendar
} from 'lucide-react';

export default function Dashboard() {
    const facts = [
        {
            icon: <Users className="w-6 h-6 text-blue-500" />,
            label: "Students Enrolled",
            value: "5,000+",
            desc: "Diverse community of learners"
        },
        {
            icon: <BookOpen className="w-6 h-6 text-emerald-500" />,
            label: "Courses Offered",
            value: "50+",
            desc: "Across Engineering & Management"
        },
        {
            icon: <Trophy className="w-6 h-6 text-amber-500" />,
            label: "Awards Won",
            value: "120+",
            desc: "Excellence in various fields"
        },
        {
            icon: <Building2 className="w-6 h-6 text-purple-500" />,
            label: "Campus Area",
            value: "25 Acres",
            desc: "State-of-the-art infrastructure"
        }
    ];

    const accomplishments = [
        {
            title: "NAAC A+ Accreditation",
            category: "Academic Excellence",
            image: "https://placehold.co/600x400/002147/FFF?text=NAAC+A%2B",
            description: "Awarded the prestigious A+ grade by NAAC for our commitment to quality education and infrastructure."
        },
        {
            title: "National Innovation Award",
            category: "Research",
            image: "https://placehold.co/600x400/FFD700/002147?text=Innovation+Award",
            description: "Recognized among top 10 engineering colleges for student-led innovation and patent filings."
        },
        {
            title: "100% Placement Record",
            category: "Career",
            image: "https://placehold.co/600x400/0f172a/FFF?text=Placement+Record",
            description: "Achieved 100% placement for the class of 2025 with an average package of 8 LPA."
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-100">

            {/* Navigation Bar */}
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-2">
                            <div className="bg-blue-900 text-white p-1.5 rounded-lg">
                                <Building2 size={20} />
                            </div>
                            <span className="font-bold text-xl tracking-tight text-blue-950">RRCE Portland</span>
                        </div>
                        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
                            <a href="#" className="hover:text-blue-600 transition-colors">Academics</a>
                            <a href="#" className="hover:text-blue-600 transition-colors">Campus Life</a>
                            <a href="#" className="hover:text-blue-600 transition-colors">Placements</a>
                            <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs ring-2 ring-white shadow-sm">
                                JD
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white border-b border-slate-200">
                <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] bg-[size:20px_20px]"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 relative">
                    <div className="text-center max-w-3xl mx-auto">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold uppercase tracking-wide mb-6 border border-blue-100">
                            <Star size={12} className="fill-blue-700" />
                            Welcome to Excellence
                        </div>
                        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-6">
                            Shaping the Future of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Engineering</span>
                        </h1>
                        <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed">
                            Empowering students with world-class education, cutting-edge research opportunities, and a vibrant campus life designed for holistic growth.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 hover:shadow-blue-300 active:scale-95">
                                Explore Courses
                                <ArrowRight size={18} />
                            </button>
                            <button className="inline-flex justify-center items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-700 font-semibold border border-slate-200 hover:bg-slate-50 transition-all active:scale-95">
                                Virtual Tour
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Quick Stats */}
            <div className="py-12 bg-white border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {facts.map((fact, index) => (
                            <div key={index} className="flex items-start gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors cursor-default group">
                                <div className="p-3 rounded-lg bg-slate-50 group-hover:bg-white group-hover:shadow-md transition-all ring-1 ring-slate-100">
                                    {fact.icon}
                                </div>
                                <div>
                                    <p className="text-2xl font-bold text-slate-900">{fact.value}</p>
                                    <p className="text-sm font-semibold text-slate-700">{fact.label}</p>
                                    <p className="text-xs text-slate-500 mt-1">{fact.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Accomplishments Section */}
            <div className="py-20 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                        <div className="max-w-2xl">
                            <h2 className="text-3xl font-bold text-slate-900 mb-4">Our Accomplishments</h2>
                            <p className="text-slate-600 text-lg">
                                Celebrating moments of pride, innovation, and academic brilliance that define our legacy.
                            </p>
                        </div>
                        <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center gap-2 group">
                            View all achievements
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {accomplishments.map((item, index) => (
                            <div key={index} className="group bg-white rounded-2xl overflow-hidden border border-slate-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
                                <div className="relative h-48 overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-800 border border-white/50 shadow-sm">
                                        {item.category}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                                        {item.title}
                                    </h3>
                                    <p className="text-slate-600 text-sm leading-relaxed mb-4">
                                        {item.description}
                                    </p>
                                    <div className="flex items-center text-slate-400 text-xs font-medium gap-2">
                                        <Calendar size={14} />
                                        <span>Updated recently</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white border-t border-slate-200 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2 text-slate-900 font-bold">
                        <Building2 size={24} className="text-blue-900" />
                        <span>RRCE Portland</span>
                    </div>
                    <p className="text-slate-500 text-sm">
                        © {new Date().getFullYear()} RajaRajeswari College of Engineering. All rights reserved.
                    </p>
                </div>
            </footer>
        </div>
    );
}
