
import { Feature, Testimonial, SocialLink } from './types';

export const COLORS = {
  primary: '#FF8C00',
  primaryLight: '#ffb347',
  background: '#000000',
  cardBg: '#1a1a1a',
};

export const FEATURES: Feature[] = [
  {
    title: 'Book Formatter Pro Software',
    description: 'Automatic formatting for Kindle, paperback, and hardcover books.',
  },
  {
    title: 'Step-by-Step Training',
    description: 'Clear lessons from topic research to publishing.',
  },
  {
    title: 'Chrome Extension',
    description: 'Speed up writing and formatting while working online.',
  },
  {
    title: 'Complete System',
    description: 'One simple flow from idea to published book.',
  },
  {
    title: 'Lifetime Access',
    description: 'Pay once and keep using everything forever.',
  },
  {
    title: 'Updates Included',
    description: 'New features added at no extra cost to your membership.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/Screenshot%202025-12-31%20175817.png' },
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/Screenshot%202025-12-31%20175913.png' },
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/WhatsApp%20Image%202025-12-27%20at%2017.36.14.jpeg' },
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/WhatsApp%20Image%202025-12-27%20at%2017.36.31.jpeg' },
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/WhatsApp%20Image%202025-12-27%20at%2017.37.10.jpeg' },
  { image: 'https://thokerunga123-wq.github.io/image-store-/images/banners/Screenshot%202025-12-31%20175929.png' },
];

export const COMPARISONS = [
  { old: "Spending 10+ hours in MS Word", new: "Done in 5 minutes with Pro" },
  { old: "Rejected by Amazon KDP 3 times", new: "Guaranteed upload success" },
  { old: "Paying $500 to a designer per book", new: "Unlimited books for a one-time fee" },
  { old: "Broken links and messy TOCs", new: "Automatic clickable Table of Contents" }
];

export const FAQS = [
  { q: "Do I need technical skills?", a: "No. If you can click a button, you can use Book Formatter Pro. We designed it for authors, not tech experts." },
  { q: "Which platforms does it support?", a: "Amazon KDP (Kindle & Print), IngramSpark, Lulu, Apple Books, and Barnes & Noble." },
  { q: "Is it a recurring subscription?", a: "No. This is a one-time payment for lifetime access including all future updates." },
  { q: "Does it work on Mac and PC?", a: "Yes, it is a cloud-compatible solution that works perfectly on any operating system." }
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'Instagram', url: 'https://instagram.com/graphicsug', icon: 'fab fa-instagram' },
  { name: 'X / Twitter', url: 'https://twitter.com/graphicsug', icon: 'fab fa-x-twitter' },
  { name: 'Facebook', url: 'https://facebook.com/graphicsug', icon: 'fab fa-facebook' },
  { name: 'YouTube', url: 'https://youtube.com/@graphicsug', icon: 'fab fa-youtube' },
  { name: 'WhatsApp', url: 'https://wa.me/2348025586009', icon: 'fab fa-whatsapp' },
];

export const PAYMENT_DETAILS = {
  bank: '9 Payment Service Bank',
  accountNumber: '6093553715',
  accountName: 'Chisom',
  oldPrice: '₦105,000',
  newPrice: '₦40,000',
  whatsappUrl: 'https://wa.me/2348025586009',
};
