import { ArrowFatLineRightIcon } from '@phosphor-icons/react';

import { Button } from '@/components/common/Button';

type HeroProps = {
  headline?: string;
  description?: string;
  ctaLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
  onCtaClick?: () => void;
};

export const Hero = ({
  headline = 'もふもふと、もっと近くに。',
  description = 'cat-store-mofu は、猫と暮らす毎日をもっと豊かにするアイテムを届けるストアです。',
  ctaLabel = 'ショップを見る',
  imageSrc = '/images/hero-image.png',
  imageAlt = 'ねこたちの遊び場',
  onCtaClick,
}: HeroProps) => {
  return (
    <section className="w-full">
      {imageSrc && (
        <img
          src={imageSrc}
          alt={imageAlt}
          className="w-full h-auto object-cover"
        />
      )}

      {/* text-main 帯 + 見出し */}
      <div className="w-full py-space-24 px-space-24 text-center" style={{ backgroundColor: 'rgba(74, 52, 39, 0.9)' }}>
        <h1 className="font-sans text-h1 text-white">{headline}</h1>
      </div>

      {/* 説明文（左）＋ CTAボタン（右） */}
      <div className="w-full bg-background px-space-24 py-space-32 flex items-center justify-between gap-space-16">
        <p className="font-sans text-body-lg font-medium text-text-main">{description}</p>
        <Button icon={ArrowFatLineRightIcon} onClick={onCtaClick}>
          {ctaLabel}
        </Button>
      </div>
    </section>
  );
};

export default Hero;
