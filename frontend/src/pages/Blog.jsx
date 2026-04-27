import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingOrb from "@/components/widgets/FloatingOrb";
import AtmosphericBG from "@/components/widgets/AtmosphericBG";
import CursorTrail from "@/components/widgets/CursorTrail";
import { BLOG_POSTS } from "@/data/blogPosts";
import { Clock, ArrowUpRight } from "lucide-react";

export default function Blog() {
    return (
        <main
            className="relative min-h-screen bg-[#0B0B0D] text-[#F5F7FA] overflow-x-hidden"
            data-testid="blog-page"
        >
            <AtmosphericBG />
            <div className="relative z-10">
                <CursorTrail />
                <Navbar />

                <section className="pt-40 pb-16 px-6 md:px-10" data-testid="blog-hero">
                    <div className="max-w-5xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="text-xs uppercase tracking-[0.24em] text-[#00D18F] mb-5"
                        >
                            NACH Journal
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.08 }}
                            className="font-display text-5xl md:text-7xl font-bold tracking-tighter leading-[1.04] text-gradient-light"
                        >
                            Field notes on AI, <br />
                            design and shipping fast.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.16 }}
                            className="mt-6 text-[#8A8F98] text-lg max-w-2xl leading-relaxed"
                        >
                            Real production workflows, hard-won opinions on design, and the
                            exact playbooks NACH uses to ship premium systems for clients.
                        </motion.p>
                    </div>
                </section>

                <section className="pb-28 px-6 md:px-10" data-testid="blog-list">
                    <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
                        {BLOG_POSTS.map((post, i) => (
                            <motion.div
                                key={post.slug}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                data-testid={`blog-card-${post.slug}`}
                            >
                                <Link
                                    to={`/blog/${post.slug}`}
                                    className="group block glass-strong rounded-3xl overflow-hidden h-full border border-white/10 hover:border-[#00D18F]/40 transition-all"
                                >
                                    <div className="relative aspect-[16/10] overflow-hidden bg-[#14161A]">
                                        <img
                                            src={post.cover}
                                            alt={post.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D]/80 via-transparent to-transparent" />
                                        <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-[0.18em] bg-[#0B0B0D]/80 border border-[#00D18F]/40 text-[#00D18F] backdrop-blur-xl">
                                            {post.tag}
                                        </span>
                                    </div>
                                    <div className="p-6 md:p-7">
                                        <div className="flex items-center gap-3 text-[11px] text-white/50 uppercase tracking-wider">
                                            <span>
                                                {new Date(post.publishedAt).toLocaleDateString(
                                                    "en-US",
                                                    { month: "short", day: "numeric", year: "numeric" }
                                                )}
                                            </span>
                                            <span className="h-1 w-1 rounded-full bg-white/30" />
                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock size={11} /> {post.readTime}
                                            </span>
                                        </div>
                                        <h2 className="mt-3 font-display text-2xl md:text-[26px] font-bold text-white tracking-tight leading-snug group-hover:text-[#00D18F] transition-colors">
                                            {post.title}
                                        </h2>
                                        <p className="mt-3 text-[#8A8F98] leading-relaxed text-[15px]">
                                            {post.excerpt}
                                        </p>
                                        <div className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-[#00D18F]">
                                            Read article
                                            <ArrowUpRight
                                                size={16}
                                                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                            />
                                        </div>
                                    </div>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </section>

                <Footer />
                <FloatingOrb />
            </div>
        </main>
    );
}
