import ServiceDetailPage from '../ServiceDetailPage';

export const metadata = {
  title: 'Renovation & Remodeling - Luxine Architecture & Interior Design',
  description: 'We breathe new life into existing spaces through thoughtful renovation and remodeling. Whether updating a single room or transforming an entire property, we deliver results that exceed expectations.',
};

const service = {
  slug: 'renovation-remodeling',
  name: 'Renovation & Remodeling',
  title: 'Renovation & Remodeling',
  intro: 'We breathe new life into existing spaces through thoughtful renovation and remodeling. Whether you\u2019re updating a single room or transforming an entire property, our team delivers results that balance your original character with modern functionality and elevated aesthetics.',
  whyChooseHeading: 'Why Choose Us for Renovation',
};

export default function RenovationRemodelingPage() {
  return <ServiceDetailPage service={service} />;
}
