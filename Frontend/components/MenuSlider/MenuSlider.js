import { useEffect, useState } from "react";
import { Container } from "@mui/material";
import EmblaCarousel from "./EmblaCarusel/EmblaCarusel";

export const MenuSlider = ({ item, reload, setReload, dishes }) => {
  const [filteredDishes, setFilteredDishes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Фильтрация блюд при изменении категории или списка блюд
  useEffect(() => {
    if (dishes && dishes.length > 0 && item) {
      const filtered = dishes.filter((dish) => {
        return dish.category.id === item && dish.category.name !== 'Наборы';
      });
      setFilteredDishes(filtered);
      setIsLoading(false);
    }
  }, [item, dishes]);

  if (isLoading) {
    return <Container sx={{ padding: 0, textAlign: 'center', py: 4 }}>Загрузка меню...</Container>;
  }

  if (filteredDishes.length === 0) {
    return <Container sx={{ padding: 0, textAlign: 'center', py: 4 }}>Нет блюд в этой категории</Container>;
  }

  return (
    <Container sx={{ padding: 0 }}>
      <EmblaCarousel
        item={item}
        slides={filteredDishes}
        reload={reload}
        setReload={setReload}
      />
    </Container>
  );
};