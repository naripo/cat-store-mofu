import { HeartIcon, ShoppingCartIcon } from '@phosphor-icons/react';

import { cn } from '@/lib/utils';

import { Button } from './Button';

type ProductCardProps = {
  name: string;
  description: string;
  price: number;
  imageSrc: string;
  imageAlt?: string;
  isFavorited?: boolean;
  onFavoriteToggle?: () => void;
  onAddToCart?: () => void;
  className?: string;
};

export const ProductCard = ({
  name,
  description,
  price,
  imageSrc,
  imageAlt,
  isFavorited = false,
  onFavoriteToggle,
  onAddToCart,
  className,
}: ProductCardProps) => {
  return (
    <div className={cn('rounded-radius-16 bg-white shadow-md overflow-hidden', className)}>
      <div className="relative">
        <img
          src={imageSrc}
          alt={imageAlt ?? name}
          className="w-full h-48 object-cover rounded-t-radius-16"
        />
        <button
          onClick={onFavoriteToggle}
          aria-label={isFavorited ? 'お気に入りを解除' : 'お気に入りに追加'}
          className="absolute top-space-12 right-space-12 bg-white rounded-full p-space-8 shadow-sm hover:opacity-80 transition-opacity"
        >
          <HeartIcon
            size={20}
            weight={isFavorited ? 'fill' : 'regular'}
            className={isFavorited ? 'text-brand-primary' : 'text-text-main'}
          />
        </button>
      </div>

      <div className="p-space-16 flex flex-col gap-space-8">
        <h4 className="text-h4 text-text-main">{name}</h4>
        <p className="text-body-sm text-text-main/70">{description}</p>
        <p className="text-h4 text-brand-primary">¥{price.toLocaleString()}</p>
        <Button icon={ShoppingCartIcon} size="sm" onClick={onAddToCart} className="w-full justify-center">
          カートに入れる
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;
