import React, { useState, useEffect, useCallback } from "react";
import { PrevButton, NextButton } from "./EmblaCarouselButtons";
import useEmblaCarousel from "embla-carousel-react";
import styles from "../style.module.css";
import Image from 'next/image';
import Box from "@mui/material/Box";

const EmblaCarousel = ({ item, slides, reload, setReload }) => {
  const [cartItems, setCartItems] = useState([]);
  const [incDec, setIncDec] = useState({});
  const [cartTotal, setCartTotal] = useState(0);
  const [cartLength, setCartLength] = useState(0);

  const [viewportRef, embla] = useEmblaCarousel({
    dragFree: true,
    containScroll: "trimSnaps",
    loop: false
  });

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);

  // Управление каруселью
  const scrollPrev = useCallback(() => embla && embla.scrollPrev(), [embla]);
  const scrollNext = useCallback(() => embla && embla.scrollNext(), [embla]);

  const onSelect = useCallback(() => {
    if (!embla) return;
    setPrevBtnEnabled(embla.canScrollPrev());
    setNextBtnEnabled(embla.canScrollNext());
  }, [embla]);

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

  // Функции для работы с корзиной
  const handleAddToCart = (el) => {
    const newIncDec = { ...incDec };
    const newCartItems = [...cartItems];

    if (!newCartItems.some(item => item.id === el.id)) {
      newCartItems.push(el);
      newIncDec[el.id] = 1;
    } else {
      newIncDec[el.id] = (newIncDec[el.id] || 0) + 1;
    }

    setCartItems(newCartItems);
    setIncDec(newIncDec);
    setCartTotal(prev => prev + el.price);
    setCartLength(prev => prev + 1);
    setReload(reload + 1);
  };

  const handleRemoveFromCart = (el) => {
    const newIncDec = { ...incDec };
    const newCartItems = [...cartItems];

    if (newIncDec[el.id] > 0) {
      newIncDec[el.id] -= 1;
      setCartTotal(prev => prev - el.price);
      setCartLength(prev => prev - 1);

      if (newIncDec[el.id] === 0) {
        delete newIncDec[el.id];
        setCartItems(newCartItems.filter(item => item.id !== el.id));
      }
    }

    setIncDec(newIncDec);
    setReload(reload + 1);
  };

  const showCartLength = (id) => incDec[id] || 0;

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
                    unoptimized={true} // Добавьте это, если изображения с локального сервера
                  />
                </div>
                <p className={styles.text}>{el.name}</p>
                <div className={styles.div} style={{ display: "flex", justifyContent: "space-between" }}>
                  <div style={{ marginRight: "115px" }}>
                    <p className={styles.weight}>{el.weight}{el.unit}</p>
                    <p className={styles.price}>{el.price}₽</p>
                  </div>
                  <div className={styles.btn__container}>
                    <button
                      className={incDec[el.id] > 0 ? styles.btn : styles.none}
                      onClick={() => handleRemoveFromCart(el)}
                    >
                      -
                    </button>
                    <button
                      className={styles.btn}
                      onClick={() => handleAddToCart(el)}
                    >
                      {showCartLength(el.id) > 0 ? showCartLength(el.id) : "+"}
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