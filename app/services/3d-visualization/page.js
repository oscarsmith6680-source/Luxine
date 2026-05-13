import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: '3D Visualization - Luxine Architecture & Interior Design',
  description: 'We bring your vision to life before a single brick is laid. Our 3D Visualization service delivers photorealistic renders and virtual walkthroughs that let you experience your space in full detail.',
};

const service = {
  slug: '3d-visualization',
  name: '3D Visualization',
  title: '3D Visualization',
  intro: 'We bring your vision to life before a single brick is laid. Our 3D Visualization service delivers photorealistic renders, detailed models, and immersive virtual walkthroughs that let you experience and refine your space with complete confidence before construction begins.',
  whyChooseHeading: 'Why Choose Us for 3D Visualization',
};

export default function ThreeDVisualizationPage() {
  return <ServiceDetailPage service={service} />;
}
