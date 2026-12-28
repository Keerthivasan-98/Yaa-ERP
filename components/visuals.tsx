// Small product pictures drawn in HTML with made-up sample data, so they stay sharp and need no screenshots.
import ArrowDownward from '@mui/icons-material/ArrowDownward';
import PictureAsPdf from '@mui/icons-material/PictureAsPdf';
import Box from '@mui/material/Box';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { BILLED, SOLD } from '@/content/answers';
import type { Visual } from '@/content/modules';
import { FLOW, type Picture } from '@/content/pages';
import { MonthBars } from './MonthBars';
import { Num, Reveal } from './motion';

const line = '1px solid #dddddd';
/** Text in a picture. Small print is never under 14px. */
const TEXT = { xs: '0.92rem', sm: '0.94rem', xl: '1rem' };
export const SMALL = '0.875rem';
export const Screen = ({ title, children }: { title: string; children: ReactNode }) => (
  <Box className="tilt" sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '6px', overflow: 'hidden', border: line, fontSize: TEXT }}>
    <Box sx={{ bgcolor: 'primary.main', color: '#fff', px: 2.5, py: 1.5, fontWeight: 700 }}>{title}</Box>
    {children}
  </Box>
);
const Frame = ({ title, tip, children }: { title: string; /** What there is to do in the picture. */ tip?: string; children: ReactNode }) => (
  <Reveal component="figure" sx={{ m: 0 }}>
    <Screen title={title}>{children}</Screen>
    <Box component="figcaption" sx={{ mt: 1, fontSize: SMALL, color: '#5a6870' }}>{tip ? `${tip} ` : ''}Illustration with sample data</Box>
  </Reveal>
);

const TONES = { good: ['#e1f0e5', '#116a33'], wait: ['#f7edd8', '#8a5100'], bad: ['#f9e3e3', '#c0262d'], info: ['#e1ebef', '#153a4c'] } as const;
/** `onGold` keeps it visible on a highlighted line. */
export const Chip = ({ tone, onGold, children }: { tone: keyof typeof TONES; onGold?: boolean; children: ReactNode }) => (
  <Box component="span" sx={{ bgcolor: onGold ? '#fff' : TONES[tone][0], color: TONES[tone][1], px: 1, py: 0.25, borderRadius: '4px', fontSize: SMALL, fontWeight: 700, whiteSpace: 'nowrap' }}>{children}</Box>
);

/** `hot` marks the line the picture is about. */
export type Row = { name: string; sub: string; value: string; chip?: [keyof typeof TONES, string]; hot?: boolean };
export const Rows = ({ rows }: { rows: Row[] }) => (
  <Box component="ul" className="seq" sx={{ listStyle: 'none', m: 0, p: 0 }}>
    {rows.map((r) => (
      <Box component="li" key={r.name} sx={{ display: 'flex', gap: 2, alignItems: 'center', px: 2.5, py: 1.6, borderTop: line, '&:first-of-type': { borderTop: 0 }, ...(r.hot ? { bgcolor: '#ffefcb', boxShadow: 'inset 4px 0 #ffc24b' } : {}) }}>
        <Box sx={{ flex: 1, minWidth: 0 }}><Box sx={{ fontWeight: 700 }}>{r.name}</Box><Box sx={{ color: 'text.secondary', fontSize: SMALL }}>{r.sub}</Box></Box>
        <Box sx={{ textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}><Box sx={{ fontWeight: 700, mb: r.chip ? 0.5 : 0 }}><Num>{r.value}</Num></Box>{r.chip ? <Chip tone={r.chip[0]} onGold={r.hot}>{r.chip[1]}</Chip> : null}</Box>
      </Box>
    ))}
  </Box>
);

export const mono = { fontFamily: 'var(--font-mono), monospace' };
/** The text and the HSN column follow the width of the bill itself, so it fits any column. Never under 14px. */
export const Bill = () => {
  const items = [['Ceiling fan 1200 mm', '8414', '4', '2,150.00', '8,600.00'], ['LED batten 20 W', '9405', '10', '240.00', '2,400.00']];
  const totals = [['Taxable value', '11,000.00'], ['CGST 9%', '990.00'], ['SGST 9%', '990.00']];
  return (
    <Reveal component="figure" sx={{ m: 0, containerType: 'inline-size' }}>
      <div className="slot"><Box className="feed tilt" sx={{ bgcolor: '#fff', color: '#14242d', p: 'clamp(1.1rem, 5cqi, 1.75rem)', fontSize: 'clamp(0.875rem, 0.62rem + 0.9cqi, 1.05rem)', borderRadius: '2px', boxShadow: '0 24px 50px -18px rgba(14, 42, 56, 0.45)' }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: 2, pb: 2, borderBottom: '2.5px solid #153a4c' }}>
          <Box><Box sx={{ fontWeight: 800, fontSize: '1.15em' }}>Sample Traders</Box><Box sx={{ color: '#494949' }}>Salem, Tamil Nadu 636001</Box></Box>
          <Box sx={{ textAlign: 'right' }}><Box sx={{ fontWeight: 800, fontSize: '1.15em', color: '#153a4c' }}>TAX INVOICE</Box><Box sx={{ ...mono, color: '#494949' }}>INV-0042</Box></Box>
        </Box>
        <Box component="table" sx={{ width: '100%', borderCollapse: 'collapse', mt: 2, fontVariantNumeric: 'tabular-nums', '& th': { textAlign: 'right', color: '#494949', fontWeight: 600, pb: 1 }, '& td': { textAlign: 'right', py: 0.9, borderTop: line }, '& th + th, & td + td': { pl: 1.25 }, '& th:first-of-type, & td:first-of-type': { textAlign: 'left' }, '@container (max-width: 27rem)': { '& .hsn': { display: 'none' } } }}>
          <thead><tr><th>Item</th><th className="hsn">HSN</th><th>Qty</th><th>Rate</th><th>Amount</th></tr></thead>
          <tbody>{items.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={i === 1 ? 'hsn' : undefined}>{i === 4 ? <Num>{c}</Num> : c}</td>)}</tr>)}</tbody>
        </Box>
        <Box sx={{ ml: 'auto', width: '55%', minWidth: '12.5rem', mt: 1.5, fontVariantNumeric: 'tabular-nums' }}>
          {totals.map(([k, v]) => <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', py: 0.4 }}><span>{k}</span><Num>{v}</Num></Box>)}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1, px: 1.2, py: 0.9, bgcolor: 'secondary.main', color: 'primary.main', fontWeight: 800, fontSize: '1.12em' }}><span>Total</span><Num>₹12,980.00</Num></Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 1.5, mt: 3 }}>
          <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}><Chip tone="good">UPI ₹8,000</Chip><Chip tone="wait">Credit ₹4,980</Chip></Box>
          <Box sx={{ borderTop: '1px solid #14242d', pt: 0.5, fontSize: 'max(0.875rem, 0.92em)', whiteSpace: 'nowrap' }}>Authorised signatory</Box>
        </Box>
      </Box></div>
      <Box component="figcaption" className="bill-caption" sx={{ mt: 1.25, fontSize: SMALL, color: '#5a6870' }}>Sample invoice</Box>
    </Reveal>
  );
};

const FlowCard = () => (
  <Frame title="One sale, start to finish">
    <Box className="seq" sx={{ p: 2.5 }}>
      {FLOW.slice(0, 5).map(([name, no], i) => (
        <Box key={name}>
          {i ? <Box sx={{ pl: 1.5, color: '#5a8296', lineHeight: 0, py: 0.4 }}><ArrowDownward sx={{ fontSize: 18 }} /></Box> : null}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', px: 1.75, py: 1.1, borderRadius: '4px', bgcolor: i === 4 ? 'secondary.main' : '#e9eff2', fontWeight: 700 }}><span>{name}</span><Box component="span" sx={{ ...mono, fontWeight: 400 }}>{no}</Box></Box>
        </Box>
      ))}
    </Box>
  </Frame>
);

const Levels = () => {
  const item = (name: string, sub: string, depth: number) => (
    <Box key={name} sx={{ ml: { xs: depth * 1.75, sm: depth * 3.5 }, mt: depth ? 1 : 0, px: 1.75, py: 1.2, borderLeft: `4px solid ${depth === 0 ? '#ffc24b' : '#7fb2c8'}`, bgcolor: '#f2f5f7' }}><Box sx={{ fontWeight: 700 }}>{name}</Box><Box sx={{ color: 'text.secondary', fontSize: SMALL }}>{sub}</Box></Box>
  );
  return <Frame title="Who sees what"><Box className="seq" sx={{ p: 2.5 }}>{item('Organization', 'Admin sees every firm and branch', 0)}{item('Sub-organization', 'Admin sees its own branches', 1)}{item('Branch', 'Branch admin sees this branch', 2)}{item('Staff', 'See the modules their role allows', 3)}</Box></Frame>;
};

export const Bubble = ({ mine, wide, children }: { mine?: boolean; wide?: boolean; children: ReactNode }) => (
  <Box sx={{ alignSelf: mine ? 'flex-end' : 'flex-start', maxWidth: wide ? '100%' : '88%', px: 1.75, py: 1.25, borderRadius: '6px', bgcolor: mine ? 'primary.main' : '#e9eff2', color: mine ? '#fff' : 'text.primary' }}>{children}</Box>
);
export const Copilot = () => (
  <Frame title="AI Copilot">
    <Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Bubble mine>Which customers are more than 30 days late?</Bubble>
      <Bubble>
        Two customers owe ₹72,400 in total.
        <Box sx={{ mt: 1, '& > div': { display: 'flex', justifyContent: 'space-between', gap: 3, py: 0.6, borderTop: '1px solid #c9d6dc' } }}><div><span>Customer A, 41 days</span><b><Num>₹48,900</Num></b></div><div><span>Customer B, 33 days</span><b><Num>₹23,500</Num></b></div></Box>
      </Bubble>
      <Bubble mine>Email them a reminder</Bubble>
      <Box sx={{ border: '2px solid #ffc24b', borderRadius: '6px', p: 1.75 }}>
        <Box sx={{ fontWeight: 700 }}>Send 2 emails?</Box>
        <Box sx={{ color: 'text.secondary', my: 0.5 }}>Check the preview first. Nothing is sent until you confirm.</Box>
        <Box aria-hidden sx={{ display: 'flex', gap: 1, mt: 1.25, fontWeight: 700 }}><Box sx={{ bgcolor: 'primary.main', color: '#fff', px: 1.75, py: 0.75, borderRadius: '4px' }}>Confirm</Box><Box sx={{ border: '1px solid #b9cbd4', px: 1.75, py: 0.75, borderRadius: '4px' }}>Cancel</Box></Box>
      </Box>
    </Box>
  </Frame>
);

/** Why the wording matters, for the message templates. */
export const AskedTwice = () => (
  <Frame title="The same bill, asked twice">
    <Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.25 }}>
      <Bubble mine>Sir payment pending since long. Kindly do the needful at the earliest.</Bubble>
      <Box sx={{ alignSelf: 'flex-end', color: 'text.secondary' }}>Seen. No reply.</Box>
      <Bubble mine>Hello Kumar, ₹12,500 on bill 42 is still open. Which day this week can I expect it?</Bubble>
      <Bubble>Thursday, by UPI.</Bubble>
    </Box>
  </Frame>
);

const SharedPdf = () => (
  <Box className="seq seq--chat" sx={{ p: 2.5, bgcolor: '#e9eff2', display: 'flex', flexDirection: 'column', gap: 1.25 }}>
    <Box sx={{ alignSelf: 'flex-end', width: 'min(100%, 300px)', bgcolor: '#fff', borderRadius: '6px', p: 1.25 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, bgcolor: '#f2f5f7', p: 1.5, borderRadius: '4px' }}><PictureAsPdf sx={{ color: 'error.main' }} /><Box><Box sx={{ fontWeight: 700 }}>INV-0042.pdf</Box><Box sx={{ color: 'text.secondary', fontSize: SMALL }}>Tax invoice, 1 page</Box></Box></Box>
      <Box sx={{ mt: 1 }}>Your invoice for ₹12,980. Thank you.</Box>
    </Box>
    <Box sx={{ alignSelf: 'flex-start', bgcolor: '#fff', borderRadius: '6px', px: 1.75, py: 1.1 }}>Received. Paying the balance tomorrow.</Box>
  </Box>
);
const WhatsApp = () => <Frame title="Shared on WhatsApp"><SharedPdf /></Frame>;

export const ProductVisual = ({ kind }: { kind: Visual }) => {
  switch (kind) {
    case 'bill': return <Bill />;
    case 'flow': return <FlowCard />;
    case 'reports': return <Frame title="Sales and purchases, last 6 months" tip="Pick a month."><MonthBars {...SOLD} /></Frame>;
    case 'revenue': return <Frame title="Client revenue, last 6 months" tip="Pick a month."><MonthBars {...BILLED} /></Frame>;
    case 'levels': return <Levels />;
    case 'copilot': return <Copilot />;
    case 'whatsapp': return <WhatsApp />;
    case 'dues': return <Frame title="Collections"><Rows rows={[{ name: 'Customer A', sub: 'INV-0021, rep: Priya', value: '₹48,900', chip: ['bad', '41 days late'] }, { name: 'Customer B', sub: 'INV-0027, rep: Arun', value: '₹23,500', chip: ['bad', '33 days late'] }, { name: 'Customer C', sub: 'INV-0038, rep: Priya', value: '₹12,000', chip: ['wait', 'Due in 5 days'] }, { name: 'Customer D', sub: 'INV-0040, rep: Arun', value: '₹9,350', chip: ['good', 'Paid'] }]} /></Frame>;
    case 'stock': return <Frame title="Stock"><Rows rows={[{ name: 'Paracetamol 500 mg', sub: 'Batch P118, expires Aug 2027', value: '240 strips', chip: ['good', 'In stock'] }, { name: 'Hand sanitiser 200 ml', sub: 'Batch H042, expires Mar 2027', value: '12 bottles', chip: ['wait', 'Low stock'] }, { name: 'Surgical gloves M', sub: 'Batch G009, expires Jan 2028', value: '0 boxes', chip: ['bad', 'Out of stock'] }]} /></Frame>;
    case 'purchase': return <Frame title="Purchases"><Rows rows={[{ name: 'Request PR-0007', sub: 'Copper wire 2.5 mm, 20 rolls', value: '₹36,000', chip: ['info', 'Approved'] }, { name: 'Bill PB-0002', sub: 'Supplier A, with ₹5,000 shipping', value: '₹1,59,500', chip: ['wait', 'Part paid'] }, { name: 'Return RT-0001', sub: '2 rolls, damaged', value: '₹3,600', chip: ['good', 'Adjusted'] }]} /></Frame>;
    case 'cash': return <Frame title="Cash and bank"><Rows rows={[{ name: 'Current account', sub: 'Bank transfer and cheque', value: '₹4,82,300' }, { name: 'UPI account', sub: 'Counter payments', value: '₹61,750' }, { name: 'Cash in hand', sub: 'Shop drawer', value: '₹18,400' }]} /></Frame>;
    case 'leads': return <Frame title="Leads"><Rows rows={[{ name: 'Bakery website', sub: 'Follow up today, 4 pm', value: '₹45,000', chip: ['wait', 'Quotation sent'] }, { name: 'Clinic social media', sub: 'Follow up tomorrow', value: '₹18,000 a month', chip: ['info', 'New'] }, { name: 'Textile store app', sub: 'Now a client', value: '₹1,20,000', chip: ['good', 'Converted'] }]} /></Frame>;
    case 'renewals': return <Frame title="Subscriptions"><Rows rows={[{ name: 'Client A', sub: 'Yearly plan, ends 31 Dec', value: '₹24,000', chip: ['wait', 'Ends in 9 days'] }, { name: 'Client B', sub: 'Monthly plan', value: '₹2,500', chip: ['good', 'Active'] }, { name: 'Client C', sub: 'Yearly plan, 2 bonus months', value: '₹24,000', chip: ['good', 'Active'] }]} /></Frame>;
  }
};

export const Total = ({ name, value }: { name: string; value: string }) => <Box className="gold" style={{ '--i': 14 } as object} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, px: 2.5, py: 1.4, color: 'primary.main', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}><span>{name}</span><Num>{value}</Num></Box>;
/** A document as a slip of paper. */
export const Paper = ({ title, no, rows, total }: { title: string; no: string; rows: [string, string][]; total?: [string, string] }) => (
  <Box className="tilt" sx={{ bgcolor: '#fff', color: 'text.primary', borderRadius: '2px', px: 2.5, py: 2, fontSize: TEXT, fontVariantNumeric: 'tabular-nums', boxShadow: '0 1rem 2rem -1rem rgba(14, 42, 56, 0.45)' }}>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 2, pb: 1, borderBottom: '2.5px solid #153a4c' }}><Box sx={{ fontWeight: 800, fontSize: '1.15em', color: 'primary.main' }}>{title}</Box><Box sx={{ ...mono, color: '#4a5a63' }}>{no}</Box></Box>
    <div className="seq">{rows.map(([k, v]) => <Box key={k} sx={{ display: 'flex', justifyContent: 'space-between', gap: 2, py: 1, borderBottom: line }}><span>{k}</span><Box component="b" sx={{ whiteSpace: 'nowrap' }}><Num>{v}</Num></Box></Box>)}</div>
    {total ? <Box sx={{ mt: 1.25, mx: -1 }}><Total name={total[0]} value={total[1]} /></Box> : null}
  </Box>
);

/** One fact each, so the days told in moments can be read in passing. The words beside them say the same. */
export const MomentPicture = ({ kind }: { kind: Picture }) => {
  switch (kind) {
    case 'dues': return <Screen title="Overdue"><Rows rows={[{ name: 'Customer A', sub: 'INV-0021, rep: Priya', value: '₹48,900', chip: ['bad', '41 days late'] }, { name: 'Customer B', sub: 'INV-0027, rep: Arun', value: '₹23,500', chip: ['bad', '33 days late'] }]} /><Total name="Call these two first" value="₹72,400" /></Screen>;
    case 'convert': return <Box className="seq" sx={{ display: 'grid', gap: 1 }}><div className="extra"><Paper title="Estimate" no="EST-0018" rows={[['2 items', '₹12,980']]} /></div><Box className="extra" sx={{ justifySelf: 'center', lineHeight: 0, color: 'primary.main' }}><ArrowDownward /></Box><Paper title="Tax invoice" no="INV-0042" rows={[['2 items', '₹12,980']]} total={['Typed again', 'Nothing']} /></Box>;
    case 'shelf': return <Screen title="Stock"><Rows rows={[{ name: 'Paracetamol 500 mg', sub: 'Batch P118', value: '240 strips', chip: ['good', 'In stock'] }, { name: 'Hand sanitiser 200 ml', sub: 'Batch H042', value: '12 bottles', chip: ['wait', 'Low stock'], hot: true }, { name: 'Surgical gloves M', sub: 'Batch G009', value: '35 boxes', chip: ['good', 'In stock'] }]} /></Screen>;
    case 'ending': return <Screen title="Subscriptions"><Rows rows={[{ name: 'Client A', sub: 'Yearly plan', value: '₹24,000', chip: ['wait', 'Ends in 9 days'], hot: true }, { name: 'Client B', sub: 'Monthly plan', value: '₹2,500', chip: ['good', 'Active'] }, { name: 'Client C', sub: 'Yearly plan', value: '₹24,000', chip: ['good', 'Active'] }]} /></Screen>;
    case 'ask': return <Screen title="AI Copilot"><Box className="seq seq--chat" sx={{ p: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}><Bubble mine>Who hasn’t paid this month?</Bubble><Bubble wide>Two customers owe ₹72,400 in total.<Box sx={{ mt: 1, '& > div': { display: 'flex', justifyContent: 'space-between', columnGap: { xs: 1.5, sm: 3 }, whiteSpace: 'nowrap', py: 0.6, borderTop: '1px solid #c9d6dc' } }}><div><span>Customer A, 41 days</span><b>₹48,900</b></div><div><span>Customer B, 33 days</span><b>₹23,500</b></div></Box></Bubble></Box></Screen>;
    case 'drawer': return <Screen title="Cash in hand"><Rows rows={[{ name: 'On screen', sub: 'After every sale and expense', value: '₹7,400' }, { name: 'In the drawer', sub: 'Notes and coins, counted', value: '₹7,400' }]} /><Total name="Difference" value="₹0" /></Screen>;
    case 'batch': return <Screen title="Goods received"><Rows rows={[{ name: 'Paracetamol 500 mg', sub: 'Batch P118, expires Aug 2027', value: '+240 strips', hot: true }, { name: 'Surgical gloves M', sub: 'Batch G009, expires Jan 2028', value: '+35 boxes' }]} /></Screen>;
    case 'challan': return <Paper title="Delivery challan" no="DC-0014" rows={[['Ceiling fan 1200 mm', '4 pieces'], ['LED batten 20 W', '10 pieces']]} total={['Bill it later', '14 pieces']} />;
    case 'share': return <Screen title="Shared on WhatsApp"><SharedPdf /></Screen>;
    case 'reps': return <Screen title="Collected today"><Rows rows={[{ name: 'Priya', sub: '2 receipts', value: '₹48,900', hot: true }, { name: 'Arun', sub: '1 receipt', value: '₹12,000' }]} /><Total name="Both reps" value="₹60,900" /></Screen>;
    case 'gst': return <Paper title="GSTR-3B summary" no="Dec 2026" rows={[['GST on sales', '₹68,400'], ['Input tax credit', '− ₹51,900']]} total={['To pay', '₹16,500']} />;
    case 'lead': return <Screen title="New lead"><Rows rows={[{ name: 'Bakery website', sub: 'Source: a referral', value: 'For Priya', chip: ['info', 'Open'], hot: true }, { name: 'Clinic social media', sub: 'Source: website form', value: 'For Arun', chip: ['info', 'Open'] }]} /></Screen>;
    case 'quote': return <Paper title="Quotation" no="Bakery website" rows={[['Design and build', '₹45,000'], ['GST 18%', '₹8,100']]} total={['Total', '₹53,100']} />;
    case 'won': return <Screen title="Bakery website"><Rows rows={[{ name: 'Enquiry', sub: 'Day 1', value: '', chip: ['info', 'Open'] }, { name: 'Quotation', sub: 'Day 2', value: '', chip: ['wait', 'Sent'] }, { name: 'Client', sub: 'Day 6', value: '', chip: ['good', 'Converted'], hot: true }]} /></Screen>;
    case 'receipt': return <Paper title="Receipt" no="Bakery website" rows={[['Project total', '₹53,100'], ['Still to come', '₹33,100']]} total={['Received by UPI', '₹20,000']} />;
    case 'month': return <Screen title="Last 30 days"><Rows rows={[{ name: 'Revenue billed', sub: '16 clients', value: '₹4,00,000' }, { name: 'Received so far', sub: 'All accounts', value: '₹3,20,000' }]} /><Total name="Collection rate" value="80%" /></Screen>;
    case 'renewal': return <Screen title="Subscriptions"><Rows rows={[{ name: 'Bakery website', sub: 'Yearly plan', value: '₹24,000', chip: ['wait', 'Expiring soon'], hot: true }, { name: 'Clinic social media', sub: 'Monthly plan', value: '₹18,000', chip: ['good', 'Active'] }]} /></Screen>;
  }
};

/** The logo bird, cut into three layers so the wing can beat. */
export const BirdParts = ({ first }: { first?: boolean }) => ['tail', 'head', 'wing'].map((part) => <Image key={part} className={`bird__${part}`} src="/splash-bird.png" alt="" width={150} height={150} priority={first && part === 'wing'} />);
/** Flies in once beside the hero invoice, then rests; still when the device asks for reduced motion. */
export const HeroBird = () => <div className="bird" aria-hidden><BirdParts first /></div>;
