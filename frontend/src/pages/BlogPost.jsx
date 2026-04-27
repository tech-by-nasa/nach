import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import FloatingOrb from "@/components/widgets/FloatingOrb";
import AtmosphericBG from "@/components/widgets/AtmosphericBG";
import CursorTrail from "@/components/widgets/CursorTrail";
import MagneticButton from "@/components/widgets/MagneticButton";
import { BLOG_POSTS, getPostBySlug } from "@/data/blogPosts";
import { Clock, ArrowLeft, ArrowUpRight } from "lucide-react";

export default function BlogPost() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const post = getPostBySlug(slug);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, [slug]);

    if (!post) {
        return (
            <main className="min-h-screen bg-[#0B0B0D] text-white grid place-items-center px-6">
                <div className="text-center">
                    <div className="font-display text-6xl font-bold text-gradient-emerald mb-4">
                        404
                    </div>
                    <p className="text-white/70 mb-8">Post not found.</p>
                    <MagneticButton testid="blog-404-back" onClick={() => navigate("/blog")}>
                        Back to Blog
                    </MagneticButton>
                </div>
            </main>
        );
    }

    const related = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 2);

    return (
        <main
            className="relative min-h-screen bg-[#0B0B0D] text-[#F5F7FA] overflow-x-hidden"
            data-testid={`blog-post-${post.slug}`}
        >
            <AtmosphericBG />
            <div className="relative z-10">
                <CursorTrail />
                <Navbar />

                <article className="pt-36 pb-20 px-6 md:px-10">
                    <div className="max-w-3xl mx-auto">
                        <Link
                            to="/blog"
                            className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-[#00D18F] transition-colors mb-8"
                            data-testid="blog-back-link"
                        >
                            <ArrowLeft size={14} />
                            Back to Journal
                        </Link>

                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em]"
                        >
                            <span className="px-2.5 py-1 rounded-full border border-[#00D18F]/30 bg-[#00D18F]/10 text-[#00D18F]">
                                {post.tag}
                            </span>
                            <span className="text-white/50">
                                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                                    month: "long",
                                    day: "numeric",
                                    year: "numeric",
                                })}
                            </span>
                            <span className="text-white/30">·</span>
                            <span className="inline-flex items-center gap-1.5 text-white/50">
                                <Clock size={11} /> {post.readTime}
                            </span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="mt-5 font-display text-4xl md:text-6xl font-bold tracking-tighter leading-[1.06] text-gradient-light"
                        >
                            {post.title}
                        </motion.h1>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            className="mt-6 flex items-center gap-3"
                        >
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00D18F] to-[#00BFFF] grid place-items-center text-[#0B0B0D] font-bold">
                                {post.author[0]}
                            </div>
                            <div>
                                <div className="text-sm text-white">{post.author}</div>
                                <div className="text-xs text-white/50">Founder · NACH Tech</div>
                            </div>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.25 }}
                        className="max-w-5xl mx-auto mt-12"
                    >
                        <div className="rounded-3xl overflow-hidden glass-strong border border-white/10 aspect-[16/10]">
                            <img
                                src={post.cover}
                                alt={post.title}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </motion.div>

                    <div className="max-w-3xl mx-auto mt-14 prose-nach">
                        {post.content.map((b, i) => {
                            if (b.type === "h")
                                return (
                                    <h2
                                        key={i}
                                        className="font-display text-2xl md:text-3xl font-bold text-white tracking-tight mt-12 mb-4"
                                    >
                                        {b.text}
                                    </h2>
                                );
                            if (b.type === "p")
                                return (
                                    <p
                                        key={i}
                                        className="text-white/80 text-lg leading-[1.8] my-5"
                                    >
                                        {b.text}
                                    </p>
                                );
                            if (b.type === "ol")
                                return (
                                    <ol
                                        key={i}
                                        className="my-6 space-y-3 list-decimal list-outside pl-6 marker:text-[#00D18F] marker:font-semibold"
                                    >
                                        {b.items.map((it, k) => (
                                            <li key={k} className="text-white/80 leading-relaxed pl-2">
                                                {it}
                                            </li>
                                        ))}
                                    </ol>
                                );
                            if (b.type === "ul")
                                return (
                                    <ul key={i} className="my-6 space-y-3">
                                        {b.items.map((it, k) => (
                                            <li
                                                key={k}
                                                className="flex items-start gap-3 text-white/80 leading-relaxed"
                                            >
                                                <span className="flex-shrink-0 mt-2.5 w-1.5 h-1.5 rounded-full bg-[#00D18F]" />
                                                {it}
                                            </li>
                                        ))}
                                    </ul>
                                );
                            if (b.type === "specs")
                                return (
                                    <div
                                        key={i}
                                        className="my-10 glass rounded-2xl border border-white/8 overflow-hidden"
                                    >
                                        <div className="grid sm:grid-cols-2 divide-y divide-white/5 sm:divide-y-0">
                                            {b.items.map((row, k) => {
                                                const isLastRow =
                                                    k >= b.items.length - 2 - (b.items.length % 2);
                                                const isEvenCol = k % 2 === 1;
                                                return (
                                                    <div
                                                        key={k}
                                                        className={`flex items-baseline justify-between gap-4 px-5 py-4 ${
                                                            !isLastRow ? "sm:border-b sm:border-white/5" : ""
                                                        } ${isEvenCol ? "sm:border-l sm:border-white/5" : ""}`}
                                                    >
                                                        <span className="text-[12px] uppercase tracking-[0.18em] text-white/50">
                                                            {row.k}
                                                        </span>
                                                        <span className="font-mono text-sm text-white text-right">
                                                            {row.v}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                );
                            if (b.type === "cta")
                                return (
                                    <div
                                        key={i}
                                        className="my-14 glass-strong rounded-3xl p-8 md:p-10 border border-[#00D18F]/30 text-center"
                                    >
                                        <p className="font-display text-xl md:text-2xl text-white tracking-tight max-w-xl mx-auto">
                                            {b.text}
                                        </p>
                                        <div className="mt-6 flex justify-center">
                                            <MagneticButton
                                                testid="blog-cta-btn"
                                                pulse
                                                onClick={() => navigate(b.href || "/#contact")}
                                            >
                                                Book Free Call →
                                            </MagneticButton>
                                        </div>
                                    </div>
                                );
                            return null;
                        })}
                    </div>

                    {related.length > 0 && (
                        <div
                            className="max-w-5xl mx-auto mt-24 pt-12 border-t border-white/10"
                            data-testid="blog-related"
                        >
                            <div className="text-xs uppercase tracking-[0.24em] text-[#00D18F] mb-6">
                                Keep Reading
                            </div>
                            <div className="grid md:grid-cols-2 gap-5">
                                {related.map((r) => (
                                    <Link
                                        key={r.slug}
                                        to={`/blog/${r.slug}`}
                                        className="group glass rounded-2xl overflow-hidden border border-white/8 hover:border-[#00D18F]/30 transition-colors"
                                    >
                                        <div className="aspect-[16/9] overflow-hidden">
                                            <img
                                                src={r.cover}
                                                alt={r.title}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>
                                        <div className="p-5">
                                            <div className="text-[10px] uppercase tracking-[0.22em] text-[#00D18F] mb-2">
                                                {r.tag}
                                            </div>
                                            <h3 className="font-display text-lg font-semibold text-white tracking-tight leading-snug group-hover:text-[#00D18F] transition-colors">
                                                {r.title}
                                            </h3>
                                            <div className="mt-3 inline-flex items-center gap-1.5 text-xs text-white/60 group-hover:text-[#00D18F]">
                                                Read <ArrowUpRight size={12} />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </article>

                <Footer />
                <FloatingOrb />
            </div>
        </main>
    );
}
