import { FiShoppingCart, FiStar } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../stores/cartStore';
import type { Product } from '../../types/product';
import toast from 'react-hot-toast';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();

  const imgPlaceholder =
    'data:image/svg+xml;utf8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
        '<rect width="100%" height="100%" fill="#f3f4f6"/>' +
        '<circle cx="100" cy="70" r="50" fill="#d1d5db"/>' +
        '</svg>'
    );

    const handleAddToCart = (e: React.MouseEvent) => {
      e.preventDefault();
      addItem(product);
      toast.success("Đã thêm vào giỏ hàng");
    };
    

  return (
    <Link to={`/products/${product.id}`} className="block h-full">
      <div
        className="
          group w-full h-full
          bg-white dark:bg-slate-800
          rounded-xl p-5
          shadow-md hover:shadow-xl
          hover:scale-[1.02]
          transition-all duration-300
          flex flex-col items-start gap-4
          cursor-pointer
        "
      >
        {/* Image */}
        <div className="w-full flex items-center justify-center">
          <div className="w-28 h-28 rounded-full bg-gray-100 dark:bg-slate-700 flex items-center justify-center overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              onError={(e) =>
                ((e.currentTarget as HTMLImageElement).src = imgPlaceholder)
              }
              className="
                max-h-full max-w-full object-contain
                transition-transform duration-300
                group-hover:scale-110
              "
            />
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <FiStar
                key={i}
                size={16}
                className={
                  i < Math.floor(product.rating.rate)
                    ? 'text-yellow-400 fill-current'
                    : 'text-gray-300'
                }
              />
            ))}
          </div>
          <span className="text-sm text-gray-500">
            ({product.rating.count})
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>

        {/* Category */}
        <span className="text-sm text-blue-600 font-medium">
          {product.category}
        </span>

        {/* Description */}
        <p className="text-sm text-gray-500 dark:text-gray-300 line-clamp-3">
          {product.description}
        </p>

        {/* Price & Actions */}
        <div className="w-full flex items-center justify-between mt-2">
          <span className="text-xl font-bold text-blue-600">
            ${product.price}
          </span>

          <div className="flex items-center gap-2">
            <span className="px-3 py-1 border border-gray-200 dark:border-slate-600 rounded-md text-sm text-gray-700 dark:text-gray-300">
              Xem
            </span>

            <button
              onClick={handleAddToCart}
              className="
                w-10 h-10 rounded-full
                bg-blue-600 hover:bg-blue-700
                text-white flex items-center justify-center
                shadow-md transition
              "
              aria-label={`Thêm ${product.title} vào giỏ`}
            >
              <FiShoppingCart size={18} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
