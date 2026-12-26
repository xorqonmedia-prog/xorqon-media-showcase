import { describe, expect, it } from 'vitest';
import { buildEnquiryUrl, filterProjects, projects } from '@/config/site';
describe('Studio contact and sample rules', () => {
 it('prepares an email to the owner with all enquiry fields', () => {
  const url = buildEnquiryUrl({ name:'Alex & Co', instagram:'@alex', email:'alex@example.com', project:'Free Sample Reel', description:'A story about travel & creativity.' });
  expect(url.startsWith('mailto:xorqon.media@gmail.com?')).toBe(true);
  const params = new URLSearchParams(url.split('?')[1]);
  expect(params.get('subject')).toBe('Project enquiry — Free Sample Reel');
  expect(params.get('body')).toBe('Name: Alex & Co\nInstagram: @alex\nEmail: alex@example.com\nProject type: Free Sample Reel\n\nA story about travel & creativity.');
 });
 it('filters portfolio to only the chosen category', () => {
  expect(filterProjects('Reels').map(p=>p.id)).toEqual(['beyond']);
  expect(filterProjects('Shorts').map(p=>p.id)).toEqual(['afterhours']);
  expect(filterProjects('Product Videos').map(p=>p.id)).toEqual(['motion']);
  expect(filterProjects('All Work')).toEqual(projects);
 });
 it('does not present sample thumbnails as finished videos', () => {
  expect(projects.every(p=>p.videoUrl === '' && p.detail.includes('not client work'))).toBe(true);
 });
});
