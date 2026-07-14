import React from 'react';
import { Product } from '../types';
// @ts-ignore
import './ProductCard.css';

interface ProductCardProps {
    product: Product;
    onAddToCart?: (productId: string) => void;
}

export function ProductCard({ product, onAddToCart }: ProductCardProps) {
    const discount = product.originalPrice
        ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
        : 0;

    const badgeClass = product.badge
        ? `badge badge--${product.badge.toLowerCase().replace(/\s+/g, '-')}`
        : '';

    return (
        <div className="card">
            {/* Image area */}
            <div className="card__img">
                {product.badge && (
                    <div className={`badge ${badgeClass}`}>
                        {product.badge}
                    </div>
                )}
                {/* Placeholder */}
                <div className="card__img-placeholder">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <circle cx="8.5" cy="8.5" r="1.5" />
                        <path d="m21 15-5-5L5 21" />
                    </svg>
                    <span>Imagen</span>
                </div>
            </div>

            {/* Body */}
            <div className="card__body">
                <div className="card__category">{product.category}</div>

                <h3 className="card__name">{product.name}</h3>

                <p className="card__desc">{product.description}</p>

                {/* Features */}
                {product.features.length > 0 && (
                    <div className="card__features">
                        {product.features.slice(0, 2).map((feature, idx) => (
                            <span key={idx} className="feature-tag">
                                {feature}
                            </span>
                        ))}
                    </div>
                )}

                {/* Rating */}
                {/* <div className="card__rating">
                    <div className="stars">
                        {Array.from({ length: 5 }).map((_, i) => (
                            <svg
                                key={i}
                                className={`star ${i < Math.floor(product.rating) ? 'filled' : ''}`}
                                viewBox="0 0 24 24"
                                fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'}
                                stroke="currentColor"
                                strokeWidth="1.5"
                            >
                                <polygon points="12 2 15.09 10.26 23.77 10.26 17.73 16.5 19.85 24.76 12 19.2 4.15 24.76 6.27 16.5 0.23 10.26 8.91 10.26" />
                            </svg>
                        ))}
                    </div>
                    <span className="review-count">({product.reviewCount})</span>
                </div> */}

                {/* Price */}
                <div className="card__price">


                    <div className="price-info">
                        {product.originalPrice && (
                            <div className="price-original">
                                ${product.originalPrice.toLocaleString('es-AR')}


                            </div>

                        )}

                        {discount > 0 && <div className="discount-badge">-{discount}%</div>}

                    </div>

                    <div className="price-cta">
                        <div className="price-main">${product.price.toLocaleString('es-AR')}</div>
                        {/* CTA */}
                        <button
                            className="card__btn"
                            onClick={() => onAddToCart?.(product.id)}
                        >
                            Agregar
                        </button>
                    </div>





                </div>



                {/* Sizes */}
                {/* <div className="card__sizes">
          <div className="sizes-label">Disponible en {product.sizes.length} medidas</div>
          <div className="sizes-list">
            {product.sizes.map(size => (
              <span key={size} className="size-tag">
                {size}
              </span>
            ))}
          </div>
        </div> */}


            </div>
        </div>
    );
}
