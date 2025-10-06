import logo from './logo.jpg';
import login_bg from './login_bg.jpg';
import heroIllustrationOne from './hero-illustration-one.png';
import heroIllustrationTwo from './hero-illustration-two.png';
import { Coins, FunnelPlus, LayoutDashboard, List, Wallet } from 'lucide-react';

export const assets = { logo, login_bg, heroIllustrationOne, heroIllustrationTwo };

export const SIDE_BAR_DATA = [
    {
        id: "01",
        label: 'Dashboard',
        icon: LayoutDashboard,
        path: '/dashboard',
    },
    {
        id: "02",
        label: 'Category',
        icon: List,
        path: '/category',
    },
    {
        id: "03",
        label: 'Income',
        icon: Wallet,
        path: '/income',
    },
    {
        id: "04",
        label: 'Expense',
        icon: Coins,
        path: '/expense',
    },
    {
        id: "05",
        label: 'Filter',
        icon: FunnelPlus,
        path: '/filter',
    }
]