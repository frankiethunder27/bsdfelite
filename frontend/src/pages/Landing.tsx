import { Button } from '@/extensions/shadcn/components/button';
import { LandingProductVideoFeature } from '@/components/landing/LandingProductVideoFeature';
import { LandingProductFeatureKeyPoints } from '@/components/landing/LandingProductFeatureKeyPoints';
import { LandingBandSection } from '@/components/landing/LandingBand';
import { LandingSocialProof } from '@/components/landing/social-proof/LandingSocialProof';

export default function Landing() {
  const avatarItems = [
    {
      imageSrc: 'https://picsum.photos/id/64/100/100',
      name: 'John Doe',
    },
    {
      imageSrc: 'https://picsum.photos/id/65/100/100',
      name: 'Jane Doe',
    },
    {
      imageSrc: 'https://picsum.photos/id/669/100/100',
      name: 'Alice Doe',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Hero / Video Feature Section */}
      <LandingProductVideoFeature
        title="Smart when you need it"
        descriptionComponent={
          <>
            <p>
              No tech skills? No problem! Our app lets you create tailor-made
              solutions effortlessly.
            </p>

            <LandingProductFeatureKeyPoints
              variant="secondary"
              keyPoints={[
                {
                  title: 'Rock-Solid Security',
                  description:
                    'Rest assured, your data is safe with our top-notch security measures.',
                },
                {
                  title: 'Automatic Updates',
                  description:
                    'Never miss out on the latest features - our app updates itself automatically!',
                },
                {
                  title: 'Scalability on Demand',
                  description:
                    'Grow your app along with your business needs, effortlessly expanding to meet demand.',
                },
              ]}
            />
            <Button className="mt-8" variant="secondary" asChild>
              <a href="#">Try now for free</a>
            </Button>
            <p className="text-sm mt-2 text-slate-400">Get started with our free tier.</p>
          </>
        }
        videoSrc="https://cache.shipixen.com/features/4-deploy-to-vercel-with-1-click.mp4"
        videoPosition="right"
        withBackground
        withBackgroundGlow
        variant="secondary"
        backgroundGlowVariant="secondary"
      />

      {/* Social Proof Band */}
      <LandingBandSection
        title="4.9/5 stars"
        description="Our customers love our product."
        supportingComponent={
          <LandingSocialProof
            showRating
            numberOfUsers={99}
            avatarItems={avatarItems}
          />
        }
      />
    </div>
  );
}

