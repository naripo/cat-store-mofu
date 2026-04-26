import { ArrowFatLineRightIcon, ShoppingCartIcon } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react';

import { Button } from './Button';

const meta: Meta<typeof Button> = {
  title: 'Common/Button',
  component: Button,
  args: {
    children: 'ショップを見る',
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const PrimaryMd: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    icon: ArrowFatLineRightIcon,
  },
};

export const PrimarySm: Story = {
  args: {
    variant: 'primary',
    size: 'sm',
    icon: ArrowFatLineRightIcon,
  },
};

export const SecondaryMd: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
    icon: ShoppingCartIcon,
  },
};

export const SecondarySm: Story = {
  args: {
    variant: 'secondary',
    size: 'sm',
  },
};

export const NoIcon: Story = {
  args: {
    variant: 'primary',
    size: 'md',
  },
};
