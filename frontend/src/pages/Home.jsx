import React from "react";
import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import PainToPower from "@/components/sections/PainToPower";
import Services from "@/components/sections/Services";
import AIDemo from "@/components/sections/AIDemo";
import Results from "@/components/sections/Results";
import Industries from "@/components/sections/Industries";
import Founder from "@/components/sections/Founder";
import Pricing from "@/components/sections/Pricing";
import LeadForm from "@/components/sections/LeadForm";
import FinalClose from "@/components/sections/FinalClose";
import Footer from "@/components/sections/Footer";
import FloatingOrb from "@/components/widgets/FloatingOrb";
import CursorTrail from "@/components/widgets/CursorTrail";
import AtmosphericBG from "@/components/widgets/AtmosphericBG";

export default function Home() {
    return (
        <main
            className="relative min-h-screen bg-[#0B0B0D] text-[#F5F7FA] overflow-x-hidden"
            data-testid="home-page"
        >
            <AtmosphericBG />
            <div className="relative z-10">
                <CursorTrail />
                <Navbar />
                <Hero />
                <PainToPower />
                <Services />
                <AIDemo />
                <Results />
                <Industries />
                <Founder />
                <Pricing />
                <LeadForm />
                <FinalClose />
                <Footer />
                <FloatingOrb />
            </div>
        </main>
    );
}
