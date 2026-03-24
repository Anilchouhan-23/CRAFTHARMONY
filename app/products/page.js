import dynamic from 'next/dynamic';

const ProductsClient = dynamic(() => import('@/components/ProductsClient'), {
  ssr: false,
});

export const metadata = {
  title: 'Shop CraftHarmony',
  description: 'Browse luxury handmade decor, pottery, textiles, and wall art curated by CraftHarmony.',
};

export default function ProductsPage() {
  return <ProductsClient />;
}
