"use client";

import { ArrowLeft, ArrowRight, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import {
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import {
  PRODUCT_CATEGORIES,
  PRODUCT_CATALOG,
  type CatalogProduct,
} from "@/data/factoryData";
import styles from "@/styles/home.module.css";

function ProductCard({ product }: { product: CatalogProduct }) {
  const [activeVariantId, setActiveVariantId] = useState(
    product.variants[0].id,
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const activeVariant =
    product.variants.find((variant) => variant.id === activeVariantId) ??
    product.variants[0];
  const slideCount = activeVariant.images.length;

  function showSlide(nextIndex: number) {
    setActiveSlide((nextIndex + slideCount) % slideCount);
  }

  function handleTouchStart(event: TouchEvent<HTMLDivElement>) {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  }

  function handleTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;

    if (startX === null || endX === undefined || slideCount < 2) return;

    const swipeDistance = endX - startX;
    if (Math.abs(swipeDistance) < 40) return;

    showSlide(activeSlide + (swipeDistance < 0 ? 1 : -1));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(activeSlide + 1);
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(activeSlide - 1);
    }
  }

  return (
    <article className={styles.catalogCard}>
      <div
        className={styles.productImageStage}
        role="group"
        aria-label={`${product.name}, galeri foto`}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        tabIndex={0}
      >
        <Image
          key={`${activeVariant.id}-${activeSlide}`}
          src={activeVariant.images[activeSlide]}
          alt={`${product.name}, warna ${activeVariant.color}, foto ${activeSlide + 1}`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className={styles.catalogImage}
        />
        <span className={styles.categoryBadge}>{product.category}</span>

        {slideCount > 1 && (
          <>
            <button
              type="button"
              className={`${styles.sliderArrow} ${styles.sliderArrowLeft}`}
              onClick={() => showSlide(activeSlide - 1)}
              aria-label={`Foto sebelumnya: ${product.name}`}
            >
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={`${styles.sliderArrow} ${styles.sliderArrowRight}`}
              onClick={() => showSlide(activeSlide + 1)}
              aria-label={`Foto berikutnya: ${product.name}`}
            >
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className={styles.sliderDots} aria-label="Pilih foto">
        {activeVariant.images.map((image, index) => (
          <button
            key={image}
            type="button"
            className={`${styles.sliderDot} ${
              activeSlide === index ? styles.sliderDotActive : ""
            }`}
            onClick={() => setActiveSlide(index)}
            aria-label={`Tampilkan foto ${index + 1} dari ${product.name}`}
            aria-pressed={activeSlide === index}
          />
        ))}
      </div>

      <div className={styles.catalogCardBody}>
        <div className={styles.variantRow}>
          <span className={styles.variantLabel}>
            Warna: <strong>{activeVariant.color}</strong>
          </span>
          <div className={styles.variantSwatches} aria-label="Pilih warna">
            {product.variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                className={`${styles.colorSwatch} ${
                  variant.color === "Cokelat"
                    ? styles.colorSwatchBrown
                    : styles.colorSwatchBlack
                } ${
                  activeVariantId === variant.id ? styles.colorSwatchActive : ""
                }`}
                onClick={() => {
                  setActiveVariantId(variant.id);
                  setActiveSlide(0);
                }}
                aria-label={`Pilih warna ${variant.color}`}
                aria-pressed={activeVariantId === variant.id}
                title={variant.color}
              />
            ))}
          </div>
        </div>

        <h3 className={styles.catalogProductName}>{product.name}</h3>
        <p className={styles.catalogProductDescription}>{product.description}</p>

        <ul className={styles.productHighlights}>
          {product.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <Link href="#order" className={styles.productAction}>
          Pesan Sekarang
          <ShoppingBag size={15} aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof PRODUCT_CATEGORIES)[number]>("Semua");
  const filteredProducts =
    activeCategory === "Semua"
      ? PRODUCT_CATALOG
      : PRODUCT_CATALOG.filter(
          (product) => product.category === activeCategory,
        );

  return (
    <div id="katalog" className={styles.catalog}>
      <div className={styles.catalogToolbar}>
        <div
          className={styles.categoryFilters}
          role="group"
          aria-label="Filter kategori produk"
        >
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`${styles.categoryFilter} ${
                activeCategory === category ? styles.categoryFilterActive : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
        <p className={styles.catalogCount} aria-live="polite">
          {filteredProducts.length} produk
        </p>
      </div>

      <div
        key={activeCategory}
        className={styles.catalogGrid}
        aria-label={`Produk kategori ${activeCategory}`}
      >
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
