import { BuyerSteps } from '@/components/buyer-journey';
import { Hero, QuotePanel } from '@/components/sections';
import { EnquiryForm } from '@/components/enquiry-form';
import { getPage } from '@/lib/storage';
import { meta } from '@/lib/seo';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('vehicles'); return meta('Vehicle Compatibility', p.description, '/vehicle-compatibility', p.image); }
export default async function Vehicles() { const p = await getPage('vehicles'); return <><Hero copy={p}/><div className="shell section-space space-y-10"><section className="grid md:grid-cols-[0.75fr_1.25fr] gap-10 lg:gap-16"><div><p className="eyebrow">Fitment review</p><h2>{p.sectionTitle}</h2><p className="intro mt-3">{p.sectionDescription}</p><BuyerSteps items={[["Enter vehicle details", "Make, model and model year."], ["Add a reference", "A drawing or part number helps identify the component."], ["Request review", "No automatic match is claimed."]]}/></div><EnquiryForm kind="fitment"/></section><QuotePanel title="Have a part number or drawing?"/></div></>; }
