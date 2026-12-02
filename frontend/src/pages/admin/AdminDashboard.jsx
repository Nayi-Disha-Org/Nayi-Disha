import React from 'react';
import { Link } from 'react-router-dom';
import AdminFeedbackControl from './AdminFeedbackControl';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 animate-fade-in-up">
      {/* 1. Integrated Database Assessment Reset & Backup Panel */}
      <AdminFeedbackControl />

      {/* 2. Original 6 Admin Feature Cards */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link 
          to="/admin/verification" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-[#059669] hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">🏛️</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">Verification Desk</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Review medical certificates and process state/central UDID benefit applications efficiently.
          </p>
        </Link>

        <Link 
          to="/admin/triage" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-[#10b981] hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">🎯</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">Clinical Triage</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Flagged inbox for children needing attention and drag-and-drop IEP goal builders.
          </p>
        </Link>

        <Link 
          to="/admin/fleet" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-[#14b8a6] hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">📟</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">IoT Fleet Tracker</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Centralized diagnostic screen monitoring battery health, firmware, and sync for ESP32 devices globally.
          </p>
        </Link>

        <Link 
          to="/admin/override" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-red-500 hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">🛑</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">User Override</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Force password resets, freeze compromised accounts, or permanently ban malicious users across the platform.
          </p>
        </Link>

        <Link 
          to="/admin/killswitch" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-orange-500 hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">🔌</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">Global Kill Switch</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Instantly disable vulnerable modules like the Parent Forum if attacked, without impacting medical logs.
          </p>
        </Link>

        <Link 
          to="/admin/onboarding" 
          className="block bg-white p-8 rounded-3xl shadow-lg border-t-8 border-purple-500 hover:-translate-y-1 transition-transform"
        >
          <div className="text-4xl mb-4">🏢</div>
          <h3 className="font-black text-xl text-[#0b132b] mb-3">NGO Onboarding</h3>
          <p className="font-medium text-slate-600 leading-relaxed">
            Generate master credentials, configure rate limits, and initialize isolated database environments.
          </p>
        </Link>
      </div>
    </div>
  );
}