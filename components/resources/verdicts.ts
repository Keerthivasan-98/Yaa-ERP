import { COLOR } from '@/lib/tokens';

export const VERDICTS = {
  yes: ['Yes', COLOR.goodSoft, COLOR.good],
  part: ['Partly', COLOR.warnSoft, COLOR.warn],
  no: ['No', COLOR.badSoft, COLOR.bad],
} as const;
