export type Product = {
    slug: string;
    title: string;
    category: string;
    image: string;
    alt: string;
    summary: string;
    description: string;
    specs: Record<string, string>;
    fitment: string;
    published: boolean;
    seoTitle?: string;
    seoDescription?: string;
};
const common = { specs: { Material: '', 'Outer diameter': '', 'Wall thickness': '', Length: '' }, fitment: '', published: true };
export const initialProducts: Product[] = [
    { ...common, slug: 'suspension-pipes', title: 'Suspension pipes', category: 'Suspension pipes', image: '/images/suspension-pipes.webp', alt: 'Illustrative metallic suspension pipes with mounting brackets', summary: 'Tubular components for automotive suspension assemblies.', description: 'Contact us to confirm the required dimensions, material, finish and fitment.' },
    { ...common, slug: 'shock-absorber-tubes', title: 'Shock absorber tubes', category: 'Shock absorber tubes', image: '/images/shock-absorber-tubes.webp', alt: 'Illustrative straight metallic tubes in three diameters', summary: 'Tubular components for shock absorber applications.', description: 'Share your drawing or dimensional requirements to discuss a suitable tube.' },
    { ...common, slug: 'custom-components', title: 'Custom components', category: 'Custom components', image: '/images/custom-components.webp', alt: 'Illustrative bent metal tubes with mounting brackets', summary: 'Tubular components for customer-specific applications.', description: 'Send your specifications, part reference and quantity to discuss manufacturing feasibility.' }
];
export const navigation = [['Home', '/'], ['About', '/about'], ['Products', '/products'], ['Manufacturing', '/manufacturing'], ['Quality', '/quality'], ['Vehicles', '/vehicle-compatibility'], ['Contact', '/contact']] as const;
export const assets = { hero: '/images/hero-tubes.webp', precision: '/images/precision.webp', manufacturing: '/images/manufacturing.webp', quality: '/images/quality.webp', testing: '/images/testing.webp', vehicle: '/images/vehicle.webp' };
