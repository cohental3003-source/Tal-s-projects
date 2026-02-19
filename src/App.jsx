import BuyNow from './components/BuyNow';

export default function App() {
  const handleBuyNow = ({ quantity, price, productName }) => {
    alert(`Buying ${quantity}× "${productName}" for $${(price * quantity).toFixed(2)}`);
  };

  const handleAddToCart = ({ quantity, productName }) => {
    alert(`Added ${quantity}× "${productName}" to cart!`);
  };

  return (
    <div style={{ padding: '40px 16px', display: 'flex', justifyContent: 'center' }}>
      <BuyNow
        productName="Wireless Noise-Cancelling Headphones"
        price={79.99}
        originalPrice={129.99}
        rating={4.5}
        reviewCount={2340}
        onBuyNow={handleBuyNow}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
