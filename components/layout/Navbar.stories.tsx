import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar'; // 同じ階層なので ./Navbar で参照

const meta: Meta<typeof Navbar> = {
    title: 'Layout/Navbar', // サイドバーでの表示名
    component: Navbar,
    parameters: {
        layout: 'fullscreen',
    },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

export const Default: Story = {};