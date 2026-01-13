"use client";

import { motion } from "framer-motion";
import { Award, Medal, Users, Star, BookCheck, Plane } from "lucide-react";
import { GlassmorphismCard } from "@/components/ui/GlassmorphismCard";

const awards = [
    {
        icon: Award,
        title: "Best Paper Award",
        event: "IEEE RAEEUCCI 2025",
        description: "Two-element MIMO Antenna Design for 5G Communication Applications",
        year: "2025",
        color: "text-accent-gold bg-accent-gold/10",
    },
    {
        icon: Medal,
        title: "Best Paper Award",
        event: "OPTRONIX 2020",
        description: "CPW Wide-band Bandpass Filter using Combination of Series Open and Folded Shunt Short Stubs",
        year: "2020",
        color: "text-accent-amber bg-accent-amber/10",
    },
    {
        icon: Plane,
        title: "International Travel Support",
        event: "Department of Science and Technology, Govt. of India",
        description: "For attending IEEE Asia Pacific Microwave Conference (APMC), Kualalumpur, Malaysia",
        year: "2017",
        color: "text-accent-teal bg-accent-teal/10",
    },
];

const memberships = [
    {
        icon: Star,
        title: "Fellow of IETE",
        organization: "Institution of Electronics and Telecommunication Engineers",
        level: "Fellow",
    },
    {
        icon: Users,
        title: "Senior Member of IEEE",
        organization: "Institute of Electrical and Electronics Engineers",
        level: "Senior Member",
    },
];

const reviewerships = [
    "IET Electronics Letter",
    "IEEE Trans. on Microwave Theory and Techniques",
    "IEEE Microwave and Wireless Component Letters",
    "IET Microwave and Antenna Propagation",
    "IEEE Trans. on Circuits and Systems II",
    "AEÜ - Int. Journal of Electronics and Communications",
];

export function AwardsSection() {
    return (
        <section id="awards" className="relative py-24 md:py-32 overflow-hidden">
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
                    <span className="text-accent-rose text-sm uppercase tracking-widest mb-4 block">
                        Recognition
                    </span>
                    <h2 className="heading-lg text-foreground mb-4">
                        Awards & <span className="text-gradient">Memberships</span>
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-accent-amber to-accent-rose mx-auto rounded-full" />
                </motion.div>

                {/* Awards Grid */}
                <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 mb-12 sm:mb-16">
                    {awards.map((award, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: false }}
                        >
                            <GlassmorphismCard className="p-6 h-full group hover:border-accent-gold/40">
                                <div className={`p-3 rounded-xl ${award.color} w-fit mb-4 group-hover:scale-110 transition-transform`}>
                                    <award.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs text-accent-gold font-semibold">{award.year}</span>
                                <h3 className="heading-sm text-foreground mt-1 mb-2">{award.title}</h3>
                                <p className="text-sm text-accent-amber mb-2">{award.event}</p>
                                <p className="text-sm text-foreground-muted">{award.description}</p>
                            </GlassmorphismCard>
                        </motion.div>
                    ))}
                </div>

                {/* Memberships & Reviewerships */}
                <div className="grid lg:grid-cols-2 gap-8">
                    {/* Professional Memberships */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: false }}
                    >
                        <GlassmorphismCard className="p-6">
                            <h3 className="heading-sm text-foreground mb-6 flex items-center gap-2">
                                <Users className="w-5 h-5 text-accent-amber" />
                                Professional Memberships
                            </h3>
                            <div className="space-y-4">
                                {memberships.map((membership, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-4 p-4 rounded-xl bg-white/60 border border-glass-border hover:border-accent-amber/30 transition-colors"
                                    >
                                        <div className="p-2 rounded-lg bg-accent-amber/10">
                                            <membership.icon className="w-5 h-5 text-accent-amber" />
                                        </div>
                                        <div>
                                            <h4 className="text-foreground font-semibold">{membership.title}</h4>
                                            <p className="text-sm text-foreground-muted">{membership.organization}</p>
                                            <span className="inline-block mt-2 text-xs bg-accent-gold/20 text-accent-gold px-2 py-0.5 rounded-full">
                                                {membership.level}
                                            </span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </GlassmorphismCard>
                    </motion.div>

                    {/* Reviewer Roles */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: false }}
                    >
                        <GlassmorphismCard className="p-6 h-full">
                            <h3 className="heading-sm text-foreground mb-6 flex items-center gap-2">
                                <BookCheck className="w-5 h-5 text-accent-teal" />
                                Journal Reviewer
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {reviewerships.map((journal, index) => (
                                    <motion.span
                                        key={index}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3, delay: index * 0.05 }}
                                        viewport={{ once: false }}
                                        className="px-3 py-2 text-sm rounded-lg bg-white/60 border border-glass-border text-foreground-muted hover:border-accent-teal/30 hover:text-foreground transition-colors"
                                    >
                                        {journal}
                                    </motion.span>
                                ))}
                            </div>
                            <p className="text-xs text-foreground-dim mt-4">
                                Active reviewer for leading IEEE, IET, and Elsevier journals in microwave engineering.
                            </p>
                        </GlassmorphismCard>
                    </motion.div>
                </div>
            </div>

            {/* Decorative */}
            <div className="absolute top-1/3 -right-20 w-60 h-60 bg-accent-rose/5 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-1/3 -left-20 w-60 h-60 bg-accent-gold/5 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
