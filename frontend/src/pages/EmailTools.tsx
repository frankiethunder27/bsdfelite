import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const emailToolPicks = [
  {
    id: 'encharge',
    name: 'Encharge',
    tagline: 'Behavior-driven automations for lean teams who still want enterprise-level control.',
    positioning:
      'Perfect when you want visual customer journeys, granular branching, and instant data syncs without babysitting zaps.',
    proofPoints: [
      'Native product + marketing data sync keeps segments fresh',
      'Visual flow builder makes 20+ step journeys actually readable',
      'Pricing stays sane even once your list crosses 50k contacts'
    ],
    bestFor: 'Lifecycle marketers who need advanced logic without hiring a full-time marketing ops team.',
    affiliateUrl: 'https://example.com/affiliate/encharge'
  },
  {
    id: 'instantly',
    name: 'Instantly',
    tagline: 'Deliverability-obsessed sending engine built for cold + warm outreach at scale.',
    positioning:
      'Use it when inbox placement matters more than vanity analytics—warming, rotating, and throttling is handled for you.',
    proofPoints: [
      'Mailbox rotation + warm-up keeps sender reputation healthy',
      'Simple campaign cloning to test angles without rewriting flows',
      'Reporting highlights which domains or offers start fatiguing'
    ],
    bestFor: 'Revenue teams running outbound or lifecycle reactivation who can’t afford spam-folder roulette.',
    affiliateUrl: 'https://example.com/affiliate/instantly'
  },
  {
    id: 'email-octopus',
    name: 'EmailOctopus',
    tagline: 'Indie-friendly email marketing that keeps things fast, clean, and affordable.',
    positioning:
      'Lean teams get automations, segmentation, and templates without paying enterprise tax or wading through bloated UI.',
    proofPoints: [
      'Simple automation builder that takes minutes—not hours—to ship sequences',
      'Generous contact limits plus pay-as-you-grow pricing keeps budgets predictable',
      'Built-in landing pages + forms so you can launch without extra tooling'
    ],
    bestFor: 'Solo founders, indie newsletters, and side hustlers who want dependable infrastructure minus the complexity.',
    affiliateUrl: 'https://emailoctopus.com/?ref=frans'
  }
];

export default function EmailTools() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0099FF]">
      {/* Header */}
      <header className="bg-black border-b-4 border-[#fcd502]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#0099FF] rounded-lg flex items-center justify-center text-2xl">⚡</div>
              <div>
                <h1 className="font-heading font-black text-2xl text-[#fcd502] tracking-tight">MINDMEKKA CONTENT STUDIOS</h1>
                <p className="text-xs text-white font-medium uppercase tracking-wider">Make Content Simple Again</p>
              </div>
            </div>
            <Button
              onClick={() => navigate('/email')}
              variant="outline"
              className="bg-white hover:bg-[#fcd502] text-black border-4 border-black font-heading font-bold uppercase whitespace-normal"
            >
              ← Back to Email Studio
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <div className="max-w-3xl text-white">
          <p className="text-sm font-heading uppercase tracking-[0.3em] mb-4">Email Stack Picks</p>
          <h2 className="font-heading font-black text-4xl md:text-5xl leading-tight mb-6">Handpicked autoresponders with actual unfair advantages</h2>
          <p className="text-lg font-semibold text-white/90">
            No bloated spreadsheets. Just the platforms we trust when we want better automations, cleaner deliverability, and pricing
            that doesn’t punish growth. Affiliate links are placeholders until final tracking URLs arrive.
          </p>
        </div>

        <div className="grid gap-8 mt-12">
          {emailToolPicks.map((tool) => (
            <Card
              key={tool.id}
              className="bg-white border-4 border-black shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
            >
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-heading uppercase tracking-[0.3em] text-black/70">Recommended</p>
                    <CardTitle className="font-heading font-black text-3xl text-black mt-2">{tool.name}</CardTitle>
                  </div>
                  <span className="text-xl font-heading px-4 py-2 border-2 border-black rounded-full whitespace-nowrap">Best for focus</span>
                </div>
                <CardDescription className="text-base text-gray-800 font-semibold mt-4">
                  {tool.tagline}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="bg-[#f1f4ff] border-2 border-black rounded-2xl p-5">
                  <p className="font-heading font-bold text-lg mb-2">When to reach for it</p>
                  <p className="text-gray-900 font-medium">{tool.positioning}</p>
                </div>
                <div>
                  <p className="font-heading font-bold text-lg mb-3">Why we vouch for it</p>
                  <ul className="space-y-2">
                    {tool.proofPoints.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-gray-900 font-medium">
                        <span className="text-[#fcd502] font-bold">▹</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="bg-black text-white rounded-2xl p-5 flex flex-col gap-3 border-2 border-white">
                  <p className="text-sm uppercase font-heading tracking-[0.3em] text-white/80">Ideal for</p>
                  <p className="font-heading text-xl font-bold leading-tight">{tool.bestFor}</p>
                  <Button
                    asChild
                    className="bg-[#fcd502] text-black hover:bg-[#ffe85c] font-heading font-bold text-base border-2 border-black"
                  >
                    <a href={tool.affiliateUrl} target="_blank" rel="noreferrer">
                      Explore {tool.name}
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 bg-white/20 border-2 border-white text-white rounded-2xl p-6 max-w-3xl">
          <p className="font-heading font-bold text-lg mb-1">Need another angle?</p>
          <p className="text-sm font-medium">
            We’ll keep adding lesser-known tools worth paying for. Drop us a note with your use case if you need something hyper-specific
            (commerce flows, SaaS trials, newsletter monetization, etc.).
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t-4 border-black bg-black mt-20">
        <div className="container mx-auto px-6 py-6 text-center">
          <p className="text-white font-bold">© 2025 Mindmekka Content Studios • Powered by OpenAI</p>
        </div>
      </footer>
    </div>
  );
}
