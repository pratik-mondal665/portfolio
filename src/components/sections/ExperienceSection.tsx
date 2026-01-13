"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, Building2 } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";

const experiences = [
    {
        title: "Assistant Professor",
        institution: "SRM Institute of Science & Technology",
        location: "Kattankulathur, Chennai",
        department: "Department of ECE, College of Engineering and Technology",
        period: "December 2023 - Present",
        current: true,
        highlights: [
            "Category I University, NAAC A++ Grade",
            "NIRF Ranking: 13 (Engineering)",
            "Research focus on Microwave circuits and RF systems",
        ],
    },
    {
        title: "Assistant Professor",
        institution: "Gayatri Vidya Parishad College of Engineering (Autonomous)",
        location: "Visakhapatnam",
        department: "Department of ECE",
        period: "December 2019 - November 2023",
        highlights: [
            "4 years of teaching and research experience",
            "Published multiple research papers",
        ],
    },
    {
        title: "Assistant Professor",
        institution: "Vel-Tech Rangarajan Dr. Sagunthala R&D Institute of Science and Technology",
        location: "Chennai",
        department: "Department of ECE",
        period: "July 2019 - November 2019",
        highlights: [
            "Research and development institution",
        ],
    },
    {
        title: "Sr. Assistant Professor",
        institution: "Madanapalle Institute of Technology & Science (Autonomous)",
        location: "Madanapalle",
        department: "Department of ECE",
        period: "February 2018 - June 2019",
        highlights: [
            "Senior faculty position",

        ],
    },
];

export function ExperienceSection() {
    return (
        <section id="experience" className="relative py-24 md:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-warm-stone/5 to-background" />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-gold text-sm uppercase tracking-widest mb-4 block">
                        Career Journey
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Academic <span className="text-gradient">Experience</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-gold to-accent-amber mx-auto rounded-full" />
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {/* Timeline line */}
                    <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-accent-amber via-accent-gold to-accent-teal transform md:-translate-x-1/2" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-12 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Timeline dot */}
                            <div className="absolute left-0 md:left-1/2 w-4 h-4 rounded-full bg-accent-amber border-4 border-background transform -translate-x-1/2 md:-translate-x-1/2 z-10">
                                {exp.current && (
                                    <span className="absolute inset-0 rounded-full bg-accent-amber animate-ping opacity-50" />
                                )}
                            </div>

                            {/* Content */}
                            <div className={`flex-1 ml-8 md:ml-0 ${index % 2 === 0 ? "md:pr-12" : "md:pl-12"}`}>
                                <GlassmorphismCard className={`p-6 ${exp.current ? "border-accent-amber/40" : ""}`}>
                                    {exp.current && (
                                        <span className="inline-flex items-center gap-1 text-xs bg-accent-amber/20 text-accent-amber px-2 py-0.5 rounded-full mb-3">
                                            <span className="w-1.5 h-1.5 bg-accent-amber rounded-full animate-pulse" />
                                            Current Position
                                        </span>
                                    )}

                                    <h3 className="heading-sm text-foreground mb-2">{exp.title}</h3>

                                    <div className="flex items-start gap-2 text-accent-amber mb-1">
                                        <Building2 className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span className="font-medium text-sm sm:text-base leading-tight">{exp.institution}</span>
                                    </div>

                                    <p className="text-sm text-foreground-muted mb-2">{exp.department}</p>

                                    <div className="flex flex-wrap gap-4 text-xs text-foreground-dim mb-4">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="w-3 h-3" />
                                            {exp.period}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />
                                            {exp.location}
                                        </span>
                                    </div>

                                    <ul className="space-y-1">
                                        {exp.highlights.map((highlight, i) => (
                                            <li key={i} className="text-sm text-foreground-muted flex items-start gap-2">
                                                <span className="w-1 h-1 rounded-full bg-accent-gold mt-2 shrink-0" />
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </GlassmorphismCard>
                            </div>

                            {/* Spacer for alternating layout */}
                            <div className="hidden md:block flex-1" />
                        </motion.div>
                    ))}
                </div>

                {/* Total Experience */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false }}
                    className="text-center mt-8"
                >
                    <GlassmorphismCard className="inline-flex items-center gap-4 px-8 py-4">
                        <Briefcase className="w-6 h-6 text-accent-amber" />
                        <div className="text-left">
                            <p className="text-2xl font-bold text-gradient">7+ Years</p>
                            <p className="text-sm text-foreground-muted">Total Teaching Experience</p>
                        </div>
                    </GlassmorphismCard>
                </motion.div>
            </div>

            {/* Decorative */}
            <div className="absolute top-1/4 -right-20 w-40 h-40 bg-accent-gold/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -left-20 w-40 h-40 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
