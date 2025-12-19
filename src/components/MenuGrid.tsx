import { useMemo } from 'react';
import { MenuItem, Category, menuItems } from '@/data/menuData';
import MenuItemCard from './MenuItemCard';

interface MenuGridProps {
  activeCategory: Category;
  onAddToCart: (item: MenuItem) => void;
}

const MenuGrid = ({ activeCategory, onAddToCart }: MenuGridProps) => {
  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return menuItems;
    return menuItems.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="px-4 pb-24">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
        {filteredItems.map((item, index) => (
          <div
            key={item.id}
            className="animate-scale-in"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <MenuItemCard item={item} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>
    </main>
  );
};

export default MenuGrid;
