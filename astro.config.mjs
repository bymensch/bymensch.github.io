// @ts-check
import { defineConfig } from 'astro/config';

// The site had 12 services under 3 pillars until December 2026. Their old addresses
// now forward to the offer that contains them, so shared links keep working.
const moved = {
  '/build/frontier-ai-systems': '/build/',
  '/build/10-day-ai-prototype': '/product-sprint/',
  '/ai-prototype': '/product-sprint/',
  '/ai-product-sprint': '/product-sprint/',
  '/build/zero-to-one-product': '/build/',
  '/build/product-experience-design': '/build/',
  '/innovate': '/ai-value-scan/',
  '/innovate/ai-value-scan': '/ai-value-scan/',
  '/innovate/business-model-design': '/ai-value-scan/',
  '/innovate/future-scenarios': '/ai-value-scan/',
  '/innovate/venture-building': '/ventures/',
  '/collaborate': '/team-programs/',
  '/collaborate/ai-fluency-bootcamp': '/team-programs/',
  '/collaborate/hackathons': '/team-programs/',
  '/collaborate/incubators-accelerators': '/ventures/',
  '/collaborate/pitch-lab': '/ventures/',
  // The AI time-savings calculator is hidden for now. Its page is kept as
  // src/pages/_ai-time-calculator.astro (the _ stops Astro from building it).
  '/ai-time-calculator': '/',
};

export default defineConfig({
  site: 'https://bymensch.xyz',
  build: { format: 'directory' },
  redirects: moved,
  // Pages load in the background when a link is hovered or tapped, so the next page is ready on click.
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
