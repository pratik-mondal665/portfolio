"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ExternalLink, User, Building } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import { MagneticButton } from "@/components/ui/MagneticButton";

const contactInfo = [
    {
        icon: Mail,
        label: "Email (Personal)",
        value: "pratik665@gmail.com",
        href: "mailto:pratik665@gmail.com",
    },
    {
        icon: Mail,
        label: "Email (Official)",
        value: "pratikm@srmist.edu.in",
        href: "mailto:pratikm@srmist.edu.in",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+91 9836131977",
        href: "tel:+919836131977",
    },
    {
        icon: MapPin,
        label: "Office",
        value: "Room No. TP 1015, Tech Park, SRMIST",
    },
];

const references = [
    {
        name: "Prof. Dr. Susanta Kumar Parui",
        title: "Professor and Head",
        department: "Dept. of Electronics & Telecomm. Engg.",
        institution: "IIEST Shibpur, Howrah-711103, West Bengal",
        email: "susanta_p@telecom.iiests.ac.in",
        url: "https://www.iiests.ac.in/IIEST/Faculty/telecom-susanta_p",
    },
    {
        name: "Dr. Bappaditya Mandal",
        title: "Researcher",
        department: "Microwaves in Medical Engineering Group",
        institution: "Angstrom Laboratory, Uppsala University, Sweden",
        email: "bappaditya.mandal@angstrom.uu.se",
        url: "https://katalog.uu.se/profile/?id=N19-548",
    },
];

export function ContactSection() {
    return (
        <section id="contact" className="relative py-24 md:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/20 to-background" />

            <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-green text-sm uppercase tracking-widest mb-4 block">
                        Get In Touch
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Contact <span className="text-gradient">Information</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-amber to-accent-green mx-auto rounded-full" />
                </motion.div>

                {/* Contact Cards */}
                <div className="grid md:grid-cols-2 gap-6 mb-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: false }}
                    >
                        <GlassmorphismCard className="p-6 h-full">
                            <h3 className="heading-sm text-foreground mb-6">Contact Details</h3>
                            <div className="space-y-4">
                                {contactInfo.map((info, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, y: 10 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        viewport={{ once: false }}
                                        className="flex items-start gap-4"
                                    >
                                        <div className="p-2 rounded-lg bg-accent-amber/10 shrink-0">
                                            <info.icon className="w-5 h-5 text-accent-amber" />
                                        </div>
                                        <div>
                                            <p className="text-xs text-foreground-dim uppercase tracking-wider mb-1">
                                                {info.label}
                                            </p>
                                            {info.href ? (
                                                <a
                                                    href={info.href}
                                                    className="text-foreground hover:text-accent-amber transition-colors"
                                                >
                                                    {info.value}
                                                </a>
                                            ) : (
                                                <p className="text-foreground">{info.value}</p>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="mt-8 pt-6 border-t border-glass-border">
                                <MagneticButton href="mailto:pratikm@srmist.edu.in" variant="primary" size="lg" className="w-full">
                                    <Mail className="w-5 h-5" />
                                    Send Email
                                </MagneticButton>
                            </div>
                        </GlassmorphismCard>
                    </motion.div>

                    {/* Institution */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: false }}
                    >
                        <GlassmorphismCard className="p-6 h-full">
                            <h3 className="heading-sm text-foreground mb-6 flex items-center gap-2">
                                <Building className="w-5 h-5 text-accent-teal" />
                                Institution
                            </h3>
                            <div className="p-4 rounded-xl bg-white/60 border border-glass-border">
                                <h4 className="text-foreground font-semibold text-lg mb-2">
                                    SRM Institute of Science & Technology
                                </h4>
                                <p className="text-foreground-muted text-sm mb-2">
                                    Department of Electronics & Communication Engineering
                                </p>
                                <p className="text-foreground-muted text-sm mb-2">
                                    College of Engineering and Technology
                                </p>
                                <div className="flex flex-wrap gap-2 mt-4">
                                    <span className="text-xs bg-accent-amber/20 text-accent-amber px-2 py-1 rounded-full">
                                        Category I University
                                    </span>
                                    <span className="text-xs bg-accent-teal/20 text-accent-teal px-2 py-1 rounded-full">
                                        NAAC A++ Grade
                                    </span>
                                    <span className="text-xs bg-accent-gold/20 text-accent-gold px-2 py-1 rounded-full">
                                        NIRF Rank: 13 (Engineering)
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6">
                                <p className="text-sm text-foreground-dim mb-2">Address:</p>
                                <p className="text-foreground-muted text-sm">
                                    Kattankulathur – 603203<br />
                                    Chennai, Tamil Nadu, India
                                </p>
                            </div>
                        </GlassmorphismCard>
                    </motion.div>
                </div>

                {/* References */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false }}
                >
                    <h3 className="heading-sm text-foreground mb-6 text-center">References</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                        {references.map((ref, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: false }}
                            >
                                <GlassmorphismCard className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-2 rounded-lg bg-accent-gold/10 shrink-0">
                                            <User className="w-5 h-5 text-accent-gold" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-foreground font-semibold">{ref.name}</h4>
                                            <p className="text-sm text-accent-amber">{ref.title}</p>
                                            <p className="text-xs text-foreground-muted mt-1">{ref.department}</p>
                                            <p className="text-xs text-foreground-dim">{ref.institution}</p>

                                            <div className="flex flex-wrap gap-3 mt-3">
                                                <a
                                                    href={`mailto:${ref.email}`}
                                                    className="inline-flex items-center gap-1 text-xs text-foreground-muted hover:text-accent-amber transition-colors"
                                                >
                                                    <Mail className="w-3 h-3" />
                                                    {ref.email}
                                                </a>
                                                <a
                                                    href={ref.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-xs text-accent-teal hover:text-accent-amber transition-colors"
                                                >
                                                    <ExternalLink className="w-3 h-3" />
                                                    Profile
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </GlassmorphismCard>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    viewport={{ once: false }}
                    className="text-center mt-16 pt-8 border-t border-glass-border"
                >
                    <p className="text-foreground-dim text-sm">
                        © {new Date().getFullYear()} Dr. Pratik Mondal. All rights reserved.
                    </p>
                </motion.div>
            </div>

            {/* Decorative */}
            <div className="absolute top-1/4 -left-20 w-60 h-60 bg-accent-green/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/4 -right-20 w-60 h-60 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
