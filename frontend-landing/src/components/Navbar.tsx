import { useState, useEffect } from 'react';
import { ChevronDown, ArrowRight, Menu, X, Users } from 'lucide-react';
import { MagneticButton } from './MagneticButton';
import { getVerifiedSession } from '../lib/auth';

interface NavbarProps {
  onOpenAuth?: (mode: 'login' | 'signup') => void;
}

export function Navbar({ onOpenAuth }: NavbarProps) {
  const handleAuthAction = (mode: 'login' | 'signup') => {
    if (getVerifiedSession()) {
      window.location.href = '/app.html#dashboard';
      return;
    }
    if (onOpenAuth) onOpenAuth(mode);
    else window.location.hash = `#${mode}`;
  };
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [activeSolTab, setActiveSolTab] = useState<'industry' | 'team' | 'business'>('industry');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
      className={`sticky top-0 left-0 right-0 z-50 transition-all duration-300 bg-white border-b border-slate-200 ${
        isScrolled
          ? 'shadow-[0_4px_24px_rgba(0,112,243,0.06)] py-2.5'
          : 'py-3'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#home" aria-label="HEA Link Home" className="flex items-center gap-2 group shrink-0 min-h-[44px]">
          <svg
            className="w-8 h-6 text-[#0070f3] group-hover:scale-105 transition-transform"
            viewBox="0 0 54 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M15.5 8C10.25 8 6 12.25 6 17.5C6 22.75 10.25 27 15.5 27C21.2 27 24.6 20.8 27 17.5C29.4 14.2 32.8 8 38.5 8C43.75 8 48 12.25 48 17.5C48 22.75 43.75 27 38.5 27C32.8 27 29.4 20.8 27 17.5C24.6 14.2 21.2 8 15.5 8Z"
              stroke="#0070f3"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <div className="font-extrabold text-[22px] tracking-tight text-[#0070f3] flex items-center gap-1">
            <span>HEA</span> <span>Link</span>
          </div>
        </a>

        {/* Desktop Navigation Links with Mega Dropdowns */}
        <nav
          className="hidden lg:flex items-center gap-6"
          onMouseLeave={() => setActiveDropdown(null)}
        >
          {/* 1. Platform Mega Menu */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveDropdown('platform')}
              onClick={() => setActiveDropdown(activeDropdown === 'platform' ? null : 'platform')}
              className={`flex items-center gap-1 py-1.5 text-[15px] font-medium transition-colors ${
                activeDropdown === 'platform' ? 'text-[#0070f3]' : 'text-slate-600 hover:text-[#0070f3]'
              }`}
            >
              <span>Platform</span>
              <span className="text-xs opacity-60 ml-0.5">▾</span>
            </button>

            {activeDropdown === 'platform' && (
              <div
                style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
                className="absolute top-full left-0 mt-2 w-[540px] bg-white solid-card-dropdown rounded-2xl shadow-2xl border border-slate-200 p-6 grid grid-cols-2 gap-6 z-50"
              >
                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Products</div>
                  <div className="space-y-3">
                    <a href="#shortlinks" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/link-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">URL Shortener</div>
                        <div className="text-[11px] text-slate-500">Customize, share and track links</div>
                      </div>
                    </a>

                    <a href="#qrcodes" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/qr-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">QR Code Studio</div>
                        <div className="text-[11px] text-slate-500">Dynamic high-density vector codes</div>
                      </div>
                    </a>

                    <a href="#biopages" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/bio-page-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">Pages &amp; Bio</div>
                        <div className="text-[11px] text-slate-500">Mobile link profiles for creators</div>
                      </div>
                    </a>

                    <a href="#analytics" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/velocity-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">Detailed Analytics</div>
                        <div className="text-[11px] text-slate-500">Real-time visitor intelligence</div>
                      </div>
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-3">Core Features</div>
                  <div className="space-y-3">
                    <a href="#features" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/globe-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">Branded Domains</div>
                        <div className="text-[11px] text-slate-500">Attach custom CNAME domains</div>
                      </div>
                    </a>

                    <a href="#features" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/shield-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">Password &amp; Expiry</div>
                        <div className="text-[11px] text-slate-500">Protect confidential links</div>
                      </div>
                    </a>

                    <a href="#features" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                      <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                        <img src="/images/utm-tag-3d.png" alt="" className="w-6 h-6 object-contain" />
                      </div>
                      <div>
                        <div className="text-xs font-bold text-[#0b132b]">UTM Campaign Builder</div>
                        <div className="text-[11px] text-slate-500">Automatic marketing attribution</div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. AI Mega Menu */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveDropdown('ai')}
              onClick={() => setActiveDropdown(activeDropdown === 'ai' ? null : 'ai')}
              className={`flex items-center gap-1 py-1.5 text-[15px] font-medium transition-colors ${
                activeDropdown === 'ai' ? 'text-[#0070f3]' : 'text-slate-600 hover:text-[#0070f3]'
              }`}
            >
              <span>AI</span>
              <span className="text-xs opacity-60 ml-0.5">▾</span>
            </button>

            {activeDropdown === 'ai' && (
              <div
                style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
                className="absolute top-full left-0 mt-2 w-80 bg-white solid-card-dropdown rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-3 z-50"
              >
                <a href="/ai/slug-generator" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                    <img src="/images/sparkles-3d.png" alt="" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0b132b]">AI Slug Generator</div>
                    <div className="text-[11px] text-slate-500">Recommends high-converting back-halves</div>
                  </div>
                </a>

                <a href="/ai/assist" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                    <img src="/images/ai-robot-3d.png" alt="" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0b132b]">HEA Assist AI</div>
                    <div className="text-[11px] text-slate-500">Ask conversational questions about clicks</div>
                  </div>
                </a>

                <a href="/ai/mcp" className="flex items-start gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors group">
                  <div className="p-1.5 rounded-lg bg-transparent shrink-0 flex items-center justify-center">
                    <img src="/images/api-chip-3d.png" alt="" className="w-6 h-6 object-contain" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0b132b]">Model Context Protocol (MCP)</div>
                    <div className="text-[11px] text-slate-500">Native integration with AI agents</div>
                  </div>
                </a>
              </div>
            )}
          </div>

          {/* 3. Solutions Mega Menu */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onClick={() => setActiveDropdown(activeDropdown === 'solutions' ? null : 'solutions')}
              className={`flex items-center gap-1 py-1.5 text-[15px] font-medium transition-colors ${
                activeDropdown === 'solutions' ? 'text-[#0070f3]' : 'text-slate-600 hover:text-[#0070f3]'
              }`}
            >
              <span>Solutions</span>
              <span className="text-xs opacity-60 ml-0.5">▾</span>
            </button>

            {activeDropdown === 'solutions' && (
              <div
                style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
                className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[560px] bg-white solid-card-dropdown rounded-2xl shadow-2xl border border-slate-200 p-6 z-50"
              >
                <div className="flex gap-2 p-1 bg-slate-100 rounded-xl mb-4 text-xs font-semibold">
                  <button
                    onClick={() => setActiveSolTab('industry')}
                    type="button"
                    className={`flex-1 py-1.5 rounded-lg transition-colors ${activeSolTab === 'industry' ? 'bg-white text-[#0070f3] shadow-sm' : 'text-slate-600'}`}
                  >
                    BY INDUSTRY
                  </button>
                  <button
                    onClick={() => setActiveSolTab('team')}
                    type="button"
                    className={`flex-1 py-1.5 rounded-lg transition-colors ${activeSolTab === 'team' ? 'bg-white text-[#0070f3] shadow-sm' : 'text-slate-600'}`}
                  >
                    BY TEAM
                  </button>
                  <button
                    onClick={() => setActiveSolTab('business')}
                    type="button"
                    className={`flex-1 py-1.5 rounded-lg transition-colors ${activeSolTab === 'business' ? 'bg-white text-[#0070f3] shadow-sm' : 'text-slate-600'}`}
                  >
                    BY BUSINESS
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  {activeSolTab === 'industry' && (
                    <>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/retail-3d.png" alt="" className="w-5 h-5 object-contain" /> Retail &amp; E-Commerce</div>
                        <div className="text-slate-500">Product launch tracking and SMS discounts.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/media-3d.png" alt="" className="w-5 h-5 object-contain" /> Media &amp; Creators</div>
                        <div className="text-slate-500">Trailer links, ticket sales &amp; bio pages.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/laptop-3d.png" alt="" className="w-5 h-5 object-contain" /> Technology &amp; SaaS</div>
                        <div className="text-slate-500">Route beta downloads &amp; track ROI.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/health-3d.png" alt="" className="w-5 h-5 object-contain" /> Healthcare &amp; Services</div>
                        <div className="text-slate-500">Secure patient portal &amp; brochure routing.</div>
                      </a>
                    </>
                  )}

                  {activeSolTab === 'team' && (
                    <>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/bolt-3d.png" alt="" className="w-5 h-5 object-contain" /> Developers &amp; Engineers</div>
                        <div className="text-slate-500">Automate link creation with REST API.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/velocity-3d.png" alt="" className="w-5 h-5 object-contain" /> Marketing &amp; Growth</div>
                        <div className="text-slate-500">Optimize UTM campaigns across social and email.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/support-3d.png" alt="" className="w-5 h-5 object-contain" /> Customer Support</div>
                        <div className="text-slate-500">Shorten troubleshooting docs for clean delivery.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/team-3d.png" alt="" className="w-5 h-5 object-contain" /> Operations &amp; HR</div>
                        <div className="text-slate-500">Internal company notices and event QR codes.</div>
                      </a>
                    </>
                  )}

                  {activeSolTab === 'business' && (
                    <>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/sprout-3d.png" alt="" className="w-5 h-5 object-contain" /> Small Business</div>
                        <div className="text-slate-500">Free and accessible tools to establish presence.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/growth-3d.png" alt="" className="w-5 h-5 object-contain" /> Midmarket Growth</div>
                        <div className="text-slate-500">Custom domains, team seats &amp; history.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/enterprise-3d.png" alt="" className="w-5 h-5 object-contain" /> Enterprise Scale</div>
                        <div className="text-slate-500">Dedicated SLA, 99.99% uptime &amp; SOC2.</div>
                      </a>
                      <a href="#solutions" className="p-3 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors border border-slate-100">
                        <div className="font-bold text-[#0b132b] mb-1 flex items-center gap-2"><img src="/images/globe-3d.png" alt="" className="w-5 h-5 object-contain" /> Global Agencies</div>
                        <div className="text-slate-500">Multi-client workspace architecture.</div>
                      </a>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* 4. Resources Dropdown */}
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setActiveDropdown('resources')}
              onClick={() => setActiveDropdown(activeDropdown === 'resources' ? null : 'resources')}
              className={`flex items-center gap-1 py-1.5 text-[15px] font-medium transition-colors ${
                activeDropdown === 'resources' ? 'text-[#0070f3]' : 'text-slate-600 hover:text-[#0070f3]'
              }`}
            >
              <span>Resources</span>
              <span className="text-xs opacity-60 ml-0.5">▾</span>
            </button>

            {activeDropdown === 'resources' && (
              <div
                style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
                className="absolute top-full left-0 mt-2 w-72 bg-white solid-card-dropdown rounded-2xl shadow-2xl border border-slate-200 p-5 space-y-2 z-50"
              >
                <a href="/integrations" className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs font-semibold text-[#0b132b]">
                  <img src="/images/layers-3d.png" alt="" className="w-5 h-5 object-contain" /> Integrations Hub
                </a>
                <a href="/resources/utm-guide" className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs font-semibold text-[#0b132b]">
                  <img src="/images/utm-tag-3d.png" alt="" className="w-5 h-5 object-contain" /> UTM Campaign Guide
                </a>
                <a href="/help" className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs font-semibold text-[#0b132b]">
                  <img src="/images/help-3d.png" alt="" className="w-5 h-5 object-contain" /> Help Center &amp; FAQ
                </a>
                <a href="/developers" className="flex items-center gap-3 p-2 rounded-xl hover:bg-slate-50 transition-colors text-xs font-semibold text-[#0b132b]">
                  <img src="/images/api-chip-3d.png" alt="" className="w-5 h-5 object-contain" /> Developer REST API
                </a>
              </div>
            )}
          </div>

          {/* 5. Pricing Direct Link */}
          <a
            href="#pricing"
            className="py-1.5 text-[15px] font-medium text-slate-600 hover:text-[#0070f3] transition-colors"
          >
            Pricing
          </a>
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleAuthAction('login')}
            className="text-[15px] font-medium text-slate-700 hover:text-[#0070f3] transition-colors px-3 py-2 min-h-[44px] cursor-pointer"
          >
            Log in
          </button>
          <MagneticButton
            onClick={() => handleAuthAction('signup')}
            className="px-5 py-2.5 min-h-[44px] bg-[#0070f3] hover:bg-[#0060d4] text-white text-[14px] font-semibold rounded-full shadow-sm transition-all"
          >
            <span className="flex items-center gap-1.5">
              Sign up free
              <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </MagneticButton>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          type="button"
          className="lg:hidden p-2.5 min-w-[44px] min-h-[44px] flex items-center justify-center text-slate-700 hover:text-[#0070f3] rounded-lg transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{ backgroundColor: '#ffffff', opacity: 1, backdropFilter: 'none', WebkitBackdropFilter: 'none' }}
          className="lg:hidden bg-white solid-card-dropdown border-t border-slate-200 px-6 py-6 space-y-4 shadow-2xl z-50"
        >
          <div className="flex flex-col space-y-1 font-semibold text-slate-800 text-sm">
            <a href="#shortlinks" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              URL Shortener
            </a>
            <a href="#qrcodes" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              QR Code Studio
            </a>
            <a href="#biopages" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              Bio Landing Pages
            </a>
            <a href="#analytics" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              Live Analytics
            </a>
            <a href="#ai" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              AI Tools
            </a>
            <a href="/pricing" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              Pricing
            </a>
            <a href="/faq" onClick={() => setMobileMenuOpen(false)} className="py-3 min-h-[44px] flex items-center hover:text-[#0070f3]">
              FAQ
            </a>
          </div>

          <div className="pt-4 border-t border-slate-200/60 flex flex-col gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleAuthAction('login');
              }}
              className="w-full text-center py-3 min-h-[44px] font-semibold text-[#0b132b] bg-slate-100/80 rounded-xl"
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                handleAuthAction('signup');
              }}
              className="w-full text-center py-3 min-h-[44px] font-semibold text-white bg-[#0070f3] rounded-xl shadow-btn-glow"
            >
              Sign up free →
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
