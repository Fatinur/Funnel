import ProductCard from './ProductCard';

const products = [
  { id: 1, name: '', price: 79, image: '/images/jacket.jpg' },
  { id: 2, name: 'Casual Hoodie', price: 49, image: '/images/hoodie.jpg' },
  { id: 3, name: 'Denim Jeans', price: 59, image: '/images/jeans.jpg' },
 
  // Add more products as needed
];

const ProductGrid = () => {
  return (
    <section className="bg-gray-100 px-6 py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Our Products</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
