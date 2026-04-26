import type { Meta, StoryObj } from '@storybook/react';

import { ProductCard } from './ProductCard';

const meta: Meta<typeof ProductCard> = {
  title: 'Common/ProductCard',
  component: ProductCard,
  args: {
    name: 'もふもふキャットベッド',
    description: '猫ちゃんが思わずうとうとしてしまう、ふわふわ素材のドーム型ベッド。',
    price: 4980,
    imageSrc: 'https://placecats.com/400/400',
    isFavorited: false,
  },
};

export default meta;
type Story = StoryObj<typeof ProductCard>;

export const Default: Story = {};

export const Favorited: Story = {
  args: {
    isFavorited: true,
  },
};

export const CatToy: Story = {
  args: {
    name: 'ねこじゃらしセット',
    description: 'カシャカシャ音が鳴る羽根つきじゃらし3本セット。猫の狩猟本能を刺激します。',
    price: 1280,
    imageSrc: 'https://placecats.com/neo/400/400',
  },
};

export const CatFood: Story = {
  args: {
    name: 'プレミアムまぐろペースト',
    description: '国産まぐろ100%使用。添加物不使用で、愛猫の健康を第一に考えたごちそうです。',
    price: 680,
    imageSrc: 'https://placecats.com/bella/400/400',
  },
};

export const HighPrice: Story = {
  args: {
    name: 'キャットタワー デラックス',
    description: '5段構造のゆったり設計。爪とぎ・ハンモック・隠れ家スペース付きの豪華仕様。',
    price: 24800,
    imageSrc: 'https://placecats.com/millie/400/400',
  },
};

export const CardGrid: Story = {
  parameters: {
    layout: 'fullscreen',
  },
  render: () => (
    <div className="w-[1440px] px-[80px] py-space-24 bg-surface-background">
      <div className="grid grid-cols-4 gap-space-24">
        <ProductCard
          name="もふもふキャットベッド"
          description="猫ちゃんが思わずうとうとしてしまう、ふわふわ素材のドーム型ベッド。"
          price={4980}
          imageSrc="https://placecats.com/400/400"
        />
        <ProductCard
          name="ねこじゃらしセット"
          description="カシャカシャ音が鳴る羽根つきじゃらし3本セット。猫の狩猟本能を刺激します。"
          price={1280}
          imageSrc="https://placecats.com/neo/400/400"
          isFavorited
        />
        <ProductCard
          name="プレミアムまぐろペースト"
          description="国産まぐろ100%使用。添加物不使用で、愛猫の健康を第一に考えたごちそうです。"
          price={680}
          imageSrc="https://placecats.com/bella/400/400"
        />
        <ProductCard
          name="キャットタワー デラックス"
          description="5段構造のゆったり設計。爪とぎ・ハンモック・隠れ家スペース付きの豪華仕様。"
          price={24800}
          imageSrc="https://placecats.com/millie/400/400"
        />
      </div>
    </div>
  ),
};
