import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: 'Interior Design & Styling - Luxine Architecture & Interior Design',
  description: 'We transform interiors with curated elegance, balancing color, light, furniture, and materials to craft spaces that are as beautiful as they are livable.',
};

const service = {
  slug: 'interior-design-styling',
  name: 'Interior Design & Styling',
  title: 'Interior Design & Styling',
  intro: 'We transform interiors with curated elegance, balancing color, light, furniture, and materials to craft spaces that are as beautiful as they are livable. Our Interior Design & Styling service is a holistic approach to creating environments that feel cohesive, personal, and timeless.',
  whyChooseHeading: 'Why Choose Us for Interior Design',
};

export default function InteriorDesignStylingPage() {
  return <ServiceDetailPage service={service} />;
}
