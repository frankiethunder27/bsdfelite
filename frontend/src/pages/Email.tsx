import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function Email() {
  const navigate = useNavigate();
  const [selectedTool, setSelectedTool] = useState<string | null>(null);

  const tools = [
    {
      id: 'subject-line-sorcerer',
      name: 'Subject Line Sorcerer',
      icon: '✨',
      description: 'Generate attention-grabbing email subject lines that drive opens',
    },
    {
      id: 'email-marketing-maestro',
      name: 'Email Marketing Maestro',
      icon: '🎯',
      description: 'Write persuasive marketing emails that convert',
    },
    {
      id: 'upsell-ultimatum',
      name: 'Upsell Ultimatum',
      icon: '💎',
      description: 'Craft compelling upsell and cross-sell emails',
    },
    {
      id: 're-engagement-renovator',
      name: 'Re-engagement Renovator',
      icon: '🔄',
      description: 'Win back inactive customers with warm, value-driven copy',
    },
    {
      id: 'welcome-wizard',
      name: 'Welcome Wizard',
      icon: '👋',
      description: 'Create friendly onboarding sequences for new subscribers',
    },
  ];

  const handleToolClick = (toolId: string) => {
    setSelectedTool(toolId);
    navigate(`/tool?id=${toolId}&studio=email`);
  };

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
              onClick={() => navigate('/')}
              variant="outline"
              className="bg-white hover:bg-[#fcd502] text-black border-4 border-black font-heading font-bold uppercase whitespace-normal"
            >
              ← Studios
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-16">
        <h2 className="font-heading font-black text-4xl md:text-5xl mb-8 text-white">Email Studio</h2>
        <div className="mb-10 bg-white border-4 border-black rounded-2xl p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="font-heading font-bold text-2xl text-black">Need infrastructure too?</p>
            <p className="text-base text-gray-800 font-medium">
              See the curated autoresponder stack we actually recommend (no bloated lists, just high-conviction picks).
            </p>
          </div>
          <Button
            onClick={() => navigate('/email-tools')}
            className="bg-black hover:bg-[#CCFF00] text-white hover:text-black font-heading font-bold text-base py-5 border-4 border-black uppercase whitespace-normal"
          >
            Open Email Tool Directory →
          </Button>
        </div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {tools.map((tool) => (
            <Card
              key={tool.id}
              className="bg-white border-4 border-black hover:border-[#CCFF00] transition-all duration-300 cursor-pointer group shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-[12px_12px_0px_0px_rgba(204,255,0,1)] hover:-translate-y-1"
              onClick={() => handleToolClick(tool.id)}
            >
              <CardHeader>
                <div className="text-5xl mb-3">{tool.icon}</div>
                <CardTitle className="font-heading font-bold text-2xl text-black mb-2">
                  {tool.name}
                </CardTitle>
                <CardDescription className="text-base text-gray-700 font-medium">
                  {tool.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button
                  className="w-full bg-black hover:bg-[#CCFF00] text-white hover:text-black font-heading font-bold text-base py-5 border-4 border-black transition-all uppercase"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToolClick(tool.id);
                  }}
                >
                  Use Tool →
                </Button>
              </CardContent>
            </Card>
          ))}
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
