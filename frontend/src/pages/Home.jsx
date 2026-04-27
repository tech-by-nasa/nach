import React from "react";
import Navbar from "@/components/sections/Navbar";
import AnnouncementBar from "@/components/sections/AnnouncementBar";
import Hero from "@/components/sections/Hero";
import PainToPower from "@/components/sections/PainToPower";
import Services from "@/components/sections/Services";
import HowItWorks from "@/components/sections/HowItWorks";
import AIDemo from "@/components/sections/AIDemo";
import Results from "@/components/sections/Results";
import TechStackMarquee from "@/components/sections/TechStackMarquee";
import Industries from "@/components/sections/Industries";
import Founder from "@/components/sections/Founder";
import Pricing from "@/components/sections/Pricing";
import FAQ from "@/components/sections/FAQ";
import LeadForm from "@/components/sections/LeadForm";
import FinalClose from "@/components/sections/FinalClose";
import Footer from "@/components/sections/Footer";
import FloatingOrb from "@/components/widgets/FloatingOrb";
import CursorTrail from "@/components/widgets/CursorTrail";
import AtmosphericBG from "@/components/widgets/AtmosphericBG";
import ScrollToHash from "@/components/widgets/ScrollToHash";

export default function Home() {
    return (
        <main
            className="relative min-h-screen bg-[#0B0B0D] text-[#F5F7FA] overflow-x-hidden"
            data-testid="home-page"
        >
            <ScrollToHash />
            <AtmosphericBG />
            <div className="relative z-10">
                <CursorTrail />
                <AnnouncementBar />
                <Navbar />
                <Hero />
                <PainToPower />
                <Services />
                <HowItWorks />
                <AIDemo />
                <Results />
                <TechStackMarquee />
                <Industries />
                <Founder />
                <Pricing />
                <FAQ />
                <LeadForm />
                <FinalClose />
                <Footer />
                <FloatingOrb />
            </div>
        </main>
    );
}
