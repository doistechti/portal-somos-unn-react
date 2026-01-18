import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { WhatIsUNN } from "./components/WhatIsUNN";
import { ForWho } from "./components/ForWho";
import { HowItWorks } from "./components/HowItWorks";
import { NextEvent } from "./components/NextEvent";
import { OurEvents } from "./components/OurEvents";
import { Members } from "./components/Members";
import { MemberProfile, MemberData } from "./components/MemberProfile";
import { InstagramFeed } from "./components/InstagramFeed";
import { Values } from "./components/Values";
import { Testimonials } from "./components/Testimonials";
import { Partners } from "./components/Partners";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

import AdminLayout from "../admin/AdminLayout";
import MembersList from "../admin/members/MembersList";
import MemberForm from "../admin/members/MemberForm";

function HomePage() {
    const [selectedMember, setSelectedMember] = useState<MemberData | null>(null);

    return (
        <div className="min-h-screen bg-white">
            <Header />
            <main>
                <Hero />
                <WhatIsUNN />
                <ForWho />
                <HowItWorks />
                <NextEvent />
                <OurEvents />
                <Members onMemberClick={setSelectedMember} />
                <InstagramFeed />
                <Values />
                <Testimonials />
                <Partners />
                <FinalCTA />
            </main>
            <Footer />

            {/* Member Profile Modal */}
            {selectedMember && (
                <MemberProfile
                    member={selectedMember}
                    onClose={() => setSelectedMember(null)}
                />
            )}
        </div>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Site público */}
                <Route path="/" element={<HomePage />} />

                {/* Admin */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route path="members" element={<MembersList />} />
                    <Route path="members/new" element={<MemberForm />} />
                    <Route path="members/:id" element={<MemberForm />} />
                </Route>

                {/* Fallback simples (opcional): redireciona qualquer rota desconhecida para Home */}
                <Route path="*" element={<HomePage />} />
            </Routes>
        </BrowserRouter>
    );
}