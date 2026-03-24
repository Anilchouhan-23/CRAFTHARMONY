import ProductsClient from '@/components/ProductsClient';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export const metadata = {
  title: 'Shop CraftHarmony',
  description: 'Browse luxury handmade decor, pottery, textiles, and wall art curated by CraftHarmony.',
};

export default function ProductsPage() {
  return <ProductsClient />;
}
