import React, { useState, useEffect, useCallback } from "react";
import { PrevButton, NextButton } from "./EmblaCarouselButtons";
import useEmblaCarousel from "embla-carousel-react";
import styles from "../style.module.css";
import Image from 'next/image';
import Box from "@mui/material/Box";
import appService from "../../../api/apiNode.js";


const EmblaCarousel = ({ item, slides, reload, setReload }) => {
  const [viewportRef, embla] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
    loop: false
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [quantities, setQuantities] = useState({});
  const [isLoading, setIsLoading] = useState({});
  const [accessToken, setAccessToken] = useState(null);

  // Управление каруселью
  const scrollPrev = useCallback(() => embla && embla.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla && embla.scrollNext(), [embla]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setPrevBtnEnabled(embla.canScrollPrev());
    setNextBtnEnabled(embla.canScrollNext());
  }, [embla]);

  // Загрузка данных корзины при монтировании
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('accessToken');
      setAccessToken(token);

    
      if (token) {
        const fetchCart = async () => {
          try {
            const cart = await appService.getCart();
            const quantitiesMap = {};

            cart.items.forEach((item) => {
              quantitiesMap[item.productId] = item.quantity;
            });

            setQuantities(quantitiesMap);
          } catch (error) {
            console.error("Ошибка при загрузке корзины:", error);
          }
        };

        fetchCart();
      }
    }
  }, [reload]);

  // Эффекты для карусели
  useEffect(() => {
    if (!embla) return;
    embla.on("select", onSelect);
    onSelect();
    return () => embla.off("select", onSelect);
  }, [embla, onSelect]);

  useEffect(() => {
    if (embla) {
      embla.scrollTo(0);
    }
  }, [item, embla]);

  // Обработчик добавления в корзину
  const handleAddToCart = async (productId) => {
    try {
      setIsLoading(prev => ({ ...prev, [productId]: true }));
      await appService.addToCart(productId);
      setQuantities(prev => ({
        ...prev,
        [productId]: (prev[productId] || 0) + 1
      }));
      setReload(reload + 1);
    } catch (error) {
      console.error("Ошибка при добавлении в корзину:", error);
    } finally {
      setIsLoading(prev => ({ ...prev, [productId]: false }));
    }
  };

  // Обработчик удаления из корзины
  const handleRemoveFromCart = async (productId) => {
    try {
      setIsLoading(prev => ({ ...prev, [productId]: true }));

      const currentQuantity = quantities[productId] || 0;
      if (currentQuantity <= 1) {
        await appService.removeFromCart(productId);
        setQuantities(prev => {
          const newQuantities = { ...prev };
          delete newQuantities[productId];
          return newQuantities;
        });
      } else {
        await appService.updateCartItem(productId, currentQuantity - 1);
        setQuantities(prev => ({
          ...prev,
          [productId]: currentQuantity - 1
        }));
      }

      setReload(reload + 1);
    } catch (error) {
      console.error("Ошибка при удалении из корзины:", error);
    } finally {
      setIsLoading(prev => ({ ...prev, [productId]: false }));
    }
  };

  return (
    <div className={styles.embla}>
      <div className={styles.embla__viewport} ref={viewportRef}>
        <div className={styles.embla__container}>
          {slides.map((el) => (
            <div className={styles.embla__slide} key={el.id}>
              <div className={styles.embla__slide__inner}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={el.imageUrl}
                    alt={el.name}
                    width={200}
                    height={200}
                    className={styles.embla__slide__img}
                    unoptimized={true}
                  />
                </div>
                <p className={styles.text}>{el.name}</p>
                <div className={styles.div} style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ marginRight: "115px" }}>
                    <p className={styles.weight}>{el.weight}{el.unit}</p>
                    <p className={styles.price}>{el.price}₽</p>
                  </div>
                  <div className={styles.btn__container}>
                    {quantities[el.id] > 0 && (
                      <button
                        className={styles.btn}
                        onClick={() => handleRemoveFromCart(el.id)}
                        disabled={isLoading[el.id]}
                      >
                        -
                      </button>
                    )}
                    <button
                      className={styles.btn}
                      onClick={() => handleAddToCart(el.id)}
                      disabled={isLoading[el.id]}
                    >
                      {quantities[el.id] > 0 ? quantities[el.id] : "+"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <PrevButton onClick={scrollPrev} enabled={prevBtnEnabled} />
      <NextButton onClick={scrollNext} enabled={nextBtnEnabled} />
    </div>
  );
};

export default EmblaCarousel;