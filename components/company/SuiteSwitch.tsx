import { Rows } from '@/components/illustrations/Rows';
import { SameLogin } from './SameLogin';

/** Menu names as they are in the app. */
export const SuiteSwitch = () => (
  <SameLogin
    sides={[
      {
        name: 'Sale Mgmt',
        menu: ['Dashboard', 'AI Copilot', 'Inventory', 'Purchase', 'Sales Hub', 'Cash & Bank', 'Sale Report'],
        title: 'Today at the counter',
        body: (
          <Rows
            lines={[
              ['Sales', '14 bills', '₹38,400'],
              ['Overdue', '3 customers', '₹55,000', 'wait:Call'],
              ['Low stock', 'Hand sanitiser 200 ml', '12 left', 'bad:Order'],
              ['Cash in hand', 'After today’s bills', '₹14,200'],
            ]}
          />
        ),
      },
      {
        name: 'Client Mgmt',
        menu: ['Dashboard', 'AI Copilot', 'Clients & leads', 'Quotations', 'Invoices', 'Payments', 'Subscriptions'],
        title: 'Today with clients',
        body: (
          <Rows
            lines={[
              ['Follow-ups', 'Bakery website, 4 pm', '4 calls'],
              ['Quotations', 'Waiting for a yes', '₹53,100', 'info:Sent'],
              ['Renewals', 'Client A, ends 31 Dec', '₹24,000', 'wait:Expiring soon'],
              ['Unpaid', '2 invoices', '₹33,100'],
            ]}
          />
        ),
      },
    ]}
  />
);
