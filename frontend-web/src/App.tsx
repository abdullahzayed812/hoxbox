import React, { Suspense, lazy, useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { BoyUniverseProvider, GirlUniverseProvider, FemboyUniverseProvider, UniverseSplash } from "./components/universe/UniverseComponents";

type WorldType = "boy" | "girl" | "femboy";

const LandingPage = lazy(() => import("./pages/index").then(m => ({ default: m.LandingPage })));
const PrivacyPolicy = lazy(() => import("./pages/privacy").then(m => ({ default: m.PrivacyPolicy })));
const TermsAndConditions = lazy(() => import("./pages/terms").then(m => ({ default: m.TermsAndConditions })));
const AboutUsPage = lazy(() => import("./pages/about").then(m => ({ default: m.AboutUsPage })));
const ContactUs = lazy(() => import("./pages/contact").then(m => ({ default: m.ContactUs })));
const DownloadCenter = lazy(() => import("./pages/download").then(m => ({ default: m.DownloadCenter })));
const FAQPage = lazy(() => import("./pages/faq").then(m => ({ default: m.FAQPage })));
const SupportCenterPage = lazy(() => import("./pages/support").then(m => ({ default: m.SupportCenterPage })));
const AdminDashboard = lazy(() => import("./pages/dashboard").then(m => ({ default: m.AdminDashboard })));
const CommunityGuidelines = lazy(() => import("./pages/guidelines").then(m => ({ default: m.CommunityGuidelines })));
const DataDeletionPage = lazy(() => import("./pages/deletion").then(m => ({ default: m.DataDeletionPage })));
const CopyrightPage = lazy(() => import("./pages/copyright").then(m => ({ default: m.CopyrightPage })));

const UniverseProviders: React.FC<{ children: React.ReactNode; world: WorldType }> = ({ children, world }) => {
  switch (world) {
    case "boy": return <BoyUniverseProvider>{children}</BoyUniverseProvider>;
    case "girl": return <GirlUniverseProvider>{children}</GirlUniverseProvider>;
    case "femboy": return <FemboyUniverseProvider>{children}</FemboyUniverseProvider>;
    default: return <FemboyUniverseProvider>{children}</FemboyUniverseProvider>;
  }
};

const PageLoader: React.FC = () => (
  <div className="min-h-screen bg-slate-950 flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4">
      <div className="w-12 h-12 rounded-xl bg-cyan-400 flex items-center justify-center text-black font-black text-2xl animate-pulse">H</div>
      <p className="text-slate-400 text-sm font-bold animate-pulse">جارٍ التحميل...</p>
    </div>
  </div>
);

export const App: React.FC = () => {
  const [selectedWorld, setSelectedWorld] = useState<WorldType>("femboy");

  return (
    <Suspense fallback={<PageLoader />}>
      <UniverseProviders world={selectedWorld}>
        <Routes>
          <Route path="/" element={<LandingPage world={selectedWorld} onWorldChange={setSelectedWorld} />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/download" element={<DownloadCenter />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/support" element={<SupportCenterPage />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsAndConditions />} />
          <Route path="/guidelines" element={<CommunityGuidelines />} />
          <Route path="/deletion" element={<DataDeletionPage />} />
          <Route path="/data-deletion" element={<DataDeletionPage />} />
          <Route path="/copyright" element={<CopyrightPage />} />
          <Route path="/dashboard" element={<AdminDashboard world={selectedWorld} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </UniverseProviders>
    </Suspense>
  );
};

export default App;

