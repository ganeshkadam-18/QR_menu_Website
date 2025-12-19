
import { X, Minus, Plus, ShoppingBag, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { CartItem } from '@/hooks/useCart';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  totalPrice: number;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

const CartSidebar = ({
  isOpen,
  onClose,
  cartItems,
  totalPrice,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartSidebarProps) => {
  const { toast } = useToast();

  const handleWhatsAppCheckout = () => {
    const orderId = `ORD${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date();
    const formattedDate = format(now, 'dd MMM yyyy, hh:mm a'); // e.g., 10 Dec 2025, 05:02 pm

    // Construct item list string
    const itemsList = cartItems
      .map((item, index) => {
        const itemTotal = item.price * item.quantity;
        return `${index + 1}. ${item.name}\n   Qty: ${item.quantity} × ₹${item.price} = ₹${itemTotal}`;
      })
      .join('\n\n');

    const subtotal = totalPrice;
    const delivery = 0; // Free
    const service = 0; // Free
    const totalAmount = subtotal + delivery + service;

    const message = `Grand Delight Restaurant
━━━━━━━━━━━━━━━━━━━━

Order Number: ${orderId}
Date & Time: ${formattedDate}
━━━━━━━━━━━━━━━━━━━━

ORDER DETAILS

${itemsList}

━━━━━━━━━━━━━━━━━━━━
Subtotal: ₹${subtotal}
Delivery Charges: ₹0 (Dine-in)
Service Charges: ₹0
━━━━━━━━━━━━━━━━━━━━
TOTAL AMOUNT: ₹${totalAmount}
━━━━━━━━━━━━━━━━━━━━

Thank you for your order! 🙏
Enjoy your meal! 🍽️`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/9322484356?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    toast({
      title: "Order Sent!",
      description: "Redirecting to WhatsApp to complete your order.",
    });
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 animate-fade-in"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-zinc-950 border-l border-zinc-800 z-50 flex flex-col animate-slide-in-right text-white">
        {/* Header */}
        <header className="flex items-center justify-between p-4 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-orange-500" />
            <h2 className="font-display text-xl font-semibold">Your Cart</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </header>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {cartItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-zinc-500">
              <ShoppingBag className="w-16 h-16 mb-4 opacity-50" />
              <p className="text-lg">Your cart is empty</p>
              <p className="text-sm">Add some delicious items!</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 p-4 bg-zinc-900/50 rounded-xl border border-zinc-800 animate-scale-in"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />

                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-lg leading-tight">{item.name}</h3>
                    <p className="text-zinc-400 text-sm mt-1">₹{item.price} each</p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Quantity Controls */}
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>

                      <span className="w-4 text-center font-semibold text-lg">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-zinc-800 hover:bg-zinc-700 rounded-lg transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Remove Btn */}
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-xs text-zinc-500 hover:text-red-400 px-3 py-1.5 rounded-md border border-zinc-800 hover:border-red-900/30 transition-all ml-auto"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <div className="flex flex-col justify-end">
                  <span className="font-bold text-xl text-orange-500">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="bg-zinc-900 border-t border-zinc-800 p-6 space-y-6">

            {/* Breakdown */}
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-zinc-300">
                <span>Subtotal</span>
                <span className="font-semibold">₹{totalPrice}</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Delivery Charges</span>
                <span className="font-semibold text-zinc-400">FREE (Dine-in)</span>
              </div>
              <div className="flex justify-between text-zinc-300">
                <span>Service Charges</span>
                <span className="font-semibold uppercase">Free</span>
              </div>
              <div className="my-2 h-px bg-orange-500/20" />
              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-orange-500">Total</span>
                <span className="text-xl font-bold text-orange-500">₹{totalPrice}</span>
              </div>
            </div>

            {/* WhatsApp Checkout Button */}
            <Button
              onClick={handleWhatsAppCheckout}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-6 text-lg rounded-xl shadow-lg shadow-orange-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 uppercase tracking-wide"
            >
              Checkout via WhatsApp
            </Button>
          </div>
        )}
      </aside>
    </>
  );
};

export default CartSidebar;

