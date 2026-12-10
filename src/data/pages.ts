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
    home: { eyebrow: 'Automotive components', title: 'Suspension pipes for modern vehicles', description: 'Automotive suspension pipes and tubular components, built to customer requirements.', image: '/images/hero-tubes.webp', alt: 'Illustrative polished automotive metal tubes', sectionTitle: 'Precision manufacturing', sectionDescription: 'A focused manufacturer of automotive tubular components.' },
    about: { eyebrow: 'About us', title: 'Built for the automotive industry', description: 'A dedicated manufacturer of automotive suspension pipes and related tubular components.', image: '/images/precision.webp', alt: 'Illustrative tube forming equipment', sectionTitle: 'Our approach', sectionDescription: 'We focus on manufacturing components to customer specifications, with attention to material, dimensions and finish.' },
    products: { eyebrow: 'Products', title: 'Our product range', description: 'Suspension pipes and related tubular components for automotive applications.', image: '/images/hero-tubes.webp', alt: 'Illustrative polished metal tubes' },
    manufacturing: { eyebrow: 'Manufacturing', title: 'Manufacturing capabilities', description: 'A focused process for producing automotive tubular components.', image: '/images/manufacturing.webp', alt: 'Illustrative industrial tube processing equipment', sectionTitle: 'Our process', sectionDescription: 'A clear overview of typical production stages.' },
    quality: { eyebrow: 'Quality', title: 'Quality control', description: 'Product checks and specification verification for automotive tubular components.', image: '/images/quality.webp', alt: 'Illustrative digital caliper measuring a tube', sectionTitle: 'Quality at every stage' },
    vehicles: { eyebrow: 'Vehicle applications', title: 'Vehicle compatibility', description: 'Confirm product fitment using the vehicle make, model and required dimensions.', image: '/images/vehicle.webp', alt: 'Illustrative red coil spring and shock absorber', sectionTitle: 'Find the right component', sectionDescription: 'Share your vehicle details and our team can confirm available options.' },
    contact: { eyebrow: 'Contact us', title: 'Let’s work together', description: 'Get in touch about products, specifications and supply requirements.', sectionTitle: 'Get in touch' },
    quote: { eyebrow: 'Request a quote', title: 'Request a quotation', description: 'Share your product requirements for a tailored response.', sectionTitle: 'Tell us what you need', sectionDescription: 'Include dimensions, quantity, material and any reference drawings to help us understand your enquiry.' }
};
