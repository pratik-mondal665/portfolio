"use client";

import { motion } from "framer-motion";
import { ArrowDown, Mail, Phone, MapPin, BookOpen, Award, GraduationCap } from "lucide-react";
import { FloatingParticles } from "@/components/ui/FloatingParticles";
import { MagneticButton } from "@/components/ui/MagneticButton";

export function HeroSection() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20 pb-10 md:py-0">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute inset-0 bg-dots opacity-20" />
            <div className="hidden md:block">
                <FloatingParticles quantity={35} />
            </div>
            <div className="block md:hidden">
                <FloatingParticles quantity={12} />
            </div>

            {/* Radial gradient overlay */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,var(--background)_80%)]" />

            {/* Wave decoration */}
            <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-accent-amber/5 to-transparent" />

            {/* Content */}
            <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                {/* Status Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-glass-border shadow-sm mb-8"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-amber opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-amber"></span>
                    </span>
                    <span className="text-sm text-foreground-muted">
                        Assistant Professor | ECE @ SRMIST
                    </span>
                </motion.div>

                {/* Name */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.7, delay: 0.1 }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <h1 className="heading-xl mb-4 text-center">
                        <span className="bg-gradient-to-r from-amber-400 via-amber-500 to-yellow-500 bg-clip-text text-transparent">
                            Dr. Pratik Mondal
                        </span>
                    </h1>
                </motion.div>

                {/* Titles */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="mb-6"
                >
                    <div className="flex flex-wrap justify-center items-center gap-2 text-lg md:text-xl text-foreground-muted">
                        <span className="flex items-center gap-2">
                            <GraduationCap className="w-5 h-5 text-accent-amber" />
                            Ph.D. in Electronics Engineering
                        </span>
                        <span className="hidden sm:inline text-foreground-dim">•</span>
                        <span>Microwave Circuits</span>
                        <span className="hidden sm:inline text-foreground-dim">•</span>
                        <span className="text-accent-teal">RF Systems</span>
                    </div>
                </motion.div>

                {/* Bio */}
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="body-lg text-foreground-muted max-w-2xl mx-auto mb-6"
                >
                    Researcher specializing in <span className="text-foreground">Microwave Passive Circuits</span>,{" "}
                    <span className="text-accent-amber">Coplanar Waveguide Circuits</span>,{" "}
                    <span className="text-accent-teal">Metamaterials</span>, and{" "}
                    <span className="text-accent-gold">Defected Ground Structures</span>.
                </motion.p>

                {/* Quick Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto mb-8"
                >
                    {[
                        { icon: BookOpen, label: "15+ Publications", color: "text-accent-amber" },
                        { icon: Award, label: "IEEE Senior Member", color: "text-accent-teal" },
                        { icon: GraduationCap, label: "IETE Fellow", color: "text-accent-gold" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-glass-border shadow-sm"
                        >
                            <stat.icon className={`w-4 h-4 ${stat.color}`} />
                            <span className="text-sm text-foreground-muted">{stat.label}</span>
                        </div>
                    ))}
                </motion.div>

                {/* Contact Info Pills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="flex flex-col sm:flex-row flex-wrap justify-center gap-2 sm:gap-3 mb-10 py-2"
                >
                    <a
                        href="mailto:pratikm@srmist.edu.in"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-glass-border shadow-sm text-sm text-foreground-muted hover:text-accent-amber hover:border-accent-amber/50 transition-all"
                    >
                        <Mail className="w-4 h-4" />
                        pratikm@srmist.edu.in
                    </a>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-glass-border shadow-sm text-sm text-foreground-muted">
                        <Phone className="w-4 h-4" />
                        +91 9836131977
                    </span>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-glass-border shadow-sm text-sm text-foreground-muted">
                        <MapPin className="w-4 h-4" />
                        Room TP 1015, SRMIST Chennai
                    </span>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
                >
                    <MagneticButton
                        href="#publications"
                        variant="primary"
                        size="lg"
                        onClick={() => {
                            document.querySelector("#publications")?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        <BookOpen className="w-5 h-5" />
                        View Publications
                    </MagneticButton>

                    <MagneticButton
                        href="#contact"
                        variant="secondary"
                        size="lg"
                        onClick={() => {
                            document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
                        }}
                    >
                        <Mail className="w-5 h-5" />
                        Contact Me
                    </MagneticButton>
                </motion.div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    viewport={{ once: false }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="flex flex-col items-center gap-2 text-foreground-dim"
                    >
                        <span className="text-xs uppercase tracking-widest">Scroll</span>
                        <ArrowDown className="w-4 h-4" />
                    </motion.div>
                </motion.div>
            </div>

            {/* Decorative elements */}
            <div className="absolute top-1/4 left-10 w-32 h-32 bg-accent-amber/10 rounded-full blur-3xl" />
            <div className="absolute bottom-1/4 right-10 w-40 h-40 bg-accent-teal/10 rounded-full blur-3xl" />
            <div className="absolute top-1/2 right-1/4 w-24 h-24 bg-accent-gold/10 rounded-full blur-3xl" />
        </section>
    );
}
