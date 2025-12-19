import { Category } from '@/data/menuData';

interface CategoryFilterProps {
  activeCategory: Category;
  onCategoryChange: (category: Category) => void;
}

const categories: { id: Category; label: string; icon: string }[] = [
  { id: 'all', label: 'ALL ITEMS', icon: '' },
  { id: 'veg', label: 'VEG', icon: '🥬' },
  { id: 'nonveg', label: 'NON-VEG', icon: '🍗' },
  { id: 'drinks', label: 'DRINKS', icon: '🥤' },
];

const CategoryFilter = ({ activeCategory, onCategoryChange }: CategoryFilterProps) => {
  return (
    <nav className="flex flex-wrap justify-center gap-3 px-4 py-6">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategoryChange(category.id)}
          className={`category-pill ${
            activeCategory === category.id
              ? 'category-pill-active'
              : 'category-pill-inactive'
          }`}
        >
          {category.icon && <span className="mr-1">{category.icon}</span>}
          {category.label}
        </button>
      ))}
    </nav>
  );
};

export default CategoryFilter;
