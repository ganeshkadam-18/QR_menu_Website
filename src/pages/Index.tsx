import { useState } from 'react';
import { Category } from '@/data/menuData';
import { useCart } from '@/hooks/useCart';
import HeroSection from '@/components/HeroSection';
import CategoryFilter from '@/components/CategoryFilter';
import MenuGrid from '@/components/MenuGrid';
import CartButton from '@/components/CartButton';
import CartSidebar from '@/components/CartSidebar';
import { useToast } from '@/hooks/use-toast';
import { Helmet } from 'react-helmet';

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const { toast } = useToast();
  
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  } = useCart();

  const handleAddToCart = (item: { id: string; name: string; description: string; price: number; image: string; category: 'veg' | 'nonveg' | 'drinks' }) => {
    addToCart(item);
    toast({
      title: "Added to cart! 🛒",
      description: `${item.name} has been added to your cart.`,
    });
  };

  return (
    <>
      <Helmet>
        <title>Grand Delight - QR Menu</title>
        <meta name="description" content="Order delicious Indian cuisine from Grand Delight Restaurant. Browse our menu of veg, non-veg dishes and refreshing drinks. Serving excellence since 1995." />
      </Helmet>

      <div className="min-h-screen bg-background">
        <HeroSection />
        
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
        
        <MenuGrid
          activeCategory={activeCategory}
          onAddToCart={handleAddToCart}
        />

        <CartButton
          totalItems={totalItems}
          onClick={() => setIsCartOpen(true)}
        />

        <CartSidebar
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          cartItems={cartItems}
          totalPrice={totalPrice}
          onUpdateQuantity={updateQuantity}
          onRemoveItem={removeFromCart}
          onClearCart={clearCart}
        />
      </div>
    </>
  );
};

export default Index;
