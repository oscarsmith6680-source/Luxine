import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: 'Landscape Design - Luxine Architecture & Interior Design',
  description: 'We transform outdoor spaces into serene sanctuaries that complement your architecture. From garden layouts to complete outdoor living environments, we create landscapes that are both beautiful and purposeful.',
};

const service = {
  slug: 'landscape-design',
  name: 'Landscape Design',
  title: 'Landscape Design',
  intro: 'We transform outdoor spaces into serene sanctuaries that complement your architecture and lifestyle. From thoughtfully planned garden layouts to complete outdoor living environments, our Landscape Design service creates spaces that are both beautiful and purposeful, naturally blending with your surroundings.',
  whyChooseHeading: 'Why Choose Us for Landscape Design',
};

export default function LandscapeDesignPage() {
  return <ServiceDetailPage service={service} />;
}
