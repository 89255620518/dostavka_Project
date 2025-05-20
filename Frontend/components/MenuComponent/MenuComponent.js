import { useEffect, useState, useCallback } from "react";
import styles from "./style.module.css";
import { Container } from "@mui/material";
import Box from "@mui/material/Box";
import { MenuSlider } from "../MenuSlider/MenuSlider";
import Link from "next/link";
import appService from "../../api/apiNode.js";
import Slider from "../MenuSlider/MobileSwiper/MobileSwiper";

export const MenuComponent = () => {
  const [item, setItem] = useState(null);
  const [reload, setReload] = useState(0);
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Мемоизированные функции для загрузки данных
  const getDishes = useCallback(async () => {
    try {
      const dishesData = await appService.getProducts();
      setDishes(dishesData.products || []);
    } catch (err) {
      console.error("Failed to fetch dishes:", err);
    }
  }, []);

  const getCategories = useCallback(async () => {
    try {
      const categoriesData = await appService.getCategories();
      setCategories(categoriesData.categories || []);
      setIsLoading(false);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
      setIsLoading(false);
    }
  }, []);

  // Определение категории с максимальным количеством блюд
  const determineMainCategory = useCallback(() => {
    if (dishes.length > 0) {
      const categoryCounts = dishes.reduce((acc, dish) => {
        const catId = dish.category.id;
        acc[catId] = (acc[catId] || 0) + 1;
        return acc;
      }, {});

      const maxCount = Math.max(...Object.values(categoryCounts));
      const mainCategoryId = Object.keys(categoryCounts).find(
        (key) => categoryCounts[key] === maxCount
      );

      if (item === null) {
        setItem(Number(mainCategoryId));
      }
    }
  }, [dishes, item]);

  // Эффекты для загрузки данных
  useEffect(() => {
    const initData = async () => {
      setIsLoading(true);
      await getDishes();
      await getCategories();
    };
    initData();
  }, [getDishes, getCategories]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setReload((r) => r + 1);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    determineMainCategory();
  }, [reload, determineMainCategory]);

  const handleItem = (id) => {
    setItem(id);
  };

  if (isLoading) {
    return <Box>Loading...</Box>;
  }

  return (
    <Container>
      <Box className={styles.box}>
        <Box className={styles.box__title}>
          <div className={styles.border} />
          <h2 className={styles.title}>Наше меню</h2>
          <div className={styles.border} />
        </Box>
        <p className={styles.text}>
          Выбирайте понравившиеся блюда и добавляйте их в корзину
        </p>
      </Box>

      <Box sx={{ width: "100%", margin: "36px auto 39px auto", textAlign: "center" }}>
        <Link href="/nabor" className={styles.btn_link}>
          <span className={styles.btn_link}>Перейти в наборы</span>
        </Link>
      </Box>

      <Box
        className={styles.box__links}
        sx={{ display: { xs: "none", md: "flex" } }}
      >
        {categories
          .filter((el) => el.name !== "Наборы")
          .map((el) => (
            <button
              key={el.id}
              className={styles.btn}
              type="button"
              onClick={() => handleItem(el.id)}
            >
              {el.name}
            </button>
          ))}
      </Box>

      <Box sx={{ display: { xs: "flex", md: "none" } }}>
        <Slider links={categories} handleItem={handleItem} />
      </Box>

      <Box className={styles.box__slider}>
        {item !== null && (
          <MenuSlider
            item={item}
            reload={reload}
            setReload={setReload}
            dishes={dishes}
          />
        )}
      </Box>
    </Container>
  );
};