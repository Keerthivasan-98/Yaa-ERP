import type { ComponentType } from 'react';
import type { Tool } from '@/content/tools';
import { CashCounter } from './CashCounter';
import { DiscountCalculator } from './DiscountCalculator';
import { GstCalculator } from './GstCalculator';
import { GstinChecker } from './GstinChecker';
import { LatePayment } from './LatePayment';
import { ReorderLevel } from './ReorderLevel';

export const FORMS: Record<Tool['slug'], ComponentType> = {
  'gst-calculator': GstCalculator,
  'gstin-checker': GstinChecker,
  'cash-counter': CashCounter,
  'discount-calculator': DiscountCalculator,
  'reorder-level': ReorderLevel,
  'late-payment-cost': LatePayment,
};
