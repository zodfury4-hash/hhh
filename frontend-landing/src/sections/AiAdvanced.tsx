import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { TiltCard } from '../components/TiltCard';

const ASSIST_CAPABILITIES = [
  {
    icon: '/images/ai-robot-3d.png',
    title: 'HEA Assist AI',
    desc: 'Ask conversational questions about your link traffic, top referrers, and audience engagement.',
  },
  {
    icon: '/images/velocity-3d.png',
    title: 'Real-Time Click Telemetry',
    desc: 'Monitor visitor velocity, device breakdowns, and geolocation metrics as clicks happen.',
  },
  {
    icon: '/images/team-3d.png',
    title: 'Team Workspaces',
    desc: 'Role-based access controls and permissions with complete enterprise audit trails.',
  },
  {
    icon: '/images/shield-3d.png',
    title: 'Safe Link Verification',
    desc: 'Automated abuse protection and destination safety checks keep your audience protected.',
  },
];

export function AiAdvanced() {
  return (
    <section id="ai" className="relative py-24 lg:py-32 z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: HEA Assist AI CTA */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-[#0070f3] text-xs font-bold uppercase tracking-wider">
                HEA ASSIST AI
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0b132b] tracking-tight">
                Conversational intelligence for <span className="text-[#0070f3]">every link</span>
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Chat directly with HEA Assist AI to summarize traffic spikes, shorten links on demand, and uncover high-performing channels.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/75 backdrop-blur-md border border-white/80 shadow-glass space-y-4">
              <div className="flex items-center gap-3">
                <img src="/images/ai-robot-3d.png" alt="HEA Assist AI" className="w-10 h-10 object-contain" />
                <div>
                  <div className="text-sm font-bold text-[#0b132b]">HEA Assist AI Studio</div>
                  <div className="text-xs text-slate-500">Conversational link &amp; analytics copilot</div>
                </div>
              </div>
              <a
                href="/ai/assist"
                className="w-full py-3 px-4 rounded-xl bg-[#0070f3] hover:bg-blue-600 text-white font-semibold text-sm shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-200" />
                <span>Launch HEA Assist AI</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right Column: Capability Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4" id="adv">
            {ASSIST_CAPABILITIES.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
              >
                <TiltCard
                  maxTilt={6}
                  className="p-5 h-full rounded-2xl bg-white/70 backdrop-blur-md border border-white/80 shadow-glass hover:shadow-glass-hover transition-all space-y-3"
                >
                  <div className="w-11 h-11 rounded-xl bg-transparent flex items-center justify-center">
                    <img src={item.icon} alt={item.title} className="w-9 h-9 object-contain" />
                  </div>
                  <h3 className="font-bold text-base text-[#0b132b]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {item.desc}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
