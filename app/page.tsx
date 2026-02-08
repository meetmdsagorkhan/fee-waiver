import React from 'react';

export default function Page() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-[#E61C5D] selection:text-white">
      
      {/* CSS for the shimmer animation - Fixed to standard React format */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />

      {/* -----------------------------------------------------------------------
          HEADER (Updated Nav Links)
      ----------------------------------------------------------------------- */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <a href="https://pay.priyo.com/" target="_blank" rel="noopener noreferrer">
                <img src="/Priyo Pay Logo.svg" alt="Priyo Pay" className="w-auto h-6" />
              </a>
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a href="#offer-terms" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">Terms</a>
              <a href="#eligibility" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">Eligibility</a>
              <a href="#cta" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">Get Started</a>
              <a href="#security" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">Security</a>
              <a href="#faq" className="text-gray-600 hover:text-blue-600 transition-colors text-sm font-medium">FAQs</a>
              
            </nav>
            <div className="flex">
  <div className="hidden md:flex">
    <div className="relative group mr-2">
      <a 
        href="https://help.priyo.com/en/" 
        target="_blank" 
        rel="noopener noreferrer"
      >
        <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help" aria-hidden="true">
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
            <path d="M12 17h.01"></path>
          </svg>
        </button>
      </a>

      <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-10">
        Visit Help Center
      </div>
    </div>
  </div>

  <button className="md:hidden">
    <div className="w-6 h-6 flex ml-2 flex-col justify-center space-y-1">
      <div className="w-6 h-0.5 bg-gray-600"></div>
      <div className="w-6 h-0.5 bg-gray-600"></div>
      <div className="w-6 h-0.5 bg-gray-600"></div>
    </div>
  </button>
</div>

          </div>
        </div>
      </header>

      {/* -----------------------------------------------------------------------
          HERO SECTION
      ----------------------------------------------------------------------- */}
      <section className="relative pt-24 pb-20 md:pt-32 md:pb-32 overflow-hidden bg-white">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-slate-100 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/4"></div>
        </div>

        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
           <div className="group relative inline-flex items-center gap-3 mb-10 rounded-full 
                bg-slate-900/90 backdrop-blur-md border border-white/10
                p-1.5 pr-5 transition-all duration-500 hover:bg-slate-900 
                hover:shadow-[0_0_30px_-5px_rgba(230,28,93,0.4)]">
  
  {/* The Animated Border Glow */}
  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#E61C5D] to-orange-500 opacity-20 blur-sm group-hover:opacity-40 transition-opacity"></div>

  {/* Badge Label */}
  <span className="relative flex items-center justify-center bg-gradient-to-r from-[#E61C5D] to-orange-500 
                  text-white text-[10px] font-black px-3 py-1.5 rounded-full 
                  shadow-lg uppercase tracking-tighter overflow-hidden">
    Premium Benefits
    {/* Shimmer Effect Across Label */}
    <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full animate-[shimmer_3s_infinite]"></div>
  </span>

  {/* Text Content */}
  <div className="relative flex items-center gap-2">
    <span className="text-sm font-bold tracking-wide text-white/90 group-hover:text-white transition-colors">
      No Annual Fee
    </span>
    <span className="flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-2 w-2 rounded-full bg-emerald-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 shadow-[0_0_8px_#10b981]"></span>
    </span>
  </div>
</div>

            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
              Subscription Fee <br />
              <span className="text-[#E61C5D]">Waiver Offer</span>
            </h1>
            
            <p className="text-xl text-slate-500 mb-10 max-w-2xl mx-auto leading-relaxed font-medium">
              Enjoy <span className="text-slate-900 font-semibold">1 Year Free Basic Subscription</span> when you bring <span className="text-slate-900 font-semibold">USD 5,000</span> to your Priyo Pay USD account
            </p>
            
            <a 
            href="https://pay.priyo.com/bd/user/overview" 
            className="bg-slate-900 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/10 transition-all duration-300 inline-flex items-center gap-2"
          >
            Claim Your Free Year
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          </div>
        </div>
      </section>

      {/* -----------------------------------------------------------------------
          OFFER DETAILS SECTION (Enhanced)
      ----------------------------------------------------------------------- */}
      <section id="offer-terms" className="py-24 bg-slate-50 relative overflow-hidden">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#E61C5D]/5 rounded-full blur-[100px] translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-6xl mx-auto bg-white/80 backdrop-blur-xl rounded-[2.5rem] p-8 md:p-12 shadow-[0_8px_40px_-10px_rgba(15,23,42,0.05)] border border-white">
            
            <div className="grid lg:grid-cols-2 gap-16 items-start">
              
              {/* Left Column: Timeline & Terms */}
              <div className="pt-2">
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 tracking-tight leading-tight">
                  Subscription <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E61C5D] to-orange-500">
                    Fee Waiver Terms
                  </span>
                </h2>
                <p className="text-slate-500 text-lg mb-12 leading-relaxed max-w-md">
                  We've enhanced our policy to better reward our most active users. Progress resets every year in January.
                </p>

                {/* Timeline Container */}
                <div className="relative space-y-10 pl-2">
                  {/* Vertical Line */}
                  <div className="absolute left-[27px] top-4 bottom-12 w-0.5 bg-gradient-to-b from-slate-200 to-transparent border-l border-dashed border-slate-300"></div>

                  {/* Step 1 */}
                  <div className="relative flex gap-6 group">
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#E61C5D]/30 group-hover:shadow-lg group-hover:shadow-[#E61C5D]/10 transition-all duration-300">
                      <div className="absolute inset-0 bg-[#E61C5D] opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity"></div>
                      <svg className="w-6 h-6 text-slate-600 group-hover:text-[#E61C5D] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-bold text-slate-900 text-lg mb-1">Eligibility</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-2">Bring USD 5,000 or more to Priyo Pay USD account</p>
                      <span className="inline-block bg-slate-100 text-slate-700 text-xs font-bold px-3 py-1 rounded-full border border-slate-200">Target: USD 5,000</span>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative flex gap-6 group">
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#E61C5D]/30 group-hover:shadow-lg group-hover:shadow-[#E61C5D]/10 transition-all duration-300">
                      <div className="absolute inset-0 bg-[#E61C5D] opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity"></div>
                      <svg className="w-6 h-6 text-slate-600 group-hover:text-[#E61C5D] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" /></svg>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-bold text-slate-900 text-lg mb-1">Reward</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-2">A full year of value, completely on us.</p>
                      <span className="inline-block bg-[#E61C5D]/10 text-[#E61C5D] text-xs font-bold px-3 py-1 rounded-full border border-[#E61C5D]/20">1 Year Free Subscription</span>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative flex gap-6 group">
                    <div className="relative z-10 w-14 h-14 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:border-[#E61C5D]/30 group-hover:shadow-lg group-hover:shadow-[#E61C5D]/10 transition-all duration-300">
                      <div className="absolute inset-0 bg-[#E61C5D] opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity"></div>
                      <svg className="w-6 h-6 text-slate-600 group-hover:text-[#E61C5D] transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                    <div className="pt-1">
                      <h3 className="font-bold text-slate-900 text-lg mb-1">When it Applies</h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-2">No manual activation required.</p>
                      <span className="inline-block bg-blue-50 text-blue-600 text-xs font-bold px-3 py-1 rounded-full border border-blue-100">Next Billing Cycle</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Enhanced Visual Cards */}
              <div className="flex flex-col space-y-6">
                
                {/* Visual Logic Card - Action/Result Stack */}
                <div className="bg-white rounded-[2rem] p-8 border border-slate-200 shadow-sm relative overflow-hidden group hover:shadow-xl transition-all duration-500">
                  <h3 className="text-xl font-bold text-slate-900 mb-6">How it works</h3>
                  
                  {/* The Visual Stack */}
                  <div className="flex flex-col gap-2 mb-8 relative">
                    {/* Connecting Line */}
                    <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-slate-100 border-l border-dashed border-slate-300 z-0"></div>

                    {/* Step 1: Input */}
                    <div className="relative z-10 flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 transition-transform group-hover:-translate-y-1">
                        <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-sm">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </div>
                            <div>
                                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Annual Target</div>
                                <div className="text-sm font-bold text-slate-900">Bring $5,000</div>
                            </div>
                        </div>
                        <div className="text-emerald-500">
                             <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        </div>
                    </div>

                    {/* Arrow Indicator */}
                    <div className="relative z-10 w-6 h-6 mx-auto bg-white rounded-full border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm my-[-10px]">
                         <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                    </div>

                    {/* Step 2: Output */}
                    <div className="relative z-10 flex items-center justify-between p-4 bg-[#E61C5D]/5 rounded-2xl border border-[#E61C5D]/20 shadow-sm transition-transform group-hover:translate-y-1">
                         <div className="flex items-center gap-4">
                            <div className="w-10 h-10 rounded-full bg-[#E61C5D] flex items-center justify-center text-white shadow-lg shadow-[#E61C5D]/20">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                            </div>
                            <div>
                                <div className="text-xs font-bold text-[#E61C5D]/70 uppercase tracking-wider">Next Cycle</div>
                                <div className="text-sm font-bold text-[#E61C5D]">1 Year Free</div>
                            </div>
                        </div>
                        <span className="px-2 py-1 rounded-md bg-[#E61C5D]/10 text-[#E61C5D] text-[10px] font-bold uppercase tracking-wide">
                            Auto-Apply
                        </span>
                    </div>
                  </div>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    Simply bring a total of <strong className="text-slate-900">USD 5,000</strong> into your account within a year. Your next 1-year Basic Subscription will be free automatically.
                  </p>
                </div>

                {/* Status Card */}
                <div className="bg-[#0F172A] rounded-[2rem] p-8 shadow-2xl relative overflow-hidden border border-slate-700/50 group">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#E61C5D] opacity-20 blur-[50px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                  <div className="relative z-10 flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                        </span>
                        <span className="text-emerald-400 text-xs font-bold uppercase tracking-wider">Offer Active</span>
                      </div>
                      <h4 className="text-white font-bold text-xl mb-2">
                        Effective from January, 2026
                      </h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        This policy applies to all existing and new users.
                      </p>
                    </div>
                    <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md border border-white/10">
                       <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    </div>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* -----------------------------------------------------------------------
          DETAILED RULES & SCOPE SECTION
      ----------------------------------------------------------------------- */}
      <section id="eligibility" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4 tracking-tight">
              Detailed Eligibility Rules
            </h2>
            <p className="text-slate-500 text-lg">
              To qualify for the fee waiver, users must meet specific criteria regarding how money enters their account.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            
            {/* Card 1: Qualifying Transactions */}
            <div className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-emerald-200/50 hover:shadow-xl hover:shadow-emerald-500/5 transition-all duration-300">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center mb-6 text-emerald-600">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Qualifying Deposits</h3>
              <p className="text-slate-500 text-sm mb-6">Only specific "external" deposit methods contribute toward the $5,000 threshold:</p>
              
              <ul className="space-y-3">
                {[
                  { label: "ACH Transfers", desc: "Automated Clearing House" },
                  { label: "Wire Transfers", desc: "Domestic & International" },
                  { label: "SWIFT Transfers", desc: "Via SWIFT network" },
                  { label: "Card Credit", desc: "Deposits using Card" }
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-white border border-emerald-200 flex items-center justify-center shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                    </div>
                    <div>
                      <span className="block text-sm font-bold text-slate-800">{item.label}</span>
                      <span className="block text-xs text-slate-400">{item.desc}</span>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-slate-200">
                 <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Calculation Method</h4>
                 <p className="text-xs text-slate-500 leading-relaxed">
                   Eligibility is calculated per <strong>User Profile</strong>. If you have multiple USD accounts, eligible deposits are summed across all of them.
                 </p>
               </div>
            </div>

            {/* Card 2: Exclusions */}
            <div className="group p-8 rounded-[2rem] bg-slate-50 border border-slate-100 hover:border-red-200/50 hover:shadow-xl hover:shadow-red-500/5 transition-all duration-300">
              <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center mb-6 text-red-500">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-4">Strict Exclusions</h3>
              <p className="text-slate-500 text-sm mb-6">The following transaction types are strictly excluded from calculation:</p>
              
              <ul className="space-y-4">
                {[
                  "P2P Transfers (User to User)",
                  "Internal Account Transfers",
                  "Reversals or Refunds"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full bg-white border border-red-100 flex items-center justify-center shrink-0">
                      <svg className="w-3 h-3 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </div>
                    <span className="text-sm font-medium text-slate-600">{item}</span>
                  </li>
                ))}
              </ul>

            </div>

            {/* Card 3: Scope of Waiver */}
            <div className="group p-8 rounded-[2rem] bg-slate-900 text-white border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 relative overflow-hidden">
               {/* Decorative Gradient */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 opacity-10 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
               
              <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6 text-white backdrop-blur-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Scope of Waiver</h3>
              <p className="text-slate-400 text-sm mb-8">Once the $5,000 threshold is met, the following "Basic Subscription" fees are waived:</p>
              
              <div className="space-y-6 relative z-10">
                <div className="bg-emerald-500/10 rounded-xl p-4 border border-emerald-500/20">
                   <div className="text-xs font-bold text-emerald-400 uppercase tracking-wide mb-2">Covered (Free)</div>
                   <ul className="space-y-2">
                     <li className="flex items-center gap-2 text-sm text-slate-200">
                       <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                       Annual Basic Subscription fees (1 USD Account + 1 Virtual Card)
                     </li>
                   </ul>
                </div>

                <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                   <div className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-2">Not Covered</div>
                   <ul className="space-y-2">
                     <li className="flex items-center gap-2 text-sm text-slate-400">
                       <div className="w-1 h-1 rounded-full bg-slate-500"></div>
                       Additional USD accounts/cards
                     </li>
                     <li className="flex items-center gap-2 text-sm text-slate-400">
                       <div className="w-1 h-1 rounded-full bg-slate-500"></div>
                       Transactional fees (spending/transfer)
                     </li>
                   </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

       {/* -----------------------------------------------------------------------
          CTA / AUDIENCE SECTION
      ----------------------------------------------------------------------- */}
      <section id="cta" className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="relative bg-[#0F172A] rounded-[3rem] overflow-hidden p-10 md:p-20 shadow-2xl shadow-slate-200">
            
            {/* Background Atmosphere */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#E61C5D]/10 blur-[100px] rounded-full translate-x-1/3 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/10 blur-[80px] rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light pointer-events-none"></div>

            <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-16">
              
              {/* Left Side: Copy */}
              <div className="max-w-2xl text-center lg:text-left">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                  Unlock your <br className="hidden md:block"/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-slate-400">
                    fee waiver today.
                  </span>
                </h2>
                <p className="text-lg text-slate-400 mb-10 leading-relaxed max-w-lg mx-auto lg:mx-0">
                  Maximize your account value. Simply bring <span className="text-white font-semibold">USD 5,000</span> to automatically eliminate subscription fees for the next 12 months.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <a 
                  href="https://pay.priyo.com/bd/user/accounts" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-[#E61C5D] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#c9154e] hover:shadow-lg hover:shadow-[#E61C5D]/25 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  View Your Account
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </a>
                  
                  <a
                    href="https://help.priyo.com/en/?ref=priyo.com&action=open_chat"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-8 py-4 rounded-2xl font-bold text-lg text-white border border-slate-700 hover:bg-white/5 hover:border-slate-500 transition-all duration-300 flex items-center justify-center gap-2"
                  >
                    Contact Us
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                  </a>
                </div>
              </div>

              {/* Right Side: Creative Visual - Glassmorphic Interface */}
              <div className="relative shrink-0 perspective-1000 group">
                  
                  {/* Decorative Glow Behind */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-[#E61C5D] opacity-20 blur-3xl rounded-full transform rotate-12 scale-110 group-hover:opacity-30 transition-opacity duration-700"></div>

                  {/* Main Card Interface */}
                  <div className="relative w-80 bg-slate-900/60 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl transform rotate-y-[-12deg] rotate-x-[5deg] group-hover:rotate-0 transition-all duration-700 ease-out">
                    
                    {/* Card Header */}
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#E61C5D] to-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                         </div>
                         <div>
                           <div className="text-white font-bold text-sm leading-none">Priyo Pay</div>
                           <div className="text-slate-400 text-[10px] font-medium tracking-wider uppercase mt-1">Subscription Fee Waiver Offer</div>
                         </div>
                      </div>
                      {/* Active Dot */}
                      <div className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34D399] animate-pulse"></div>
                    </div>

                    {/* Balance Display */}
                    <div className="mb-8 relative">
                      <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Bring</p>
                      <div className="flex items-baseline gap-1">
                        <span className="text-4xl font-bold text-white tracking-tight">$5,000</span>
                        <span className="text-xl text-slate-500">or more</span>
                      </div>
                      {/* Decorative line graph */}
                      <div className="absolute bottom-1 right-0 w-16 h-8 opacity-50">
                         <svg viewBox="0 0 100 40" className="w-full h-full stroke-emerald-400 fill-none" strokeWidth="3"><path d="M0 35 Q 25 35, 35 20 T 70 20 T 100 5" /></svg>
                      </div>
                    </div>

                    {/* Reward Notification Pill */}
                    <div className="relative bg-gradient-to-r from-slate-800 to-slate-800/50 rounded-2xl p-4 border border-white/5 overflow-hidden group-hover:border-[#E61C5D]/30 transition-colors">
                       <div className="flex items-center gap-4 relative z-10">
                          <div className="w-10 h-10 rounded-full bg-[#E61C5D]/10 flex items-center justify-center shrink-0 border border-[#E61C5D]/20">
                            <svg className="w-5 h-5 text-[#E61C5D]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                          </div>
                          <div>
                            <p className="text-white font-bold text-sm">Enjoy</p>
                            <p className="text-slate-400 text-xs">1 Year Free Subscription</p>
                          </div>
                       </div>
                    </div>
                  </div>

                  {/* Floating 'Zero Fee' Badge */}
                  <div className="absolute -right-6 top-16 bg-white p-4 rounded-2xl shadow-[0_20px_40px_-10px_rgba(0,0,0,0.3)] transform rotate-[10deg] border border-slate-100 group-hover:rotate-[5deg] group-hover:scale-105 transition-all duration-500 delay-100">
                    <div className="flex flex-col items-center">
                       <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-1">Annual Fee</span>
                       <span className="text-2xl font-extrabold text-slate-900">$0.00</span>
                    </div>
                  </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security Section (Replaces Stats) */}
      <section id="security" className="py-24 bg-white border-t border-slate-100">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Secure & Reliable Banking
            </h2>
            <p className="text-slate-500 text-lg">
              Meeting the $5,000 threshold is safe and simple. We uphold the highest standards of security for your funds.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {/* Feature 1 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Bank-Grade Security</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Protected by encryption and robust multi-factor authentication to keep your data and funds secure.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Regulatory Compliance</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                We operate with full transparency and adhere to strict US & International financial regulations.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="flex flex-col items-center text-center group">
              <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">24/7 Priority Support</h3>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Have questions about your eligibility? Our dedicated support team is available around the clock.
              </p>
            </div>
          </div>
        </div>
      </section>



      {/* -----------------------------------------------------------------------
          NEW: FAQ SECTION
      ----------------------------------------------------------------------- */}
      <section id="faq" className="py-24 bg-slate-50">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-slate-500">Everything you need to know about the fee waiver program.</p>
          </div>

          <div className="space-y-4">
            <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">What types of deposits count towards the $5,000 threshold?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                Eligible deposit types include ACH Transfers, Wire Transfers, SWIFT Transfers, and Card Credit.
              </div>
            </details>

            <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">Are P2P transfers included in the threshold calculation?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                No, P2P transfers are strictly excluded from the threshold calculation.
              </div>
            </details>

            <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">What fees are covered by the waiver once the threshold is met?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                The waiver covers the annual Basic Subscription fees for one USD account and one virtual card.
              </div>
            </details>

             <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">When does the progress counter for eligibility reset?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                The progress counter resets every year in January.
              </div>
            </details>

            <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">I have multiple USD accounts, will I be eligible if I bring total USD 5,000 to all my USD accounts?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                Yes, you will be eligible if you bring total USD 5,000 to all your USD accounts. But waiver will apply only to your basic subscription fee (1 USD account and 1 virtual card).
              </div>
            </details>

             <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">Is there a fee for additional USD accounts or cards?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                Yes, fees for additional USD accounts and cards are not covered by the waiver.
              </div>
            </details>

             <details className="group bg-white rounded-2xl border border-slate-200 open:shadow-lg open:border-[#E61C5D]/30 transition-all duration-300">
              <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                <span className="font-bold text-slate-900 text-lg">When will Priyo Pay waive the subscription fee if user is eligible?</span>
                <span className="transform group-open:rotate-180 transition-transform duration-300 text-slate-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </span>
              </summary>
              <div className="px-6 pb-6 text-slate-600 leading-relaxed border-t border-slate-100/50 pt-4">
                The subscription fee waiver applies immediately from the next billing cycle for the following year.
              </div>
            </details>

            
          </div>
        </div>
      </section>

     

      {/* -----------------------------------------------------------------------
          ORIGINAL FOOTER (Preserved)
      ----------------------------------------------------------------------- */}
      <footer className="bg-gray-900 text-white py-16 px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-5 gap-8 mb-12">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 mb-6">
                <img src="/priyopay-logo.png" alt="Priyo Pay" className="w-auto h-5 mt-[-14px]" />
              </div>
              <p className="text-gray-400 leading-relaxed mb-6">
                Priyo is a fintech company, not a bank. Banking services are provided by Regent Bank, Member FDIC. FDIC insurance applies under specific conditions and only covers bank failures.
              </p>
              <div className="space-y-2 text-sm text-gray-400">
                <p>FDIC Insured • Bank-Level Security</p>
                <p>Licensed Money Transmitter</p>
              </div>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">product</h3>
              <ul className="space-y-2">
                <li><a href="https://www.priyo.com/fees/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Fees</a></li>
                <li><a href="https://www.priyo.com/card/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Card</a></li>
                <li><a href="https://www.priyo.com/personal/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Personal Bank Account</a></li>
                <li><a href="https://www.priyo.com/business/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Business Bank Account</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">company</h3>
              <ul className="space-y-2">
                <li><a href="https://news.priyo.com/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">News</a></li>
                <li><a href="https://www.priyo.com/about/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">About</a></li>
                <li><a href="https://www.priyo.com/services/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Service</a></li>
                <li><a href="https://jobs.priyo.com/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Careers</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">support</h3>
              <ul className="space-y-2">
                <li><a href="https://www.priyo.com/blog/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Blog</a></li>
                <li><a href="https://www.priyo.com/offers/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Offers</a></li>
                <li><a href="https://www.priyo.com/contact/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</a></li>
                <li><a href="https://help.priyo.com/en/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Help Center</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-semibold text-white mb-4 capitalize">legal</h3>
              <ul className="space-y-2">
                <li><a href="https://www.priyo.com/privacy/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Privacy</a></li>
                <li><a href="https://www.priyo.com/terms/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Terms</a></li>
                <li><a href="https://pay.priyo.com/security" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Security</a></li>
                <li><a href="https://www.priyo.com/disclosures/" target="_blank" className="text-gray-400 hover:text-white transition-colors text-sm">Disclosure</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-gray-400 text-sm">© 2014 - 2026 Priyo. All Rights Reserved.</p>
              <div className="flex items-center space-x-6 text-sm text-gray-400">
                <span>🇺🇸 United States of America</span>
                <span>🇧🇩 Bangladesh</span>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
};