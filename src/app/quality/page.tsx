import { SectionHeading, InfoCards } from '@/components/buyer-journey';
import { Hero, SplitSection, QuotePanel } from '@/components/sections';
import { assets } from '@/data/catalog';
import { getPage } from '@/lib/storage';
import { meta } from '@/lib/seo';
import CheckIcon from '@mui/icons-material/Check';
export const dynamic = 'force-dynamic';
export async function generateMetadata() { const p = await getPage('quality'); return meta('Quality Control', p.description, '/quality', p.image); }
export default async function Quality() { const p = await getPage('quality'); return <><Hero copy={p}/><div className="shell section-space space-y-16"><SplitSection src={assets.testing} alt="Illustrative material test equipment"><p className="eyebrow">Our approach</p><h2>{p.sectionTitle}</h2><ul className="list-none p-0 mt-5">{['Material verification', 'Dimensional inspection', 'Surface and finish checks', 'Final inspection'].map(t => <li key={t} className="flex gap-3 items-center py-3 border-b border-gray-200"><CheckIcon className="text-accent" fontSize="small"/>{t}</li>)}</ul></SplitSection><section><SectionHeading label="Technical review" title="What to include in your enquiry"/><InfoCards items={[["Material specification", "Grade, standard and delivery condition."], ["Dimensional requirements", "Diameter, thickness, length and tolerances."], ["Inspection documentation", "Required tests and acceptance criteria."]]}/></section><QuotePanel title="Need technical specifications?"/></div></>; }
