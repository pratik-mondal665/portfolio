"use client";

import { motion } from "framer-motion";
import { GraduationCap, Cpu, Radio, FlaskConical, BookOpen, Users } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";

const education = [
    {
        degree: "Ph.D.",
        field: "Electronics & Telecommunication Engineering",
        institution: "IIEST Shibpur",
        year: "2018",
        thesis: "Some Studies on Design and Development of Microwave Integrated Circuits",
    },
    {
        degree: "M.E.",
        field: "Electronics & Telecommunication Engineering",
        institution: "IIEST Shibpur",
        year: "2012",
    },
    {
        degree: "B.E.",
        field: "Electronics & Communication Engineering",
        institution: "The University of Burdwan",
        year: "2010",
    },
];

const researchInterests = [
    { icon: Radio, title: "Microwave Circuits", description: "Passive microwave circuit design and optimization" },
    { icon: Cpu, title: "Coplanar Waveguide", description: "CPW-based filter and power divider design" },
    { icon: FlaskConical, title: "Metamaterials", description: "CRLH transmission lines and applications" },
    { icon: BookOpen, title: "Defected Structures", description: "DGS and DMS for circuit miniaturization" },
];

const technicalSkills = [
    "Zealand IE3D",
    "Ansys HFSS",
    "CST Studio",
    "MATLAB",
    "QUCS",
    "LT Spice",
    "Easy EDA",
];

export function AboutSection() {
    return (
        <section id="about" className="relative py-24 md:py-32 overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/20 to-background" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-amber text-sm uppercase tracking-widest mb-4 block">
                        About Me
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Academic <span className="text-gradient">Background</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-amber to-accent-gold mx-auto rounded-full" />
                </motion.div>

                {/* Main Content */}
                <div className="grid lg:grid-cols-2 gap-12 mb-16">
                    {/* Left Column: Bio & Education */}
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="space-y-6"
                    >
                        <GlassmorphismCard className="p-8">
                            <h3 className="heading-md text-foreground mb-4">
                                Welcome! 👋
                            </h3>
                            <div className="space-y-4 text-foreground-muted body-md">
                                <p>
                                    I&apos;m <span className="text-accent-amber font-semibold">Dr. Pratik Mondal</span>,
                                    an Assistant Professor at the Department of Electronics and Communication Engineering,
                                    <span className="text-foreground"> SRM Institute of Science and Technology</span>, Chennai.
                                </p>
                                <p>
                                    My research focuses on <span className="text-accent-teal">Microwave Passive Circuits</span>,
                                    including bandpass filters, power dividers, and couplers using innovative techniques
                                    like <span className="text-accent-gold">Defected Ground Structures</span> and
                                    <span className="text-accent-amber"> Metamaterial-based designs</span>.
                                </p>
                            </div>
                        </GlassmorphismCard>

                        {/* Education Timeline */}
                        <GlassmorphismCard className="p-6">
                            <h4 className="text-sm font-semibold text-accent-amber uppercase tracking-wider mb-4 flex items-center gap-2">
                                <GraduationCap className="w-5 h-5" />
                                Education
                            </h4>
                            <div className="space-y-4">
                                {education.map((edu, index) => (
                                    <div
                                        key={index}
                                        className="relative pl-4 border-l-2 border-accent-amber/30 hover:border-accent-amber transition-colors"
                                    >
                                        <div className="absolute -left-[5px] top-1 w-2 h-2 rounded-full bg-accent-amber" />
                                        <div className="flex flex-wrap items-baseline gap-2 mb-1">
                                            <span className="text-foreground font-semibold">{edu.degree}</span>
                                            <span className="text-accent-gold text-sm">{edu.year}</span>
                                        </div>
                                        <p className="text-sm text-foreground-muted">{edu.field}</p>
                                        <p className="text-xs text-foreground-dim">{edu.institution}</p>
                                        {edu.thesis && (
                                            <p className="text-xs text-foreground-dim mt-1 italic">
                                                Thesis: &quot;{edu.thesis}&quot;
                                            </p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </GlassmorphismCard>
                    </motion.div>

                    {/* Right Column: Research Interests */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                        viewport={{ once: false, amount: 0.2 }}
                        className="space-y-6"
                    >
                        <GlassmorphismCard className="p-6">
                            <h4 className="text-sm font-semibold text-accent-teal uppercase tracking-wider mb-4 flex items-center gap-2">
                                <FlaskConical className="w-5 h-5" />
                                Research Interests
                            </h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {researchInterests.map((interest, index) => (
                                    <motion.div
                                        key={interest.title}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        viewport={{ once: false }}
                                        className="p-4 rounded-xl bg-white/60 border border-glass-border hover:border-accent-amber/30 transition-colors group"
                                    >
                                        <div className="p-2 rounded-lg bg-accent-amber/10 w-fit mb-3 group-hover:scale-110 transition-transform">
                                            <interest.icon className="w-5 h-5 text-accent-amber" />
                                        </div>
                                        <h5 className="text-foreground font-semibold mb-1">{interest.title}</h5>
                                        <p className="text-xs text-foreground-muted">{interest.description}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </GlassmorphismCard>

                        {/* PhD Supervision */}
                        <GlassmorphismCard className="p-6">
                            <h4 className="text-sm font-semibold text-accent-gold uppercase tracking-wider mb-4 flex items-center gap-2">
                                <Users className="w-5 h-5" />
                                PhD Student Guidance
                            </h4>
                            <div className="p-4 rounded-xl bg-white/60 border border-glass-border">
                                <p className="text-foreground font-medium">Mr. Bhanu Prasad Eppe</p>
                                <p className="text-sm text-foreground-muted">Co-Supervisor</p>
                                <p className="text-xs text-foreground-dim mt-1">
                                    Enrollment: DT20EC010, NIT Mizoram
                                </p>
                            </div>
                        </GlassmorphismCard>
                    </motion.div>
                </div>

                {/* Technical Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: false, amount: 0.2 }}
                >
                    <p className="text-center text-sm text-foreground-muted mb-6 uppercase tracking-widest">
                        🛠️ Technical Competencies:
                    </p>
                    <div className="flex flex-wrap justify-center gap-3">
                        {technicalSkills.map((skill) => (
                            <motion.span
                                key={skill}
                                whileHover={{ y: -2, scale: 1.05 }}
                                className="px-5 py-2.5 rounded-full text-sm bg-white/80 shadow-sm border border-glass-border text-foreground-muted hover:border-accent-amber/50 hover:text-foreground transition-all cursor-default"
                            >
                                {skill}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>

                {/* Decorative Elements */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />
            </div>
        </section>
    );
}
