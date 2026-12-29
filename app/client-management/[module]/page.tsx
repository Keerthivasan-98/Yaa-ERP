import { moduleRoute } from '@/components/modules/moduleRoute';

const route = moduleRoute('client-management');

export const dynamicParams = false;
export const generateStaticParams = route.generateStaticParams;
export const generateMetadata = route.generateMetadata;
export default route.Page;
