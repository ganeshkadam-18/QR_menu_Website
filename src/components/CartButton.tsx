import { ShoppingCart } from 'lucide-react';

interface CartButtonProps {
  totalItems: number;
  onClick: () => void;
}

const CartButton = ({ totalItems, onClick }: CartButtonProps) => {
  if (totalItems === 0) return null;

  return (
    <button
      onClick={onClick}
      className="cart-button animate-scale-in"
      aria-label={`View cart with ${totalItems} items`}
    >
      <ShoppingCart className="w-6 h-6" />
      
      {/* Badge */}
      <span className="absolute -top-1 -right-1 bg-destructive text-destructive-foreground text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-subtle">
        {totalItems > 9 ? '9+' : totalItems}
      </span>
    </button>
  );
};

export default CartButton;
