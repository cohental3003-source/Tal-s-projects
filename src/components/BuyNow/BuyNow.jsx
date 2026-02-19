import { useState } from 'react';
import styles from './BuyNow.module.css';

export default function BuyNow({
  productName = 'Product Name',
  price = 99.99,
  originalPrice = null,
  rating = 4.5,
  reviewCount = 128,
  image = null,
  onBuyNow = null,
  onAddToCart = null,
}) {
  const [quantity, setQuantity] = useState(1);

  const discount = originalPrice
    ? Math.round((1 - price / originalPrice) * 100)
    : null;

  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));
  const handleIncrement = () => setQuantity((q) => q + 1);

  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;

  return (
    <div className={styles.card}>
      {image && (
        <div className={styles.imageWrapper}>
          <img src={image} alt={productName} className={styles.image} />
          {discount !== null && (
            <span className={styles.imageBadge}>-{discount}%</span>
          )}
        </div>
      )}

      <div className={styles.body}>
        <h2 className={styles.productName}>{productName}</h2>

        <div className={styles.ratingRow}>
          <span className={styles.stars}>
            {Array.from({ length: 5 }, (_, i) => {
              if (i < fullStars) return <span key={i} className={styles.starFull}>★</span>;
              if (i === fullStars && hasHalfStar) return <span key={i} className={styles.starHalf}>★</span>;
              return <span key={i} className={styles.starEmpty}>★</span>;
            })}
          </span>
          <span className={styles.ratingValue}>{rating.toFixed(1)}</span>
          <span className={styles.reviewCount}>({reviewCount} reviews)</span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>
            ${price.toFixed(2)}
          </span>
          {originalPrice && (
            <>
              <span className={styles.originalPrice}>
                ${originalPrice.toFixed(2)}
              </span>
              <span className={styles.discountBadge}>Save {discount}%</span>
            </>
          )}
        </div>

        <div className={styles.divider} />

        <div className={styles.quantityRow}>
          <span className={styles.quantityLabel}>Quantity</span>
          <div className={styles.quantityControl}>
            <button
              className={styles.quantityBtn}
              onClick={handleDecrement}
              aria-label="Decrease quantity"
              disabled={quantity <= 1}
            >
              −
            </button>
            <span className={styles.quantityValue}>{quantity}</span>
            <button
              className={styles.quantityBtn}
              onClick={handleIncrement}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.buyNowBtn}
            onClick={() => onBuyNow?.({ quantity, price, productName })}
          >
            Buy Now
          </button>
          <button
            className={styles.addToCartBtn}
            onClick={() => onAddToCart?.({ quantity, price, productName })}
          >
            Add to Cart
          </button>
        </div>

        <p className={styles.secureNote}>
          🔒 Secure checkout · Free returns · Ships in 1–3 days
        </p>
      </div>
    </div>
  );
}
