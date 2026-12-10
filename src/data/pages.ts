export type PageCopy = {
    eyebrow: string;
    title: string;
    description: string;
    image?: string;
    alt?: string;
    sectionTitle?: string;
    sectionDescription?: string;
};
export const defaultPages: Record<string, PageCopy> = {
    home: { eyebrow: 'Automotive components', title: 'Brake wheel cylinders for commercial vehicles', description: 'Brake wheel cylinders, brake master cylinders and related brake components for Dutro, FD, FM1J, MT, TX-120 and AK/FF applications.', image: '/images/products/dutro-500-rear-80133-38mm-01.webp', alt: 'Dutro 500 rear brake wheel cylinder 80133, 38 mm', sectionTitle: 'Built for braking applications', sectionDescription: 'A focused range of front and rear brake wheel cylinders, master cylinders, foundation patti and serve bottles.' },
    about: { eyebrow: 'About us', title: 'Built for the automotive industry', description: 'A dedicated supplier of brake wheel cylinders, brake master cylinders and related brake components for commercial vehicles.', image: '/images/products/mt-front-80208-53-5mm-01.webp', alt: 'MT front brake wheel cylinder 80208, 53.5 mm', sectionTitle: 'Our approach', sectionDescription: 'We focus on correct fitment: vehicle application, part code, bore size and mounting are confirmed before supply.' },
    products: { eyebrow: 'Products', title: 'Our product range', description: 'Brake wheel cylinders, brake master cylinders, foundation patti and serve bottles — browse by vehicle application, part code and size.', image: '/images/products/tx-120-front-80133-38mm-01.webp', alt: 'TX-120 front brake wheel cylinder 80133, 38 mm' },
    manufacturing: { eyebrow: 'Manufacturing', title: 'Manufacturing capabilities', description: 'How our brake cylinders are produced, assembled and checked before supply.', image: '/images/manufacturing.webp', alt: 'Illustrative industrial manufacturing equipment', sectionTitle: 'Our process', sectionDescription: 'A clear overview of typical production stages.' },
    quality: { eyebrow: 'Quality', title: 'Quality control', description: 'Bore, sealing, thread and fitment checks for brake wheel and master cylinders.', image: '/images/quality.webp', alt: 'Illustrative dimensional inspection with a caliper', sectionTitle: 'Quality at every stage' },
    vehicles: { eyebrow: 'Vehicle applications', title: 'Vehicle compatibility', description: 'Confirm brake cylinder fitment using your vehicle make, model, part code and size.', image: '/images/products/fd-rear-5-hole-80133-38mm-01.webp', alt: 'FD rear 5-hole brake wheel cylinder 80133, 38 mm', sectionTitle: 'Find the right cylinder', sectionDescription: 'Share your vehicle details and our team can confirm the correct front or rear cylinder for your application.' },
    contact: { eyebrow: 'Contact us', title: 'Let’s work together', description: 'Get in touch about products, specifications and supply requirements.', sectionTitle: 'Get in touch' },
    quote: { eyebrow: 'Request a quote', title: 'Request a quotation', description: 'Share your product requirements for a tailored response.', sectionTitle: 'Tell us what you need', sectionDescription: 'Include your vehicle model, part code, size and required quantity to help us quote accurately.' }
};
