/** Selected posts hosted on Blogger. Keep the full essays at their original URLs. */
export const blogHome = 'https://life-jgn.blogspot.com/';

export const blogPosts = [
  { title: 'Sthāneśvara to Thanesar – Part 3/3', date: '2026-12-28', path: 'sthanesvara-to-thanesar-part-33', part: 3 },
  { title: 'Sthāneśvara: The Capital of Harṣa – Part 2/3', date: '2026-12-28', path: 'sthanesvara-capital-of-harsa-part-23', part: 2 },
  { title: 'Where Does Humanity Go From Here?', date: '2026-12-12', path: 'where-does-humanity-go-from-here' },
  { title: 'When Those Responsible for Protecting the Order Fail', date: '2026-12-12', path: 'when-those-responsible-for-protecting' },
  { title: 'The Rise of Material Prosperity and the Decline of Dharma', date: '2026-12-12', path: 'the-rise-of-material-prosperity-and' },
  { title: 'The Price of Prosperity', date: '2026-12-12', path: 'the-price-of-prosperity' },
  { title: 'When Honesty Becomes a Disadvantage', date: '2026-12-12', path: 'when-honesty-becomes-disadvantage' },
].map(({ path, ...post }) => ({
  ...post,
  href: `${blogHome}${post.date.slice(0, 7).replace('-', '/')}/${path}.html`,
}));

export function blogParts(slug: string) {
  if (slug !== 'history-of-bharat') return [];
  return blogPosts.filter(post => post.part).sort((a, b) => a.part! - b.part!);
}
