import { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ToolInterface } from 'components/ToolInterface';
import brain from 'brain';
import { toast } from 'sonner';

// Tool configurations (metadata for UI placeholders/examples)
const TOOLS: Record<string, {
  name: string;
  icon: string;
  description: string;
  inputPlaceholder: string;
  contextPlaceholder?: string;
  studio?: 'email' | 'social' | 'content';
  studioColor?: string;
  examplePrompts?: string[];
  wordCountOptions?: number[];
}> = {
  // Email Studio Tools
  'subject-line-sorcerer': {
    name: 'Subject Line Sorcerer',
    icon: '✨',
    description: 'Generate attention-grabbing email subject lines that drive high open rates',
    inputPlaceholder: 'Describe your email content or promotion (e.g., "New product launch for eco-friendly water bottles")...',
    contextPlaceholder: 'Target audience, key benefits, urgency factors...',
    studio: 'email',
    studioColor: 'from-blue-500 to-cyan-500',
    examplePrompts: [
      'Flash sale ending tonight - 50% off all summer collection',
      'New feature announcement for project management tool',
      'Exclusive webinar invitation for marketing professionals',
      'Limited time offer: Free shipping on first order'
    ]
  },
  'email-marketing-maestro': {
    name: 'Email Marketing Maestro',
    icon: '🎯',
    description: 'Create persuasive email marketing copy that connects and converts',
    inputPlaceholder: 'Describe your email campaign goal (e.g., "Promote summer sale with 30% off")...',
    contextPlaceholder: 'Target audience, product details, call-to-action...',
    studio: 'email',
    studioColor: 'from-blue-500 to-cyan-500',
    examplePrompts: [
      'Promote our new AI-powered analytics dashboard to B2B customers',
      'Announce Black Friday deals for an e-commerce fashion brand',
      'Launch campaign for organic skincare line targeting millennials',
      'Newsletter featuring customer success stories and testimonials'
    ]
  },
  'upsell-ultimatum': {
    name: 'Upsell Ultimatum',
    icon: '💎',
    description: 'Craft compelling upsell and cross-sell emails that add value',
    inputPlaceholder: 'Describe the upsell offer (e.g., "Upgrade to premium plan with advanced features")...',
    contextPlaceholder: 'Current product, upgrade benefits, pricing...',
    studio: 'email',
    studioColor: 'from-blue-500 to-cyan-500',
    examplePrompts: [
      'Upgrade from basic to pro plan with unlimited storage',
      'Add premium support package to existing software subscription',
      'Cross-sell complementary accessories for recently purchased laptop',
      'Offer annual plan discount to monthly subscribers'
    ]
  },
  're-engagement-renovator': {
    name: 'Re-engagement Renovator',
    icon: '🔄',
    description: 'Bring inactive customers back with warm, compelling re-engagement copy',
    inputPlaceholder: 'Describe why you want to re-engage (e.g., "Haven\'t seen you in a while, we\'ve added new features")...',
    contextPlaceholder: 'Last interaction, new updates, special offers...',
    studio: 'email',
    studioColor: 'from-blue-500 to-cyan-500',
    examplePrompts: [
      'Win back customers who haven\'t purchased in 6 months with exclusive offer',
      'Re-engage inactive subscribers with platform updates and improvements',
      'Bring back lapsed gym members with special comeback discount',
      'Reconnect with dormant email list subscribers with fresh content'
    ]
  },
  'welcome-wizard': {
    name: 'Welcome Wizard',
    icon: '👋',
    description: 'Create welcoming onboarding email sequences that engage new subscribers',
    inputPlaceholder: 'Describe your service/product and what new users should know (e.g., "SaaS platform for project management")...',
    contextPlaceholder: 'Key features, getting started steps, support resources...',
    studio: 'email',
    studioColor: 'from-blue-500 to-cyan-500',
    examplePrompts: [
      'Welcome email for new fitness app subscribers with workout tips',
      'Onboarding sequence for online course platform students',
      'First-day email for newsletter subscribers about what to expect',
      'Welcome message for e-commerce customers after first purchase'
    ]
  },
  
  // Social Studio Tools
  'tweetstorm-tycoon': {
    name: 'Tweetstorm Tycoon',
    icon: '🧵',
    description: 'Generate viral Twitter/X threads that break down complex topics into engaging tweets',
    inputPlaceholder: 'Describe the topic for your thread (e.g., "How to build a successful startup in 2025")...',
    contextPlaceholder: 'Key points to cover, target audience, desired thread length...',
    studio: 'social',
    studioColor: 'from-purple-500 to-pink-500',
    examplePrompts: [
      '10 lessons learned from scaling a startup to $1M ARR',
      'The psychology behind viral content: what makes people share',
      'A beginner\'s guide to investing in cryptocurrency in 2025',
      'How to build an audience on X from zero to 10k followers'
    ]
  },
  'dynamic-x-post-generator': {
    name: 'Dynamic X Post Generator',
    icon: '🚀',
    description: 'Create engaging, concise X/Twitter posts that spark conversation',
    inputPlaceholder: 'What do you want to post about? (e.g., "Productivity tip for remote workers")...',
    contextPlaceholder: 'Key message, hashtags, call-to-action...',
    studio: 'social',
    studioColor: 'from-purple-500 to-pink-500',
    examplePrompts: [
      'Share a counterintuitive productivity tip about deep work',
      'Announce a new product feature with excitement and value proposition',
      'Hot take on the future of AI in creative industries',
      'Motivational post about overcoming entrepreneurial challenges'
    ]
  },
  'katana-comments': {
    name: 'Katana Comments',
    icon: '⚔️',
    description: 'Craft sharp, witty, and valuable social media comments that build authority',
    inputPlaceholder: 'Paste the post or describe the conversation you want to comment on...',
    contextPlaceholder: 'Your perspective, expertise to showcase, engagement goal...',
    studio: 'social',
    studioColor: 'from-purple-500 to-pink-500',
    examplePrompts: [
      'Respond to a post about AI replacing jobs with nuanced perspective',
      'Add value to discussion about effective marketing strategies',
      'Comment on viral post about work-life balance with personal insight',
      'Engage with industry leader\'s post about startup funding'
    ]
  },
  'smart-response-generator': {
    name: 'Smart Response Generator',
    icon: '💬',
    description: 'Generate thoughtful, professional responses to social media messages and comments',
    inputPlaceholder: 'Paste the message or comment you need to respond to...',
    contextPlaceholder: 'Your brand voice, key points to address, desired outcome...',
    studio: 'social',
    studioColor: 'from-purple-500 to-pink-500',
    examplePrompts: [
      'Reply to customer complaint about delayed shipping with empathy',
      'Respond to positive product review with gratitude and engagement',
      'Address technical question about software feature professionally',
      'Handle negative feedback about pricing with value explanation'
    ]
  },
  'hashtag-hero': {
    name: 'Hashtag Hero',
    icon: '#️⃣',
    description: 'Generate relevant, trending, and strategic hashtags that maximize reach and engagement',
    inputPlaceholder: 'Describe your post or topic...',
    contextPlaceholder: 'Platform, industry, target audience...'
  },
  
  // Content Studio
  'blog-brilliance': {
    name: 'Blog Brilliance',
    icon: '✍️',
    description: 'Generate engaging, SEO-optimized blog posts that educate and convert readers',
    inputPlaceholder: 'Enter your blog topic or outline...',
    contextPlaceholder: 'Target keywords, audience, word count...',
    studio: 'content',
    studioColor: 'from-green-500 to-emerald-500',
    examplePrompts: [
      'Write a comprehensive guide on getting started with AI tools for small businesses',
      'Create a blog post about the top 10 productivity hacks for remote workers',
      'Explain blockchain technology in simple terms for beginners',
      'Write about sustainable living tips that anyone can implement today'
    ],
    wordCountOptions: [400, 800, 1200]
  },
  'headline-hero': {
    name: 'Headline Hero',
    icon: '🎯',
    description: 'Craft irresistible headlines and titles that grab attention and drive clicks',
    inputPlaceholder: 'Enter your topic or article summary...',
    contextPlaceholder: 'Desired style (listicle, how-to, etc.)...',
    studio: 'content',
    studioColor: 'from-green-500 to-emerald-500',
    examplePrompts: [
      'Headlines for article about email marketing best practices',
      'Title ideas for video about healthy meal prep for busy professionals',
      'Headlines for guide on investing for beginners in their 20s',
      'Catchy titles for post about productivity apps that actually work'
    ]
  },
  'seo-sage': {
    name: 'SEO Sage',
    icon: '🔍',
    description: 'Optimize your content for search engines with strategic keywords and meta descriptions',
    inputPlaceholder: 'Enter your content or topic...',
    contextPlaceholder: 'Target keywords, competitors, goals...',
    studio: 'content',
    studioColor: 'from-green-500 to-emerald-500',
    examplePrompts: [
      'Optimize blog post about "how to start a podcast" for SEO',
      'Generate meta description for landing page selling project management software',
      'Find best keywords for article about sustainable fashion trends',
      'Create SEO strategy for content about digital marketing for restaurants'
    ]
  },
  'content-repurposer': {
    name: 'Content Repurposer',
    icon: '♻️',
    description: 'Transform existing content into new formats for maximum reach across platforms',
    inputPlaceholder: 'Paste your existing content...',
    contextPlaceholder: 'Target format (social post, email, video script, etc.)...',
    studio: 'content',
    studioColor: 'from-green-500 to-emerald-500',
    examplePrompts: [
      'Turn this blog post into 5 Twitter/X posts',
      'Convert this article into an engaging LinkedIn post',
      'Repurpose this YouTube video script into a blog article',
      'Transform this case study into an email sequence'
    ]
  },
  'landing-page-legend': {
    name: 'Landing Page Legend',
    icon: '🚀',
    description: 'Create high-converting landing page copy that turns visitors into customers',
    inputPlaceholder: 'Describe your product/service and offer...',
    contextPlaceholder: 'Target audience, pain points, unique benefits...',
    studio: 'content',
    studioColor: 'from-green-500 to-emerald-500',
    examplePrompts: [
      'Landing page for AI-powered email marketing tool aimed at small businesses',
      'Sales page for online course teaching social media marketing',
      'Product page for eco-friendly reusable water bottles',
      'Landing page for free webinar about productivity and time management'
    ]
  }
};

export default function Tool() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const toolId = searchParams.get('id') || '';
  const studio = searchParams.get('studio') || 'email';

  const [studios, setStudios] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        const res = await brain.list_tools();
        const data = await res.json();
        if (mounted) setStudios(data?.studios || []);
      } catch (e: any) {
        console.error('Failed to load tools', e);
        toast.error('Failed to load tools');
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, []);

  const allTools = useMemo(() => {
    const arr: Array<{ id: string; name: string; description?: string; studioId?: string; }> = [];
    studios.forEach((s: any) => {
      (s.tools || []).forEach((t: any) => arr.push({ ...t, studioId: s.id }));
    });
    return arr;
  }, [studios]);

  // Merge API tool data with local metadata for UI niceties
  const toolMeta = TOOLS[toolId];
  const toolFromApi = allTools.find(t => t.id === toolId);
  const currentStudio = studios.find((s) => s.id === studio);

  useEffect(() => {
    if (loading) return;
    if (!currentStudio && studios.length) {
      const fallbackStudio = studios[0];
      const fallbackTool = fallbackStudio?.tools?.[0]?.id;
      if (fallbackTool) setSearchParams({ studio: fallbackStudio.id, id: fallbackTool });
      return;
    }

    const defaultTool = currentStudio?.tools?.[0]?.id;
    const toolBelongsToStudio = currentStudio?.tools?.some((t: any) => t.id === toolId);
    if ((!toolId || !toolBelongsToStudio) && defaultTool) {
      setSearchParams({ studio, id: defaultTool });
    }
  }, [loading, studios, currentStudio, studio, toolId, setSearchParams]);

  const filteredTools = useMemo(() => {
    const term = searchTerm.trim().toLowerCase();
    return allTools.filter((tool) => {
      if (tool.studioId !== studio) return false;
      if (!term) return true;
      const meta = TOOLS[tool.id];
      const haystack = `${tool.name} ${tool.description || ''} ${meta?.description || ''}`.toLowerCase();
      return haystack.includes(term);
    });
  }, [allTools, studio, searchTerm]);

  const handleStudioChange = (nextStudioId: string) => {
    if (nextStudioId === studio) return;
    const nextStudio = studios.find((s) => s.id === nextStudioId);
    const defaultTool = nextStudio?.tools?.[0]?.id;
    if (defaultTool) {
      setSearchParams({ studio: nextStudioId, id: defaultTool });
    } else {
      setSearchParams({ studio: nextStudioId });
    }
    setSearchTerm('');
  };

  const handleToolSelect = (nextToolId: string, studioId?: string) => {
    const nextStudioId = studioId || studio;
    setSearchParams({ studio: nextStudioId, id: nextToolId });
  };

  const resolvedTool = toolMeta || (toolFromApi ? {
    name: toolFromApi.name,
    icon: '⚒️',
    description: toolFromApi.description || 'AI tool',
    inputPlaceholder: 'Describe what you want to generate...',
    contextPlaceholder: 'Any extra context (optional)...'
  } : null);

  // Selection UI when invalid or missing tool
  if (!resolvedTool) {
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
                onClick={() => navigate(`/${studio}`)}
                variant="outline"
                className="bg-white hover:bg-[#fcd502] text-black border-4 border-black font-heading font-bold uppercase whitespace-normal"
              >
                ← Back to Studio
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-6 py-8">
          <div className="bg-white border-4 border-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
            <h2 className="font-heading font-black text-2xl mb-4 text-black">Choose a Tool</h2>
            {loading ? (
              <p className="text-gray-700">Loading tools…</p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {studios.map((s: any) => (
                  <div key={s.id} className="col-span-full">
                    <h3 className="font-bold text-lg mb-2">{s.icon} {s.name}</h3>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {(s.tools || []).map((t: any) => (
                        <button
                          key={t.id}
                          onClick={() => navigate(`/tool?id=${t.id}&studio=${s.id}`)}
                          className="text-left bg-white border-2 border-black hover:bg-[#fcd502] p-4"
                        >
                          <div className="font-semibold">{TOOLS[t.id]?.icon || '⚒️'} {t.name}</div>
                          <div className="text-sm text-gray-700">{t.description}</div>
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    );
  }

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
            <Button
              onClick={() => navigate(`/${studio}`)}
              variant="outline"
              className="bg-white hover:bg-[#fcd502] text-black border-4 border-black font-heading font-bold uppercase whitespace-normal"
            >
              ← Back to Studio
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <div className="bg-white border-4 border-black shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] p-4 md:p-6">
          <div className="sticky top-4 z-10 bg-white/95 backdrop-blur border-2 border-black rounded-2xl px-4 py-3 mb-6">
            <div className="flex flex-wrap gap-2 mb-3">
              {studios.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleStudioChange(s.id)}
                  className={`px-4 py-2 rounded-full border-2 font-heading text-xs md:text-sm uppercase tracking-wide transition-all ${
                    s.id === studio
                      ? 'bg-black text-white border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]'
                      : 'bg-white text-black border-black hover:bg-[#fcd502]'
                  }`}
                >
                  <span className="mr-1">{s.icon}</span>
                  {s.name}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex-1 min-w-[220px]">
                <Input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search tools by name or description"
                  className="bg-white border-2 border-black rounded-lg text-base"
                />
              </div>
              <span className="text-sm font-semibold text-black">
                {filteredTools.length} tool{filteredTools.length === 1 ? '' : 's'}
              </span>
            </div>
          </div>

          <div className="grid lg:grid-cols-[320px,1fr] gap-6">
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-1">
              {loading ? (
                <p className="text-gray-700">Loading tools…</p>
              ) : filteredTools.length ? (
                filteredTools.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => handleToolSelect(tool.id, studio)}
                    className={`w-full text-left border-2 border-black rounded-2xl p-4 transition-all ${
                      tool.id === toolId
                        ? 'bg-[#fcd502] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]'
                        : 'bg-white hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-2xl">{TOOLS[tool.id]?.icon || '⚒️'}</span>
                      <span className="text-[10px] uppercase font-bold text-black tracking-widest">{studio} tool</span>
                    </div>
                    <p className="font-heading font-bold text-lg text-black">{tool.name}</p>
                    <p className="text-sm text-gray-700">{tool.description}</p>
                  </button>
                ))
              ) : (
                <div className="border-2 border-dashed border-black rounded-2xl p-4 text-center text-sm font-semibold text-gray-700">
                  No tools match “{searchTerm}”. Try another keyword.
                </div>
              )}
            </div>

            <ToolInterface
              toolId={toolId}
              toolName={resolvedTool.name}
              toolIcon={resolvedTool.icon}
              toolDescription={resolvedTool.description}
              inputPlaceholder={resolvedTool.inputPlaceholder}
              contextPlaceholder={resolvedTool.contextPlaceholder}
              examplePrompts={resolvedTool.examplePrompts || []}
              wordCountOptions={resolvedTool.wordCountOptions}
            />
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
