import mountains from '@/assets/mountains.asset.json';
import product from '@/assets/product.asset.json';
import city from '@/assets/city.asset.json';

// Replace the logo URL with your own uploaded logo. Empty keeps the temporary wordmark.
export const site = {
  name: 'XORQON MEDIA',
  email: 'xorqon.media@gmail.com',
  instagram: 'xorqon.media',
  instagramUrl: 'https://www.instagram.com/xorqon.media/',
  logoUrl: '',
};
export const projectTypes = ['Instagram Reel', 'YouTube Short', 'Product Video', 'Social Media Content', 'Free Sample Reel', 'Other'] as const;
export type ProjectCategory = 'Reels' | 'Shorts' | 'Product Videos';
export type Project = { id: string; title: string; category: ProjectCategory; image: string; videoUrl: string; detail: string };
const imageUrl = (asset: { url: string; original_filename: string }) => import.meta.env.MODE === 'github' ? `${import.meta.env.BASE_URL}images/${asset.original_filename}` : asset.url;
export const visuals = { mountains: imageUrl(mountains), product: imageUrl(product), city: imageUrl(city) };
// Add your own MP4 URLs to videoUrl. These are honest thumbnail studies, not client projects.
export const projects: Project[] = [
  { id: 'beyond', title: 'Beyond the ordinary', category: 'Reels', image: visuals.mountains, videoUrl: '', detail: 'A cinematic travel thumbnail study. Sample imagery, not client work.' },
  { id: 'motion', title: 'Made to move', category: 'Product Videos', image: visuals.product, videoUrl: '', detail: 'A dramatic product thumbnail study. Sample imagery, not client work.' },
  { id: 'afterhours', title: 'After hours', category: 'Shorts', image: visuals.city, videoUrl: '', detail: 'An atmospheric urban thumbnail study. Sample imagery, not client work.' },
];
export function filterProjects(category: string) { return category === 'All Work' ? projects : projects.filter(project => project.category === category); }
export function buildEnquiryUrl(fields: { name: string; instagram: string; email: string; project: string; description: string }) {
  const body = `Name: ${fields.name}\nInstagram: ${fields.instagram || 'Not provided'}\nEmail: ${fields.email}\nProject type: ${fields.project}\n\n${fields.description}`;
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry — ${fields.project}`)}&body=${encodeURIComponent(body)}`;
}
