import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Sparkles, Copy, Check, Loader2 } from 'lucide-react';
import brain from 'brain';
import type { GenerateRequest, GenerateResponse } from 'types';
import { toast } from 'sonner';

const stripListMarker = (line: string) => line.replace(/^[-•*]\s*/, '').replace(/^\d+[\.)]\s*/, '').trim();

const renderHighlightedLine = (line: string, key: string) => {
  const boldMatch = line.match(/^\*\*(.+?)\*\*:\s*(.*)$/);
  if (boldMatch) {
    return (
      <p key={key} className="text-sm leading-relaxed">
        <span className="font-semibold text-foreground">{boldMatch[1]}:</span> {boldMatch[2]}
      </p>
    );
  }
  const labelMatch = line.match(/^([A-Za-z][A-Za-z\s]+):\s*(.*)$/);
  if (labelMatch) {
    return (
      <p key={key} className="text-sm leading-relaxed">
        <span className="font-semibold text-foreground">{labelMatch[1]}:</span> {labelMatch[2]}
      </p>
    );
  }
  return (
    <p key={key} className="text-sm leading-relaxed">
      {line}
    </p>
  );
};

const formatVariation = (variation: string) => {
  const blocks = variation
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, blockIndex) => {
    const lines = block.split('\n').map((line) => line.trim()).filter(Boolean);
    const everyBullet = lines.every((line) => /^[-•*]/.test(line));
    const everyNumbered = lines.every((line) => /^\d+[\.)]/.test(line));

    if (everyBullet || everyNumbered) {
      const ListTag = everyNumbered ? 'ol' : 'ul';
      return (
        <ListTag
          key={`list-${blockIndex}`}
          className="ml-5 space-y-1 text-sm text-foreground marker:font-semibold"
        >
          {lines.map((line, lineIndex) => (
            <li key={`list-item-${blockIndex}-${lineIndex}`} className="leading-relaxed">
              {stripListMarker(line)}
            </li>
          ))}
        </ListTag>
      );
    }

    if (lines.length === 1) {
      return (
        <div key={`block-${blockIndex}`} className="space-y-1">
          {renderHighlightedLine(lines[0], `line-${blockIndex}-0`)}
        </div>
      );
    }

    return (
      <div key={`block-${blockIndex}`} className="space-y-1">
        {lines.map((line, lineIndex) => renderHighlightedLine(line, `line-${blockIndex}-${lineIndex}`))}
      </div>
    );
  });
};

interface Props {
  toolId: string;
  toolName: string;
  toolIcon: string;
  toolDescription: string;
  inputPlaceholder?: string;
  contextPlaceholder?: string;
  showTone?: boolean;
  showContext?: boolean;
  examplePrompts?: string[];
  wordCountOptions?: number[];
}

export function ToolInterface({
  toolId,
  toolName,
  toolIcon,
  toolDescription,
  inputPlaceholder = "Enter your input here...",
  contextPlaceholder = "Add any additional context (optional)...",
  showTone = true,
  showContext = true,
  examplePrompts = [],
  wordCountOptions = []
}: Props) {
  const contextQuickInserts = [
    {
      label: 'Insert audience',
      value: 'Audience: Growth-stage SaaS founders building in fintech and AI.'
    },
    {
      label: 'Insert key benefits',
      value: 'Key benefits: Automates weekly reporting, reduces manual work by 60%, delivers instant insights.'
    },
    {
      label: 'Insert CTA',
      value: 'CTA: Start your 14-day trial today – no credit card needed.'
    }
  ];

  const [inputText, setInputText] = useState('');
  const [context, setContext] = useState('');
  const [tone, setTone] = useState('professional');
  const [variations, setVariations] = useState<string[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [variationCount, setVariationCount] = useState<number>(3);
  const [wordCount, setWordCount] = useState<number | undefined>(wordCountOptions[0]);

  useEffect(() => {
    if (wordCountOptions.length) {
      setWordCount((prev) => {
        if (prev && wordCountOptions.includes(prev)) return prev;
        return wordCountOptions[0];
      });
    } else {
      setWordCount(undefined);
    }
  }, [wordCountOptions]);

  const handleGenerate = async () => {
    if (!inputText.trim()) {
      toast.error('Please enter some input text');
      return;
    }

    setIsGenerating(true);
    setVariations([]);
    try {
      const request: GenerateRequest = {
        tool_id: toolId,
        input_text: inputText,
        context: context || undefined,
        tone: showTone ? tone : undefined,
        variations: Math.min(10, Math.max(1, variationCount)),
        word_count: wordCountOptions.length ? wordCount : undefined
      };

      const response = await brain.generate_content(request);
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error?.detail || 'Failed to generate content');
      }
      const data: GenerateResponse = await response.json();
      
      setVariations(data.variations);
      toast.success(`Generated ${data.variations.length} variation(s)`);
    } catch (error: any) {
      console.error('Error generating content:', error);
      toast.error(error?.message || 'Failed to generate content. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success('Copied to clipboard');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAll = () => {
    if (!variations.length) return;
    navigator.clipboard.writeText(variations.join('\n\n'));
    toast.success('All variations copied');
  };

  return (
    <div className="grid lg:grid-cols-2 gap-6 max-w-7xl mx-auto">
      {/* Input Section */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-3 mb-2">
              <div className="text-3xl">{toolIcon}</div>
              <CardTitle className="text-xl">{toolName}</CardTitle>
            </div>
            <p className="text-sm text-muted-foreground">{toolDescription}</p>
          </CardHeader>
          
          {/* Example Prompts */}
          {examplePrompts.length > 0 && (
            <div className="px-6 pb-4">
              <p className="text-sm font-medium text-muted-foreground mb-3">💡 Try these examples:</p>
              <div className="flex flex-wrap gap-2">
                {examplePrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setInputText(prompt)}
                    className="text-xs px-3 py-1.5 rounded-full bg-[#fcd502] text-black hover:bg-[#fce14d] transition-colors border border-black text-left"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          {wordCountOptions.length > 0 && (
            <CardContent className="pt-0">
              <div>
                <Label htmlFor="word-count" className="text-sm font-medium mb-2 block">
                  Target Word Count
                </Label>
                <Select value={wordCount ? String(wordCount) : undefined} onValueChange={(v) => setWordCount(Number(v))}>
                  <SelectTrigger id="word-count">
                    <SelectValue placeholder="Select word count" />
                  </SelectTrigger>
                  <SelectContent>
                    {wordCountOptions.map((count) => (
                      <SelectItem key={count} value={String(count)}>
                        {count.toLocaleString()} words
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          )}

          <CardContent className="space-y-4">
            {/* Main Input */}
            <div>
              <Label htmlFor="input" className="text-sm font-medium mb-2 block">
                Your Input
              </Label>
              <Textarea
                id="input"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder={inputPlaceholder}
                rows={6}
                className="resize-none"
              />
            </div>

            {/* Context (Optional) */}
            {showContext && (
              <div>
                <Label htmlFor="context" className="text-sm font-medium mb-2 block">
                  Additional Context (Optional)
                </Label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {contextQuickInserts.map((snippet) => (
                    <button
                      key={snippet.label}
                      type="button"
                      onClick={() =>
                        setContext((prev) =>
                          prev ? `${prev.trim()}\n${snippet.value}` : snippet.value
                        )
                      }
                      className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground hover:bg-muted/80 border border-border"
                    >
                      {snippet.label}
                    </button>
                  ))}
                </div>
                <Textarea
                  id="context"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder={contextPlaceholder}
                  rows={3}
                  className="resize-none"
                />
              </div>
            )}

            {/* Tone Selection */}
            {showTone && (
              <div>
                <Label htmlFor="tone" className="text-sm font-medium mb-2 block">
                  Tone
                </Label>
                <Select value={tone} onValueChange={setTone}>
                  <SelectTrigger id="tone">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professional">Professional</SelectItem>
                    <SelectItem value="casual">Casual</SelectItem>
                    <SelectItem value="friendly">Friendly</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                    <SelectItem value="witty">Witty</SelectItem>
                    <SelectItem value="inspiring">Inspiring</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            {/* Variations Count */}
            <div>
              <Label htmlFor="variations" className="text-sm font-medium mb-2 block">
                Number of Variations
              </Label>
              <Select value={String(variationCount)} onValueChange={(v) => setVariationCount(Number(v))}>
                <SelectTrigger id="variations">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                    <SelectItem key={n} value={String(n)}>{n}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Generate Button */}
            <Button
              onClick={handleGenerate}
              disabled={!inputText.trim() || isGenerating}
              className="w-full bg-gradient-to-r from-orange-600 to-pink-600 hover:from-orange-700 hover:to-pink-700 dark:from-orange-500 dark:to-pink-500 text-white"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 mr-2" />
                  Generate Variations
                </>
              )}
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Output Section */}
      <div className="space-y-6">
        <Card className="min-h-[500px]">
          <CardHeader className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardTitle className="text-lg">Generated Variations</CardTitle>
              <Button
                variant="outline"
                size="sm"
                onClick={handleCopyAll}
                disabled={!variations.length}
                className="border-dashed"
              >
                <Copy className="w-4 h-4 mr-2" />
                Copy all
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Outputs retain numbered lists, bullets, and structured hero sections so you can paste them straight into docs.
            </p>
          </CardHeader>
          <CardContent>
            {variations.length === 0 ? (
              <div className="flex items-center justify-center h-64 text-muted-foreground text-sm">
                {isGenerating ? (
                  <div className="flex flex-col items-center gap-3">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-600 dark:text-orange-500" />
                    <p>Creating amazing variations for you...</p>
                  </div>
                ) : (
                  <p>Generated variations will appear here</p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {variations.map((variation, index) => (
                  <Card key={index} className="group hover:shadow-md transition-shadow border border-border">
                    <CardContent className="pt-4">
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400 text-xs font-semibold">
                            Variation {index + 1}
                          </span>
                        </div>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleCopy(variation, index)}
                          className="flex-shrink-0"
                        >
                          {copiedIndex === index ? (
                            <Check className="w-4 h-4 text-green-600 dark:text-green-500" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                      <div className="prose prose-sm dark:prose-invert max-w-none space-y-3 text-foreground">
                        {formatVariation(variation)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
