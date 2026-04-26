import type { Meta, StoryObj } from '@storybook/react';
import { Hero } from './Hero';

const meta: Meta<typeof Hero> = {
  title: 'Layout/Hero',
  component: Hero,
};

export default meta;
type Story = StoryObj<typeof Hero>;

export const Default: Story = {};

export const CustomCopy: Story = {
  args: {
    headline: '猫と、もっとしあわせに。',
    description: '毎日の暮らしに、もふもふをプラスしませんか。',
    ctaLabel: '今すぐチェック',
  },
};

export const NoImage: Story = {
  args: {
    imageSrc: '',
    imageAlt: '',
  },
};
