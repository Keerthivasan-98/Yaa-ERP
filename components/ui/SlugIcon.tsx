import AccountBalance from '@mui/icons-material/AccountBalanceOutlined';
import AdminPanelSettings from '@mui/icons-material/AdminPanelSettingsOutlined';
import Apps from '@mui/icons-material/AppsOutlined';
import Assessment from '@mui/icons-material/AssessmentOutlined';
import AutoAwesome from '@mui/icons-material/AutoAwesomeOutlined';
import Autorenew from '@mui/icons-material/Autorenew';
import BusinessCenter from '@mui/icons-material/BusinessCenterOutlined';
import CalculateIcon from '@mui/icons-material/CalculateOutlined';
import Chat from '@mui/icons-material/ChatOutlined';
import ChecklistIcon from '@mui/icons-material/Checklist';
import CurrencyRupee from '@mui/icons-material/CurrencyRupee';
import Dashboard from '@mui/icons-material/DashboardOutlined';
import Description from '@mui/icons-material/DescriptionOutlined';
import EventAvailable from '@mui/icons-material/EventAvailableOutlined';
import FactCheck from '@mui/icons-material/FactCheckOutlined';
import Groups from '@mui/icons-material/GroupsOutlined';
import Help from '@mui/icons-material/HelpOutlined';
import HourglassBottom from '@mui/icons-material/HourglassBottom';
import Info from '@mui/icons-material/InfoOutlined';
import Inventory2 from '@mui/icons-material/Inventory2Outlined';
import LocalOffer from '@mui/icons-material/LocalOfferOutlined';
import LocalPharmacy from '@mui/icons-material/LocalPharmacyOutlined';
import LocalShipping from '@mui/icons-material/LocalShippingOutlined';
import Mail from '@mui/icons-material/MailOutlined';
import MenuBook from '@mui/icons-material/MenuBookOutlined';
import Payments from '@mui/icons-material/PaymentsOutlined';
import PersonSearch from '@mui/icons-material/PersonSearchOutlined';
import PointOfSale from '@mui/icons-material/PointOfSaleOutlined';
import ReceiptLong from '@mui/icons-material/ReceiptLongOutlined';
import RequestQuote from '@mui/icons-material/RequestQuoteOutlined';
import Rule from '@mui/icons-material/RuleOutlined';
import ShoppingCart from '@mui/icons-material/ShoppingCartOutlined';
import SortByAlpha from '@mui/icons-material/SortByAlpha';
import Storefront from '@mui/icons-material/StorefrontOutlined';
import Store from '@mui/icons-material/StoreOutlined';
import SyncAlt from '@mui/icons-material/SyncAlt';
import TrendingDown from '@mui/icons-material/TrendingDown';
import WhatsApp from '@mui/icons-material/WhatsApp';
import Box from '@mui/material/Box';
import { COLOR } from '@/lib/tokens';

/** One icon per suite, module, industry and resource, by slug. A slug without an entry shows no icon. */
const ICONS: Record<string, typeof Store> = {
  features: Apps,
  'sale-management': PointOfSale,
  'client-management': Groups,
  'billing-and-invoicing': ReceiptLong,
  'sales-workflow': SyncAlt,
  'customers-and-collections': Payments,
  inventory: Inventory2,
  purchases: ShoppingCart,
  'cash-and-bank': AccountBalance,
  reports: Assessment,
  'multi-firm-and-branches': Store,
  'leads-and-clients': PersonSearch,
  'quotes-and-invoices': RequestQuote,
  'subscriptions-and-payments': Autorenew,
  'reports-and-dashboards': Dashboard,
  'ai-copilot': AutoAwesome,
  'whatsapp-integration': WhatsApp,
  'security-and-roles': AdminPanelSettings,
  'gst-calculator': CalculateIcon,
  'gstin-checker': FactCheck,
  'cash-counter': CurrencyRupee,
  'discount-calculator': LocalOffer,
  'reorder-level': TrendingDown,
  'late-payment-cost': HourglassBottom,
  tools: CalculateIcon,
  'message-templates': Chat,
  checklists: ChecklistIcon,
  'gst-invoice-format': Description,
  blog: MenuBook,
  glossary: SortByAlpha,
  faq: Help,
  'trial-plan': EventAvailable,
  'buying-guide': Rule,
  about: Info,
  contact: Mail,
  retail: Storefront,
  'wholesale-distribution': LocalShipping,
  pharmacy: LocalPharmacy,
  'agencies-services': BusinessCenter,
};

/** The icon of a page, by the last part of its address. */
export const slugOf = (href: string) => href.slice(href.lastIndexOf('/') + 1);

export const SlugIcon = ({ slug, onInk, size = '1.5rem' }: { slug: string; onInk?: boolean; size?: string }) => {
  const Icon = ICONS[slug];
  if (!Icon) return null;
  return (
    <Box
      aria-hidden
      component="span"
      className="ico"
      sx={{
        display: 'inline-flex',
        flexShrink: 0,
        p: 1,
        borderRadius: '6px',
        bgcolor: onInk ? 'primary.light' : COLOR.tint,
        color: onInk ? 'secondary.main' : 'primary.main',
      }}
    >
      <Icon sx={{ fontSize: size }} />
    </Box>
  );
};
