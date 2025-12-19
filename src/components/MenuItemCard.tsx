import { MenuItem } from '@/data/menuData';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart: (item: MenuItem) => void;
}

const MenuItemCard = ({ item, onAddToCart }: MenuItemCardProps) => {
  const getCategoryBadge = () => {
    switch (item.category) {
      case 'veg':
        return <span className="badge-veg">🥬 Veg</span>;
      case 'nonveg':
        return <span className="badge-nonveg">🍗 Non-Veg</span>;
      case 'drinks':
        return <span className="badge-drink">🥤 Drink</span>;
    }
  };

  return (
    <article className="menu-card flex gap-4 p-4">
      {/* Food Image */}
      <div className="flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-lg"
          loading="lazy"
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <h3 className="font-display text-base md:text-lg font-semibold text-foreground truncate">
          {item.name}
        </h3>
        
        <div className="mt-1">
          {getCategoryBadge()}
        </div>
        
        <p className="mt-1 text-xs md:text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>

        {/* Price and Add to Cart */}
        <div className="mt-auto pt-2 flex items-center justify-between gap-2">
          <span className="text-lg md:text-xl font-bold text-primary">
            ₹{item.price}
          </span>
          
          <Button
            onClick={() => onAddToCart(item)}
            size="sm"
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-xs px-3 py-1 h-8 rounded-full transition-all hover:scale-105"
          >
            <Plus className="w-3 h-3 mr-1" />
            Add to Cart
          </Button>
        </div>
      </div>
    </article>
  );
};

export default MenuItemCard;
