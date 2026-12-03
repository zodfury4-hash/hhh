import { Zap } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

const FEATURES = [
  {
    icon: '/images/globe-3d.png',
    title: 'Custom Branded Domains',
    desc: 'Connect your own domain (e.g. link.yourcompany.com) with automated free SSL certification and DNS verification in under 60 seconds.',
  },
  {
    icon: '/images/lock-3d.png',
    title: 'Password & Expiry Shield',
    desc: 'Protect sensitive preview links with customizable passwords or schedule automated expiration dates after promo windows close.',
  },
  {
    icon: '/images/utm-tag-3d.png',
    title: 'Visual UTM Campaign Builder',
    desc: 'Automatically append source, medium, campaign, and content tags to maintain 100% clean attribution in Google Analytics 4.',
  },
  {
    icon: '/images/team-3d.png',
    title: 'Multi-User Team Workspaces',
    desc: 'Invite collaborators, assign role-based permissions (Admin, Editor, Viewer), and manage shared link libraries effortlessly.',
  },
  {
    icon: '/images/bolt-3d.png',
    title: '99.99% Uptime Cloud SLA',
    desc: 'Distributed across global Anycast edge networks for instant sub-80ms resolution anywhere on the planet with zero downtime.',
  },
  {
    icon: '/images/api-chip-3d.png',
    title: 'Enterprise REST API & Webhooks',
    desc: 'Automate link shortening directly within your CI/CD pipelines, mobile applications, or CRM with comprehensive Swagger documentation.',
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 lg:py-32 overflow-hidden z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0070f3] text-xs font-semibold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5" />
            Engineered for High-Growth Scale
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0b132b] tracking-tight">
            Everything your team needs to <span className="text-[#0070f3]">scale link ops</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
            From single creators to global marketing departments, HEA Link provides the reliable
            infrastructure required to power mission-critical customer journeys.
          </p>
        </div>

        {/* 6 Feature Tilt Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((f, i) => (
            <TiltCard key={i} className="p-7 space-y-4 shadow-glass hover:shadow-glass-hover">
              <div className="w-12 h-12 rounded-2xl bg-transparent flex items-center justify-center">
                <img src={f.icon} alt={f.title} className="w-10 h-10 object-contain" />
              </div>
              <h3 className="font-bold text-lg text-[#0b132b]">{f.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.desc}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}
