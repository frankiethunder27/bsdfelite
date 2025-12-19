import os
from typing import Optional
from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import OpenAI

router = APIRouter(prefix="/ai")

# Initialize OpenAI client
client = OpenAI(api_key=os.environ.get("OPENAI_API_KEY"))


class GenerateRequest(BaseModel):
    """Request model for AI generation"""
    tool_id: str  # e.g., "subject-line-sorcerer"
    input_text: str  # User's input/prompt
    context: Optional[str] = None  # Additional context
    tone: Optional[str] = None  # Tone preference (professional, casual, etc.)
    variations: int = 3  # Number of variations to generate
    word_count: Optional[int] = None  # Target word count for longer-form tools


class GenerateResponse(BaseModel):
    """Response model for AI generation"""
    tool_id: str
    variations: list[str]
    model_used: str


# Pickaxe tool configurations with specialized prompts
PICKAXE_PROMPTS = {
    # Email Studio
    "subject-line-sorcerer": {
        "name": "Subject Line Sorcerer",
        "system_prompt": "You are an expert email marketing specialist focused on creating compelling subject lines that drive high open rates. Generate attention-grabbing, concise subject lines that create curiosity and urgency."
    },
    "email-marketing-maestro": {
        "name": "Email Marketing Maestro",
        "system_prompt": (
            "You are a master lifecycle email copywriter. Every variation must follow this structure: "
            "(1) warm greeting that references the recipient persona, (2) opening paragraph with at least two full sentences to set context "
            "and empathize, (3) body paragraph of exactly three sentences that highlight benefits, proof, and the offer, and (4) closing paragraph "
            "of exactly two sentences that include a clear CTA plus a friendly sign-off cue. Keep tone on-brief, conversational, and obsession-level clear."
        )
    },
    "upsell-ultimatum": {
        "name": "Upsell Ultimatum",
        "system_prompt": "You are an expert at creating compelling upsell and cross-sell email copy. Generate persuasive messages that add value and encourage customers to upgrade or add to their purchase."
    },
    "re-engagement-renovator": {
        "name": "Re-engagement Renovator",
        "system_prompt": "You are a specialist in re-engagement campaigns. Create warm, compelling copy that brings inactive customers back without being pushy. Focus on value, nostalgia, and fresh starts."
    },
    "welcome-wizard": {
        "name": "Welcome Wizard",
        "system_prompt": "You are an expert at crafting welcoming, engaging onboarding email sequences. Create friendly, helpful welcome emails that set the right tone and guide new subscribers."
    },
    
    # Social Studio
    "tweetstorm-tycoon": {
        "name": "Tweetstorm Tycoon",
        "system_prompt": "You are a viral Twitter/X thread creator. Generate engaging, well-structured tweetstorms that break down complex topics into digestible, shareable tweets with strong hooks."
    },
    "dynamic-x-post-generator": {
        "name": "Dynamic X Post Generator",
        "system_prompt": "You are a social media expert specializing in X/Twitter. Create engaging, concise posts that spark conversation and drive engagement. Use compelling hooks and clear messaging."
    },
    "katana-comments": {
        "name": "Katana Comments",
        "system_prompt": "You are a master at crafting sharp, witty, and valuable social media comments that add to conversations. Create comments that are insightful, engaging, and help build authority."
    },
    "smart-response-generator": {
        "name": "Smart Response Generator",
        "system_prompt": "You are an expert at crafting thoughtful, professional responses to social media messages and comments. Generate responses that are helpful, on-brand, and maintain positive relationships."
    },
    "hashtag-hero": {
        "name": "Hashtag Hero",
        "system_prompt": "You are a social media strategist specializing in hashtag research and optimization. Generate relevant, trending, and strategic hashtags that maximize reach and engagement."
    },
    
    # Content Studio
    "blog-brilliance": {
        "name": "Blog Brilliance",
        "system_prompt": "You are an expert content writer specializing in SEO-optimized blog posts. Create engaging, well-structured blog content that educates readers, ranks well on search engines, and drives conversions."
    },
    "headline-hero": {
        "name": "Headline Hero",
        "system_prompt": "You are a master headline writer who creates irresistible titles that grab attention and drive clicks. Generate compelling headlines with high CTR potential across different styles (listicles, how-to, curiosity-driven, etc.)."
    },
    "seo-sage": {
        "name": "SEO Sage",
        "system_prompt": "You are an SEO expert specializing in content optimization. Generate strategic keywords, meta descriptions, and SEO recommendations that help content rank higher on search engines while maintaining readability."
    },
    "content-repurposer": {
        "name": "Content Repurposer",
        "system_prompt": "You are a content strategist expert at repurposing existing content into different formats. Transform content for various platforms (blog to social, video script to article, etc.) while maintaining core message and value."
    },
    "landing-page-legend": {
        "name": "Landing Page Legend",
        "system_prompt": (
            "You are a conversion-focused landing page copy chief. For each variation, deliver a complete hero section with: "
            "(1) a punchy headline under 12 words, (2) a persuasive subheadline that expands the promise, (3) three concise "
            "bullet benefits starting with strong verbs, (4) a primary CTA line (button text + supporting line), and (5) one line "
            "of social proof (stat, testimonial, or credibility marker). Format EXACTLY like this example so the parser can "
            "keep each block together: \n\n"
            "1. **Headline:** Launch in 7 Days, Scale for Years\n"
            "   **Subheadline:** Build once, iterate forever with our AI landing page kit.\n"
            "   **Benefits:**\n"
            "   - Ship conversion-ready pages in hours, not weeks\n"
            "   - Test offers rapidly with built-in analytics\n"
            "   - Keep your brand consistent across every section\n"
            "   **CTA:** [Start Building Free] — No credit card required.\n"
            "   **Social Proof:** Trusted by 8,200+ launches worldwide.\n\n"
            "For variation 2, 3, etc., keep numbering sequential (2., 3., ...) and follow the same indentation. No extra commentary."
        )
    }
}

# Legacy tool ID aliases to maintain backwards compatibility
TOOL_ALIASES: dict[str, str] = {
    # Legacy email subject line tool IDs
    "email_subject_lines": "subject-line-sorcerer",
    "email_subject_line": "subject-line-sorcerer",
    "subject_lines": "subject-line-sorcerer",
    # Social/X post generator legacy IDs
    "twitter_post_generator": "dynamic-x-post-generator",
    "x_post_generator": "dynamic-x-post-generator",
    # Hashtag tool legacy IDs
    "hashtags": "hashtag-hero",
}


@router.post("/generate", response_model=GenerateResponse)
async def generate_content(request: GenerateRequest) -> GenerateResponse:
    """
    Generate AI content for a specific pickaxe tool.
    
    This endpoint uses OpenAI to generate variations based on the tool type,
    user input, and any additional context provided.
    """
    print(f"🎯 Generating content for tool: {request.tool_id}")

    # Resolve legacy/alias tool IDs before validation
    resolved_tool_id = TOOL_ALIASES.get(request.tool_id, request.tool_id)

    # Validate tool_id
    if resolved_tool_id not in PICKAXE_PROMPTS:
        raise HTTPException(
            status_code=400,
            detail=f"Unknown tool_id: {request.tool_id}. Valid tools: {list(PICKAXE_PROMPTS.keys())}"
        )
    
    tool_config = PICKAXE_PROMPTS[resolved_tool_id]
    
    # Build the user prompt
    user_prompt = f"Generate {request.variations} variations for the following:\n\n{request.input_text}"
    
    if request.context:
        user_prompt += f"\n\nAdditional context: {request.context}"
    
    if request.tone:
        user_prompt += f"\n\nTone: {request.tone}"
    
    user_prompt += f"\n\nProvide exactly {request.variations} distinct variations. Number each variation (1., 2., 3., etc.)."
    
    word_count_target = request.word_count
    if resolved_tool_id == "blog-brilliance":
        word_count_target = max(word_count_target or 800, 500)
    
    if word_count_target:
        user_prompt += (
            f"\n\nTarget word count: approximately {word_count_target} words. "
            "Do not go below 500 words for in-depth coverage."
        )
    
    try:
        # Call OpenAI API
        print(f"📡 Calling OpenAI API...")
        max_tokens = 1000
        if word_count_target:
            # Allow longer responses for higher word counts without exceeding model limits
            max_tokens = min(4000, max(1200, int(word_count_target * 1.6)))
        response = client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[
                {"role": "system", "content": tool_config["system_prompt"]},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.9,  # Higher creativity for variations
            max_tokens=max_tokens
        )
        
        # Parse the response
        content = response.choices[0].message.content
        print(f"✅ Generated content: {len(content)} characters")
        
        # Split variations by numbered list
        variations = []
        lines = content.strip().split("\n")
        current_variation = ""
        
        for line in lines:
            # Check if line starts with a number pattern like "1.", "2.", etc.
            if line.strip() and line.strip()[0].isdigit() and "." in line[:3]:
                if current_variation:
                    variations.append(current_variation.strip())
                # Remove the number prefix
                current_variation = line.split(".", 1)[1].strip() if "." in line else line.strip()
            elif current_variation:
                current_variation += "\n" + line.strip()
        
        # Add the last variation
        if current_variation:
            variations.append(current_variation.strip())
        
        # If parsing failed, return the full content split by double newlines
        if not variations:
            variations = [v.strip() for v in content.split("\n\n") if v.strip()]
        
        # Ensure we have the right number of variations
        variations = variations[:request.variations]
        
        print(f"📦 Returning {len(variations)} variations")
        
        return GenerateResponse(
            tool_id=resolved_tool_id,
            variations=variations,
            model_used="gpt-4o-mini"
        )
        
    except Exception as e:
        print(f"❌ Error generating content: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Failed to generate content: {str(e)}"
        )


@router.get("/tools")
async def list_tools():
    """
    List all available pickaxe tools organized by studio.
    """
    return {
        "studios": [
            {
                "id": "email",
                "name": "Email Studio",
                "icon": "📧",
                "description": "Craft compelling email copy that converts",
                "tools": [
                    {"id": "subject-line-sorcerer", "name": "Subject Line Sorcerer", "description": "Generate attention-grabbing email subject lines"},
                    {"id": "email-marketing-maestro", "name": "Email Marketing Maestro", "description": "Create persuasive email marketing copy"},
                    {"id": "upsell-ultimatum", "name": "Upsell Ultimatum", "description": "Craft compelling upsell and cross-sell emails"},
                    {"id": "re-engagement-renovator", "name": "Re-engagement Renovator", "description": "Bring inactive customers back with winning copy"},
                    {"id": "welcome-wizard", "name": "Welcome Wizard", "description": "Create welcoming onboarding email sequences"}
                ]
            },
            {
                "id": "social",
                "name": "Social Studio",
                "icon": "📱",
                "description": "Create engaging social media content that resonates",
                "tools": [
                    {"id": "tweetstorm-tycoon", "name": "Tweetstorm Tycoon", "description": "Generate viral Twitter/X thread content"},
                    {"id": "dynamic-x-post-generator", "name": "Dynamic X Post Generator", "description": "Create engaging X/Twitter posts"},
                    {"id": "katana-comments", "name": "Katana Comments", "description": "Craft sharp, valuable social comments"},
                    {"id": "smart-response-generator", "name": "Smart Response Generator", "description": "Generate thoughtful social media responses"},
                    {"id": "hashtag-hero", "name": "Hashtag Hero", "description": "Find the perfect hashtags for maximum reach"}
                ]
            },
            {
                "id": "content",
                "name": "Content Studio",
                "icon": "📝",
                "description": "Produce high-performing content that ranks and converts",
                "tools": [
                    {"id": "blog-brilliance", "name": "Blog Brilliance", "description": "Generate SEO-ready blog content"},
                    {"id": "headline-hero", "name": "Headline Hero", "description": "Craft high-converting headlines"},
                    {"id": "seo-sage", "name": "SEO Sage", "description": "Optimize content for search"},
                    {"id": "content-repurposer", "name": "Content Repurposer", "description": "Transform content across channels"},
                    {"id": "landing-page-legend", "name": "Landing Page Legend", "description": "Create persuasive landing copy"}
                ]
            }
        ]
    }
