import { createFileRoute } from '@tanstack/react-router';
import { StudioWebsite } from '@/components/studio-website';
export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'XORQON MEDIA — Turning Clips Into Stories.' },
    { name: 'description', content: 'Creative video editing for Reels, Shorts, product videos and growing brands. Discover XORQON MEDIA and collaborate on a free sample Reel.' },
    { property: 'og:title', content: 'XORQON MEDIA — Turning Clips Into Stories.' },
    { property: 'og:description', content: 'Your vision. Our editing. One story. A growing creative video-editing studio.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: StudioWebsite,
});
