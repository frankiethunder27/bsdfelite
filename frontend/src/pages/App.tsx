import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function App() {
  const navigate = useNavigate();

  const studios = [
    {
      id: 'email',
      name: 'Email Studio',
      icon: '📧',
      description: 'Craft compelling email copy that converts and builds lasting customer relationships',
      color: 'from-blue-500 to-cyan-500',
      tools: [
        { icon: '✨', name: 'Subject Line Sorcerer' },
        { icon: '🎯', name: 'Email Marketing Maestro' },
        { icon: '💎', name: 'Upsell Ultimatum' },
        { icon: '🔄', name: 'Re-engagement Renovator' },
        { icon: '👋', name: 'Welcome Wizard' }
      ]
    },
    {
      id: 'social',
      name: 'Social Studio',
      icon: '📱',
      description: 'Create engaging social media content that builds authority and grows your audience',
      color: 'from-purple-500 to-pink-500',
      tools: [
        { icon: '🧵', name: 'Tweetstorm Tycoon' },
        { icon: '🚀', name: 'Dynamic X Post Generator' },
        { icon: '⚔️', name: 'Katana Comments' },
        { icon: '💬', name: 'Smart Response Generator' },
        { icon: '#️⃣', name: 'Hashtag Hero' }
      ]
    },
    {
      id: 'content',
      name: 'Content Studio',
      icon: '📝',
      description: 'Build outlines, talking points, and spark lists that make long-form content easy to finish',
      color: 'from-green-500 to-emerald-500',
      tools: [
        { icon: '✍️', name: 'Blog Brilliance' },
        { icon: '🎯', name: 'Headline Hero' },
        { icon: '🔍', name: 'SEO Sage' },
        { icon: '♻️', name: 'Content Repurposer' },
        { icon: '🚀', name: 'Landing Page Legend' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#0099FF]">
      {/* Header */}
      <header className="bg-black border-b-4 border-[#fcd502]">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#0099FF] rounded-lg flex items-center justify-center text-2xl">
                ⚡
              </div>
              <div>
                <h1 className="font-heading font-black text-2xl text-[#fcd502] tracking-tight">
                  MINDMEKKA CONTENT STUDIOS
                </h1>
                <p className="text-xs text-white font-medium uppercase tracking-wider">Make Content Simple Again</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        {/* Hero Section */}
        <div className="mb-20 relative overflow-visible">
          {/* Decorative shapes removed per TASK-6 */}
          
          <h2 className="font-heading font-black text-7xl md:text-8xl mb-6 leading-none relative z-10">
            <span className="text-white">CONTENT</span>
            <br />
            <span className="text-white">CREATION</span>
            <br />
            <span className="text-white">MADE</span>
            <br />
            <span className="text-[#fcd502]">SIMPLE,</span>
            <br />
            <span className="text-[#fcd502]">FAST &</span>
            <br />
            <span className="text-[#fcd502]">EFFECTIVE.</span>
          </h2>
          <p className="text-xl md:text-2xl text-white font-bold max-w-2xl">
            Choose your studio. Pick your tool. Get strategic outlines, prompts, and sparks so final drafts come together fast.
          </p>
          
          {/* Stats Banner */}
          <div className="mt-8 inline-block">
            <div className="bg-black border-4 border-[#fcd502] px-8 py-4 shadow-[8px_8px_0px_0px_rgba(252,213,2,1)]">
              <p className="font-heading font-black text-2xl md:text-3xl text-white">
                <span className="text-[#fcd502]">5</span> STUDIOS • <span className="text-[#fcd502]">40</span> TOOLS • <span className="text-[#fcd502]">ENDLESS</span> POSSIBILITIES
              </p>
            </div>
          </div>
        </div>

        {/* Studios Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {studios.map((studio) => (
            <Card 
              key={studio.id} 
              className="bg-white border-4 border-black hover:border-[#fcd502] transition-all duration-300 cursor-pointer group overflow-hidden shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(252,213,2,1)] hover:-translate-y-1"
              onClick={() => navigate(`/${studio.id}`)}
            >
              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-5xl">{studio.icon}</div>
                  <CardTitle className="font-heading font-bold text-2xl text-black">
                    {studio.name}
                  </CardTitle>
                </div>
                <CardDescription className="text-base text-gray-700 font-medium">
                  {studio.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Tools List */}
                <div className="space-y-2">
                  <p className="text-sm font-bold text-black uppercase tracking-wide">Tools Included:</p>
                  <div className="space-y-1.5">
                    {studio.tools.map((tool, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <span className="text-lg">{tool.icon}</span>
                        <span className="text-gray-800 font-medium">{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <Button 
                  className="w-full bg-black hover:bg-[#fcd502] text-white hover:text-black font-heading font-bold text-lg py-6 border-4 border-black transition-all duration-300 uppercase tracking-wide whitespace-normal break-words"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/${studio.id}`);
                  }}
                >
                  Explore Studio →
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Coming Soon Section */}
        <div className="text-center">
          <h3 className="font-heading font-bold text-3xl mb-6 text-white uppercase">More Studios Coming Soon</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {['🎥 YouTube Studio', '🚀 Funnel Studio', '🔍 SEO Studio', '🧠 Business Builder Studio', '⏱️ Productivity Studio'].map((studio) => (
              <div 
                key={studio}
                className="px-6 py-3 bg-white border-4 border-black text-black font-heading font-bold uppercase text-sm shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                {studio}
              </div>
            ))}
          </div>
        </div>

        {/* No Code Creators Club promo */}
        <div className="mt-14 bg-[#39c1c8] border-4 border-black rounded-3xl p-6 md:p-10 shadow-[14px_14px_0px_0px_rgba(0,0,0,1)]">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-4 text-black">
              <div className="inline-flex items-center gap-2 px-4 py-1 border-2 border-black rounded-full text-xs font-heading uppercase tracking-[0.3em] bg-white/80">
                Curated Stack
              </div>
              <div>
                <p className="text-sm font-heading uppercase tracking-[0.3em] text-black/80">Featured Directory</p>
                <h3 className="font-heading font-black text-3xl md:text-4xl">No Code Creators Club</h3>
              </div>
              <p className="text-base md:text-lg font-semibold max-w-3xl">
                Shortcut your build week with high-conviction no-code tool pairings, vetted workflows, and real operator notes so you stop
                guessing which stack actually ships.
              </p>
            </div>
            <Button
              asChild
              className="bg-black hover:bg-white text-white hover:text-black font-heading font-bold text-base md:text-lg px-8 py-6 border-4 border-black uppercase whitespace-normal"
            >
              <a href="https://nocodecreatorsclub.com" target="_blank" rel="noreferrer">
                Explore the directory →
              </a>
            </Button>
          </div>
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
