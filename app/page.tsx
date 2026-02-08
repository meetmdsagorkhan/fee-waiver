export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <img src="/Priyo Pay Logo.svg" alt="Priyo Pay" className="w-auto h-6" />
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-600 hover:text-blue-600 transition-colors">Features</a>
              <a href="#conversion" className="text-gray-600 hover:text-blue-600 transition-colors">Conversion</a>
              <a href="#audience" className="text-gray-600 hover:text-blue-600 transition-colors">Audience</a>
              <p className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">Dashboard</p>
            </nav>
            <div className="flex">
              <div className="hidden md:flex">
                <div className="relative group mr-2">
                  <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help" aria-hidden="true">
                      <circle cx="12" cy="12" r="10"></circle>
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
                      <path d="M12 17h.01"></path>
                    </svg>
                  </button>
                  <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs px-2 py-1 rounded shadow-lg whitespace-nowrap z-10">Visit Help Center</div>
                </div>
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 mr-2">Log In</button>
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 bg-gradient-to-r from-blue-600 to-green-500 hover:from-blue-700 hover:to-green-600">Get Started</button>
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

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="bg-gradient-to-r from-[#E61C5D] to-[#FF6A00]">
          <div className="absolute inset-0 bg-black opacity-10"></div>
          <div className="relative container mx-auto px-6 py-24 text-center text-white">

            
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Subscription Fee Waiver Offer
            </h1>
            
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-95">
              Enjoy 1 Year Free Basic Subscription when you bring USD 5,000 to your Priyo Pay USD account
            </p>
            
            <button className="bg-white text-[#E61C5D] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center gap-2">
              Start Earning Rewards
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
          </div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-white opacity-10 rounded-full"></div>
      </section>

      {/* Offer Details Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] bg-clip-text text-transparent mb-4">
                Updated Subscription Fee Waiver Terms
              </h2>
              <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                We've enhanced our subscription fee waiver policy to better reward our most active users while maintaining long-term service quality.
              </p>
            </div>

            {/* Updated Terms Table */}
            <div className="overflow-x-auto mb-12">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                    <th className="text-left p-6 text-gray-700 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-200">
                      Eligibility
                    </th>
                    <th className="text-left p-6 text-gray-700 font-semibold text-sm uppercase tracking-wider border-b-2 border-gray-200">
                      Updated Terms
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-6 font-medium text-gray-900">
                      Bring USD 5,000 to Priyo Pay USD account
                    </td>
                    <td className="p-6">
                      <span className="text-[#E61C5D] font-bold text-lg">USD 5,000</span>
                    </td>
                  </tr>
                  <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                    <td className="p-6 font-medium text-gray-900">Reward</td>
                    <td className="p-6">
                      <span className="text-[#E61C5D] font-bold text-lg">1 Year Free Basic Subscription</span>
                    </td>
                  </tr>
                  <tr className="hover:bg-gray-50 transition-colors">
                    <td className="p-6 font-medium text-gray-900">When it Applies</td>
                    <td className="p-6">
                      <span className="text-[#E61C5D] font-bold text-lg">Immediately from next billing cycle</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* How it works */}
            <div className="bg-gradient-to-r from-[#E61C5D]/5 to-[#FF6A00]/5 rounded-2xl p-8 border-l-4 border-[#E61C5D]">
              <h3 className="text-2xl font-bold text-[#E61C5D] mb-4">How it works:</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Once you bring <strong>USD 5,000</strong> to your Priyo Pay USD account, your 1-year basic subscription fee waiver will be applied automatically starting from your <strong>next billing cycle</strong>. No action is required from your side.
              </p>
            </div>

            {/* Effective immediately box */}
            <div className="mt-8 bg-[#E61C5D]/10 border-2 border-[#E61C5D] rounded-2xl p-6 text-center">
              <h4 className="text-[#E61C5D] font-bold text-xl mb-2">Effective immediately:</h4>
              <p className="text-gray-700">This updated policy applies to all users from now onward.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] bg-clip-text text-transparent mb-4">
              Why Choose Priyo Pay?
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Experience the benefits of our enhanced fee waiver program designed with you in mind
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Generous Threshold */}
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:shadow-2xl transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Generous Threshold</h3>
              <p className="text-gray-600 leading-relaxed">
                Reach just USD 5,000 in your Priyo Pay USD account to qualify for the fee waiver
              </p>
            </div>

            {/* Valuable Reward */}
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:shadow-2xl transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Valuable Reward</h3>
              <p className="text-gray-600 leading-relaxed">
                Enjoy 1 year of free basic subscription - a significant value for active users
              </p>
            </div>

            {/* Instant Application */}
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:shadow-2xl transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Instant Application</h3>
              <p className="text-gray-600 leading-relaxed">
                Your fee waiver applies immediately from the next billing cycle - no waiting period
              </p>
            </div>

            {/* Automatic Process */}
            <div className="text-center group">
              <div className="w-16 h-16 bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] rounded-full flex items-center justify-center mx-auto mb-6 text-white group-hover:shadow-2xl transition-all duration-300">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Automatic Process</h3>
              <p className="text-gray-600 leading-relaxed">
                No manual action required - the waiver is applied automatically once you qualify
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="conversion" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <svg className="w-12 h-12 text-[#E61C5D] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
              </svg>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                USD 5,000
              </div>
              <div className="text-gray-600">Account Funding Threshold</div>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <svg className="w-12 h-12 text-[#E61C5D] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                1 Year
              </div>
              <div className="text-gray-600">Free Subscription</div>
            </div>

            <div className="bg-white rounded-2xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
              <svg className="w-12 h-12 text-[#E61C5D] mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div className="text-3xl font-bold bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] bg-clip-text text-transparent mb-2">
                0 Days
              </div>
              <div className="text-gray-600">Waiting Period</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="audience" className="py-20 bg-gradient-to-r from-[#E61C5D] to-[#FF6A00] relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative container mx-auto px-6 text-center text-white">
          <svg className="w-16 h-16 mx-auto mb-6 text-yellow-300" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
          </svg>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Earning Your Fee Waiver Today
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto opacity-95">
            Continue using Priyo Pay and bring USD 5,000 to your USD account to start earning your fee waiver
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-[#E61C5D] px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transition-all duration-300 inline-flex items-center justify-center gap-2">
              View Your Account
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#E61C5D] transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-white opacity-10 rounded-full"></div>
      </section>

      {/* Footer */}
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
  )
}
