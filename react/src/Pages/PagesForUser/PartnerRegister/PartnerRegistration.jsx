import React from 'react';
import Navbar from '../../../Component/Navbar';
import PartnerSidebar from './components/PartnerSidebar';
import RegisterForm from './components/RegisterForm';

const PartnerRegistration = () => {
  return (
    <div className="min-h-screen antialiased relative">
      {/* Liquid Background Effect */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute top-[10%] left-[10%] w-96 h-96 bg-blue-200 rounded-full blur-[100px] opacity-50" />
        <div className="absolute bottom-[10%] right-[10%] w-96 h-96 bg-amber-300 rounded-full blur-[100px] opacity-50" />
      </div>

      <Navbar />

      <div className="pt-8 pb-12 flex items-center justify-center px-4">
        <main className="w-full max-w-6xl bg-white/60 backdrop-blur-xl border border-white/70 rounded-[3rem] overflow-hidden flex flex-col md:flex-row shadow-2xl">
          <PartnerSidebar />
          <RegisterForm />
        </main>
      </div>
    </div>
  );
};

export default PartnerRegistration;