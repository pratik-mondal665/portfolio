"use client";

import { motion } from "framer-motion";
import { BookOpen, FileText, Presentation, ExternalLink, ChevronDown, ChevronUp } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";
import { useState } from "react";

const journals = [
    { title: "Design of a Graphene‑Based Ultra‑Wideband Polarization‑Insensitive Absorber for Terahertz Applications", journal: "Plasmonics, Springer Nature", year: "2025" },
    { title: "Design of an Equal Microstrip Wideband Power Divider With Embedding Coupled Lines and Cross Resonating Structures", journal: "Int. Journal of Communication Systems", year: "2025" },
    { title: "Size Reduction of Wilkinson Power Divider using a Combination of Parallel Coupled Lines and Defective Microstrip Structures", journal: "Advanced Electromagnetics", year: "2024" },
    { title: "Design and analysis of a small size triple band printed antenna for 3G/4G/5G/future 5.8G IoT applications", journal: "Int. Journal of Communication Systems", year: "2024" },
    { title: "Design of Dual Band Monopole Antenna for Bluetooth and Ultra-Wide Band With Triple Notch Using EBG Structure", journal: "Revue Roumaine Des Sciences Techniques", year: "2022" },
    { title: "Design and Analysis of a Small-Size, Flag-Shape UWB Antenna with Dual Notch Band Using Mushroom Structure", journal: "Journal of Circuits, Systems and Computers", year: "2022" },
    { title: "Design of UWB Antenna With Dual Notch Band Using Single EBG Structure", journal: "Telecommunications and Radio Engineering", year: "2021" },
    { title: "Conductor Backed CPW Bandpass Filter using Vertically Loaded Coupled Open-ended Stubs", journal: "ACES Journal", year: "2020" },
    { title: "Design of CPW fed UWB Antenna with Dual Notch Band Using T-Shape Stub", journal: "Telecommunications and Radio Engineering", year: "2020" },
    { title: "Multi-Mode Resonator based Broadband Power Divider, Tunable upto UWB", journal: "Microwave and Optical Technology Letter, Wiley", year: "2016" },
    { title: "Improvement of Stop-Band Performance of a CPW Bandpass Filter using DGS", journal: "Microwave and Optical Technology Letter, Wiley", year: "2016" },
    { title: "Design of a CRLH-TL based Bandpass Filter with Floating Slot Approach and suppression of spurious using DMS", journal: "Journal of Computational Electronics, Springer", year: "2015" },
    { title: "Design of coplanar waveguide band-pass filter for S-band application", journal: "The JOE, The IET", year: "2015" },
];

const bookChapters = [
    { title: "Design of Broadband Planar Couplers Using an Existing Filter Design Approach", book: "Advances in Microwave Engineering, CRC Press", year: "2024" },
    { title: "CPW Wide-band Bandpass Filter using Combination of Series Open and Folded Shunt Short Stubs", book: "Advances in Smart Communication Technology, Springer", year: "2021" },
    { title: "Two Step Coupled Gap Resonators and Its Application as a Bandpass Filter", book: "Nanoelectronics, Circuits and Communication Systems, Springer", year: "2019" },
    { title: "Design of Microstrip Lowpass Filter in Combination with DGS and DMS", book: "Computational Adv. in Communication Circuits & Systems, Springer", year: "2015" },
];

const conferences = [
    { title: "Two-element MIMO Antenna Design for 5G Communication Applications", conference: "IEEE RAEEUCCI 2025", year: "2025", award: true },
    { title: "Design of an Ultra-Wideband Power Divider with Quarter wavelength Short-circuited Stubs", conference: "IEEE ASIANCON 2023", year: "2023" },
    { title: "Design of An Equal Power Divider Using Capacitive Gap End-Coupled Lines", conference: "IEEE WAMS 2022", year: "2022" },
    { title: "Conductor Backed CPW Bandpass Filter using Vertically Loaded Coupled Open-ended Stubs", conference: "IEEE GEMCCON 2019", year: "2019" },
    { title: "Bandpass Filter Using a Combination of DGS's and Open Ended Slot", conference: "IEEE ICOEI 2018", year: "2018" },
    { title: "Multi-Mode Resonator Based Asymmetric Broadband 10dB Directional Coupler", conference: "IEEE ICMAP 2018", year: "2018" },
    { title: "Design of Higher Order Miniaturized Bandpass Filter using Two Cascaded New Multimode Resonators", conference: "APMC 2017", year: "2017" },
];

function PublicationCard({ icon: Icon, title, items, color }: {
    icon: React.ElementType;
    title: string;
    items: { title: string; journal?: string; book?: string; conference?: string; year: string; award?: boolean }[];
    color: string
}) {
    const [expanded, setExpanded] = useState(false);
    const displayItems = expanded ? items : items.slice(0, 3);

    return (
        <GlassmorphismCard className="p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    <div className={`p-2 rounded-lg ${color} w-fit`}>
                        <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="heading-sm text-foreground">{title}</h3>
                </div>
                <span className="text-sm text-foreground-muted bg-white/80 shadow-sm px-3 py-1 rounded-full">
                    {items.length} papers
                </span>
            </div>

            <div className="space-y-3">
                {displayItems.map((item, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                        viewport={{ once: false }}
                        className="p-4 rounded-xl bg-white/60 border border-glass-border hover:border-accent-amber/30 transition-colors group"
                    >
                        <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm text-foreground font-medium leading-tight group-hover:text-accent-amber transition-colors">
                                {item.title}
                            </h4>
                            {item.award && (
                                <span className="shrink-0 text-xs bg-accent-gold/20 text-accent-gold px-2 py-0.5 rounded-full">
                                    🏆 Best Paper
                                </span>
                            )}
                        </div>
                        <p className="text-xs text-foreground-muted mt-1">
                            {item.journal || item.book || item.conference}
                        </p>
                        <span className="text-xs text-accent-amber">{item.year}</span>
                    </motion.div>
                ))}
            </div>

            {items.length > 3 && (
                <button
                    onClick={() => setExpanded(!expanded)}
                    className="w-full mt-4 py-2 text-sm text-foreground-muted hover:text-accent-amber transition-colors flex items-center justify-center gap-1"
                >
                    {expanded ? (
                        <>Show Less <ChevronUp className="w-4 h-4" /></>
                    ) : (
                        <>Show All {items.length} <ChevronDown className="w-4 h-4" /></>
                    )}
                </button>
            )}
        </GlassmorphismCard>
    );
}

export function PublicationsSection() {
    return (
        <section id="publications" className="relative py-24 md:py-32 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-background via-midnight-light/10 to-background" />

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: false, amount: 0.2 }}
                    className="text-center mb-16"
                >
                    <span className="text-accent-teal text-sm uppercase tracking-widest mb-4 block">
                        Research Output
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Publications & <span className="text-gradient">Research</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-amber to-accent-teal mx-auto rounded-full" />
                    <p className="text-foreground-muted mt-6 max-w-2xl mx-auto">
                        Published in leading journals including Springer, Wiley, IEEE, Elsevier, and Taylor & Francis.
                    </p>
                </motion.div>

                {/* Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    viewport={{ once: false }}
                    className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-lg mx-auto mb-12"
                >
                    {[
                        { value: "15+", label: "Journals" },
                        { value: "5", label: "Book Chapters" },
                        { value: "20+", label: "Conferences" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center p-4 rounded-xl bg-white/80 shadow-sm border border-glass-border">
                            <p className="text-2xl font-bold text-gradient">{stat.value}</p>
                            <p className="text-xs text-foreground-muted uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Publications Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: false }}
                    >
                        <PublicationCard
                            icon={BookOpen}
                            title="Journal Papers"
                            items={journals}
                            color="bg-accent-amber/10 text-accent-amber"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        viewport={{ once: false }}
                    >
                        <PublicationCard
                            icon={FileText}
                            title="Book Chapters"
                            items={bookChapters}
                            color="bg-accent-teal/10 text-accent-teal"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        viewport={{ once: false }}
                    >
                        <PublicationCard
                            icon={Presentation}
                            title="Conferences"
                            items={conferences}
                            color="bg-accent-gold/10 text-accent-gold"
                        />
                    </motion.div>
                </div>
            </div>

            {/* Decorative */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-accent-teal/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-accent-amber/5 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
