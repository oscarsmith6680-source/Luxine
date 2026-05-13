import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: 'Commercial Architecture - Luxine Architecture & Interior Design',
  description: 'We create bold, functional commercial spaces that reflect your brand and inspire those who use them. From office buildings to retail environments, we deliver architecture that performs.',
};

const service = {
  slug: 'commercial-architecture',
  name: 'Commercial Architecture',
  title: 'Commercial Architecture',
  intro: 'We create bold, functional commercial spaces that reflect your brand identity and inspire productivity. From corporate offices to retail environments, our Commercial Architecture expertise ensures every project is built to perform, impress, and endure.',
  whyChooseHeading: 'Why Choose Us for Commercial',
};

export default function CommercialArchitecturePage() {
  return <ServiceDetailPage service={service} />;
}
