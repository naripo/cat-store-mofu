"use client";

import { PawPrintIcon } from '@phosphor-icons/react';

import { Hero } from '@/components/layout/Hero';
import { ProductCard } from '@/components/common/ProductCard';

const RECOMMENDED_PRODUCTS = [
  {
    id: 1,
    name: 'もふもふキャットベッド',
    description: '猫ちゃんが思わずうとうとしてしまう、ふわふわ素材のドーム型ベッド。',
    price: 4980,
    imageSrc: 'https://placecats.com/400/400',
  },
  {
    id: 2,
    name: 'ねこじゃらしセット',
    description: 'カシャカシャ音が鳴る羽根つきじゃらし3本セット。猫の狩猟本能を刺激します。',
    price: 1280,
    imageSrc: 'https://placecats.com/neo/400/400',
  },
  {
    id: 3,
    name: 'プレミアムまぐろペースト',
    description: '国産まぐろ100%使用。添加物不使用で、愛猫の健康を第一に考えたごちそうです。',
    price: 680,
    imageSrc: 'https://placecats.com/bella/400/400',
  },
  {
    id: 4,
    name: 'キャットタワー デラックス',
    description: '5段構造のゆったり設計。爪とぎ・ハンモック・隠れ家スペース付きの豪華仕様。',
    price: 24800,
    imageSrc: 'https://placecats.com/millie/400/400',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-surface-background">
      <Hero />

      <section className="py-space-40">
        <div className="max-w-[1440px] mx-auto px-space-40">
        <h2 className="text-h2 text-text-main flex items-center gap-space-12 mb-space-24">
          <PawPrintIcon size={32} weight="fill" className="text-text-main" />
          おすすめ商品
        </h2>
        <div className="grid grid-cols-4 gap-space-24">
          {RECOMMENDED_PRODUCTS.map((product) => (
            <ProductCard
              key={product.id}
              name={product.name}
              description={product.description}
              price={product.price}
              imageSrc={product.imageSrc}
            />
          ))}
        </div>
        </div>
      </section>
    </main>
  );
}
