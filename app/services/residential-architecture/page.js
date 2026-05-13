import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: 'Residential Architecture - Luxine Architecture & Interior Design',
  description: 'We design homes that tell your story. Our Residential Architecture approach is rooted in understanding how you live, what inspires you, and what makes a space feel like home.',
};

const service = {
  slug: 'residential-architecture',
  name: 'Residential Architecture',
  title: 'Residential architecture',
  intro: 'We design homes that tell your story. Our Residential Architecture approach is rooted in understanding how you live, what inspires you, and what makes a space feel like \u2018home.\u2019 With a focus on timeless aesthetics, modern functionality, and meticulous craftsmanship, we bring your vision to life.',
  whyChooseHeading: 'Why Choose Us for Residential',
};

export default function ResidentialArchitecturePage() {
  return <ServiceDetailPage service={service} />;
}
