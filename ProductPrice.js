// ProductPrice.js
import React from 'react';

function ProductPrice() {
  function calculateDiscount(price, discountPercent) {
    return price - (price * discountPercent) / 100;
  }

  const discountedPrice = calculateDiscount(500, 10);

  return <h3>After the discount = {discountedPrice}</h3>;
}

export default ProductPrice;
