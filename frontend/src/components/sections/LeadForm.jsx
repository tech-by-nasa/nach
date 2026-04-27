import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import { SectionHeader } from "./PainToPower";
import MagneticButton from "@/components/widgets/MagneticButton";
import { toast } from "sonner";
import { CheckCircle2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const NEEDS = [
    "Website",
    "AI Voice Agent",
    "Automation",
    "Growth Strategy",
    "Branding",
    "Other",
];

const REVENUE = ["< £1K/mo", "£1K–10K/mo", "£10K–50K/mo", "£50K+/mo", "Pre-revenue"];
const BUDGET = ["< £100", "£100–500", "£500–2K", "£2K+", "Open / TBD"];
const TIMELINE = ["ASAP", "2–4 weeks", "1–2 months", "Just exploring"];

export default function LeadForm() {
    const [form, setForm] = useState({
        name: "",
        business_name: "",
        email: "",
        phone: "",
        business_type: "",
        need_help_with: "Website",
        monthly_revenue: "",
        biggest_problem: "",
        budget_range: "",
        timeline: "",
    });
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

    const submit = async (e) => {
        e.preventDefault();
        if (!form.name || !form.email) {
            toast.error("Name and email are required.");
            return;
        }
        setLoading(true);
        try {
            await axios.post(`${API}/leads`, form);
            setDone(true);
            toast.success("Strategy plan request received. NACH will contact you shortly.");
        } catch (err) {
            const detail = err?.response?.data?.detail;
            let msg = "Something went wrong. Try again.";
            if (Array.isArray(detail)) {
                msg = detail.map((d) => d?.msg || "Invalid input").join(" · ");
            } else if (typeof detail === "string") {
                msg = detail;
            }
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section
            id="contact"
            className="relative py-28 md:py-36 px-6 md:px-10 overflow-hidden"
            data-testid="lead-form-section"
        >
            <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[600px] h-[600px] rounded-full bg-[#00D18F]/8 blur-[140px]" />
            <div className="max-w-5xl mx-auto relative">
                <SectionHeader
                    overline="Lead Capture"
                    title="Tell Me What You Need. I'll Show You What's Possible."
                    sub="Founder-led discovery. You'll hear back personally — usually within hours."
                    align="center"
                />

                {done ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-16 glass-strong rounded-3xl p-12 text-center"
                        data-testid="lead-form-success"
                    >
                        <CheckCircle2 size={48} className="mx-auto text-[#00D18F]" />
                        <h3 className="mt-6 font-display text-3xl font-bold text-white">
                            Thank you.
                        </h3>
                        <p className="mt-3 text-[#8A8F98]">
                            NACH will contact you shortly. Check your inbox & WhatsApp.
                        </p>
                    </motion.div>
                ) : (
                    <motion.form
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        onSubmit={submit}
                        className="mt-14 glass-strong rounded-3xl p-7 md:p-10 grid md:grid-cols-2 gap-5"
                        data-testid="lead-form"
                    >
                        <Field label="Your Name *" testid="lead-input-name">
                            <input value={form.name} onChange={update("name")} required className={inputCls} placeholder="Jane Doe" data-testid="lead-input-name-field" />
                        </Field>
                        <Field label="Business Name" testid="lead-input-biz">
                            <input value={form.business_name} onChange={update("business_name")} className={inputCls} placeholder="Acme Co." data-testid="lead-input-biz-field" />
                        </Field>
                        <Field label="Email *" testid="lead-input-email">
                            <input type="email" value={form.email} onChange={update("email")} required className={inputCls} placeholder="you@business.com" data-testid="lead-input-email-field" />
                        </Field>
                        <Field label="Phone / WhatsApp" testid="lead-input-phone">
                            <input value={form.phone} onChange={update("phone")} className={inputCls} placeholder="+91 ..." data-testid="lead-input-phone-field" />
                        </Field>
                        <Field label="Business Type" testid="lead-input-biz-type">
                            <input value={form.business_type} onChange={update("business_type")} className={inputCls} placeholder="Clinic, restaurant, agency..." data-testid="lead-input-biz-type-field" />
                        </Field>
                        <Field label="Need Help With" testid="lead-select-need">
                            <select value={form.need_help_with} onChange={update("need_help_with")} className={inputCls} data-testid="lead-select-need-field">
                                {NEEDS.map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </Field>
                        <Field label="Monthly Revenue Range" testid="lead-select-revenue">
                            <select value={form.monthly_revenue} onChange={update("monthly_revenue")} className={inputCls} data-testid="lead-select-revenue-field">
                                <option value="">Select…</option>
                                {REVENUE.map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </Field>
                        <Field label="Budget Range" testid="lead-select-budget">
                            <select value={form.budget_range} onChange={update("budget_range")} className={inputCls} data-testid="lead-select-budget-field">
                                <option value="">Select…</option>
                                {BUDGET.map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </Field>
                        <Field label="Timeline" testid="lead-select-timeline" full>
                            <select value={form.timeline} onChange={update("timeline")} className={inputCls} data-testid="lead-select-timeline-field">
                                <option value="">Select…</option>
                                {TIMELINE.map((n) => <option key={n} value={n}>{n}</option>)}
                            </select>
                        </Field>
                        <Field label="Biggest Current Problem" testid="lead-input-problem" full>
                            <textarea value={form.biggest_problem} onChange={update("biggest_problem")} rows={3} className={inputCls} placeholder="What's slowing growth right now?" data-testid="lead-input-problem-field" />
                        </Field>

                        <div className="md:col-span-2 mt-2 flex justify-center">
                            <MagneticButton
                                testid="lead-submit-btn"
                                pulse
                                type="submit"
                                disabled={loading}
                            >
                                {loading ? "Sending…" : "Get Free Strategy Plan →"}
                            </MagneticButton>
                        </div>
                    </motion.form>
                )}
            </div>
        </section>
    );
}

const inputCls =
    "w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/30 focus:outline-none focus:border-[#00D18F]/60 focus:bg-white/8 transition-colors text-sm";

function Field({ label, children, full }) {
    return (
        <label className={`flex flex-col gap-2 ${full ? "md:col-span-2" : ""}`}>
            <span className="text-[11px] uppercase tracking-[0.22em] text-white/50">
                {label}
            </span>
            {children}
        </label>
    );
}
