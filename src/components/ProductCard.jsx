const ProductCard = ({ product }) => {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-64 object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-lg font-bold">{product.name}</h3>
        <p className="mt-1 text-gray-600">${product.price}</p>
        <button className="mt-auto px-4 py-2 bg-yellow-400 text-black font-bold rounded-lg hover:bg-yellow-500">
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
