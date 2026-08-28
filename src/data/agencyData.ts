import { Partner, Metric, Project, Service } from '../types';

export const HERO_PARTNERS: Partner[] = [
  { id: '1', name: 'Podcasts' },
  { id: '2', name: 'Music Artists' },
  { id: '3', name: 'Streamers' },
  { id: '4', name: 'Mentors' },
  { id: '5', name: 'Trainers' },
];

export const AGENCY_METRICS: Metric[] = [
  { label: '1.0B+', value: '1.0B+', sublabel: 'Views generated' },
  { label: '98%', value: '98%', sublabel: 'Successful Rating' },
  { label: '100k+', value: '100k+', sublabel: 'Clips distributed' },
];

export const EXPERIENCE_BUBBLES: Partner[] = [
  { id: 'p1', name: 'BBNO$', category: 'Music', icon: 'bbno$' },
  { id: 'p2', name: 'Trey Pendley', category: 'Music', icon: 'trey-pendley' },
  { id: 'p3', name: 'Candy Shorts', category: 'AI Micro Dramas', icon: 'candy-shorts' },
  { id: 'p4', name: 'matthew', category: 'Co.', icon: 'matthew' },
  { id: 'p5', name: 'World of Tanks', category: 'Gaming', icon: 'world-of-tanks' },
  { id: 'p6', name: 'Cronos', category: 'FinTech', icon: 'cronos' },
  { id: 'p7', name: 'Down To Health', category: 'Health & Wellness', icon: 'down-to-health' },
];

export const AGENCY_SERVICES: Service[] = [
  {
    id: 'content-clipping',
    title: 'CONTENT CLIPPING',
    tagline: 'The Cutting Room',
    description: 'We turn your long-form videos, podcasts, and livestreams into short, scroll-stopping clips built for TikTok, Reels, and Shorts.',
    capabilities: ['Short-Form Editing', 'Hook & Caption Writing', 'Multi-Platform Formatting', 'Fast Turnaround'],
    icon: 'Zap',
  },
  {
    id: 'distribution',
    title: 'DISTRIBUTION',
    tagline: 'Organic Reach at Scale',
    description: 'Your clips go out through our network of thousands of vetted clippers who post, tag, and amplify your brand across their own audiences — real reach, not paid impressions.',
    capabilities: ['Vetted Clipper Network', 'Multi-Account Seeding', 'Niche-Matched Placement', 'Organic Spread Tracking'],
    icon: 'Share2',
  },
  {
    id: 'niche-targeting',
    title: 'NICHE TARGETING',
    tagline: 'Right Content, Right Audience',
    description: 'We match your content to the verticals where it performs — sports, racing, AI & tech, music, personal brand, fitness, finance, and lifestyle.',
    capabilities: ['Vertical-Specific Editors', 'Trend-Aware Formatting', 'Audience-Fit Clippers', 'Cross-Niche Campaigns'],
    icon: 'Target',
  },
  {
    id: 'growth-tracking',
    title: 'GROWTH TRACKING',
    tagline: "See What's Working",
    description: "Full visibility into views, engagement, and reach across every clip and every clipper, so you know exactly what's driving results.",
    capabilities: ['Performance Dashboards', 'Top-Clip Insights', 'Clipper Leaderboards', 'Monthly Reporting'],
    icon: 'TrendingUp',
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: '1',
    title: 'bbno$',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&q=80&w=1200',
    year: '2026',
    description: "Clipping bbno$'s drops, tour footage, and viral online moments into short-form content built to ride the same internet-culture wave that made \"Lalala\" and \"Edamame\" blow up in the first place.",
    deliverables: ['Music Clipping', 'Viral Moment Editing', 'Clipper Network Distribution', 'Multi-Platform Seeding'],
    client: 'bbno$ (Recording Artist)',
    impact: '+100M views generated',
  },
  {
    id: '2',
    title: 'Trey Pendley',
    category: 'Music',
    image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
    year: '2026',
    description: "Turning Trey Pendley's raw, story-driven performances into clips built to travel the way \"Daddy's Son\" did — carrying his songwriting to new listeners one short-form moment at a time.",
    deliverables: ['Performance Clipping', 'Story-Driven Editing', 'Organic Distribution', 'Fan Community Seeding'],
    client: 'Trey Pendley (Recording Artist)',
    impact: '+10M Views Generated',
  },
  {
    id: '3',
    title: 'World of Tanks',
    category: 'Gaming',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200',
    year: '2026',
    description: 'Cutting World of Tanks gameplay highlights and community moments into short-form clips and pushing them through a gaming-focused clipper network for organic reach across platforms.',
    deliverables: ['Gameplay Highlight Clipping', 'Gaming Niche Distribution', 'Multi-Platform Formatting', 'Community Content'],
    client: 'World of Tanks (Wargaming)',
    impact: '+25M Views Generated',
  },
  {
    id: '4',
    title: 'Down To Health Podcast',
    category: 'Health & Wellness',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=1200',
    year: '2026',
    description: "Pulling the sharpest, most-shareable moments out of every episode and distributing them through a wellness-niche clipper network — so the show's mic-drop moments reach people who'll never open a podcast app.",
    deliverables: ['Podcast Clipping', 'Hook-Driven Editing', 'Wellness Niche Distribution', 'Cross-Platform Seeding'],
    client: 'Down To Health Podcast',
    impact: '+15M Views Generated',
  },
];
