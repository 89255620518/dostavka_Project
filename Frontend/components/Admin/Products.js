import { useState, useEffect } from "react";
import {
  Box,
  Select,
  Button,
  MenuItem,
  Typography,
  Divider,
  CircularProgress
} from "@mui/material";
import {
  ArrowDropDown as ArrowDropDownIcon,
  ArrowDropUp as ArrowDropUpIcon
} from "@mui/icons-material";
import Product from "./Product";
import ProductAdd from "./ProductAdd";
import appService from "../../api/apiNode";

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [reloadTrigger, setReloadTrigger] = useState(0);
  const [showAddForm, setShowAddForm] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const [productsResponse, categoriesResponse] = await Promise.all([
          appService.getProducts(),
          appService.getCategories()
        ]);

        setProducts(productsResponse.products || []);
        setCategories(categoriesResponse.categories || []);
        setError(null);
      } catch (err) {
        console.error("Ошибка загрузки данных:", err);
        setError(err.message || "Произошла ошибка при загрузке данных");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [reloadTrigger]);

  // Создаем структуру для всех категорий, включая пустые
  const createCategoryGroups = () => {
    const groups = {};

    // 1. Сначала создаем группы для всех категорий
    categories.forEach(category => {
      groups[category.id] = {
        category,
        products: []
      };
    });

    // 2. Добавляем товары в соответствующие категории
    products.forEach(product => {
      const categoryId = product.category?.id || 'uncategorized';
      if (!groups[categoryId]) {
        groups[categoryId] = {
          category: product.category || { id: 'uncategorized', name: 'Без категории' },
          products: []
        };
      }
      groups[categoryId].products.push(product);
    });

    // 3. Добавляем группу для товаров без категории, если такие есть
    const uncategorizedProducts = products.filter(p => !p.category);
    if (uncategorizedProducts.length > 0 && !groups.uncategorized) {
      groups.uncategorized = {
        category: { id: 'uncategorized', name: 'Без категории' },
        products: uncategorizedProducts
      };
    }

    return groups;
  };

  const groupedProducts = createCategoryGroups();

  // Фильтрация по выбранной категории
  const filteredGroups = selectedCategory
    ? { [selectedCategory]: groupedProducts[selectedCategory] }
    : groupedProducts;

  const handleCategoryFilter = (event) => {
    setSelectedCategory(event.target.value);
  };

  const resetFilter = () => {
    setSelectedCategory("");
  };

  if (loading) return (
    <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
      <CircularProgress />
    </Box>
  );

  if (error) return (
    <Box sx={{ p: 3, color: 'error.main' }}>
      <Typography>{error}</Typography>
    </Box>
  );

  console.log(products, 'prod')

  return (
    <Box sx={{ p: 3 }}>
      {/* Панель управления */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        mb: 3,
        gap: 2,
        flexWrap: 'wrap'
      }}>
        <Button
          endIcon={showAddForm ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
          variant="outlined"
          onClick={() => {
            setShowAddForm(!showAddForm);
            setShowFilter(false);
          }}
        >
          Добавить товар
        </Button>

        <Button
          endIcon={showFilter ? <ArrowDropUpIcon /> : <ArrowDropDownIcon />}
          variant="outlined"
          onClick={() => {
            setShowFilter(!showFilter);
            setShowAddForm(false);
          }}
        >
          Фильтр по категории
        </Button>

        {showFilter && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Select
              onChange={handleCategoryFilter}
              sx={{ minWidth: 200 }}
              value={selectedCategory}
              displayEmpty
            >
              <MenuItem value="">
                <em>Все категории</em>
              </MenuItem>
              {categories.map((category) => (
                <MenuItem key={category.id} value={category.id}>
                  {category.name}
                </MenuItem>
              ))}
            </Select>

            {selectedCategory && (
              <Button
                onClick={resetFilter}
                variant="outlined"
              >
                Сбросить
              </Button>
            )}
          </Box>
        )}
      </Box>

      {/* Форма добавления товара */}
      {showAddForm && (
        <ProductAdd
          categories={categories}
          onSuccess={() => {
            setShowAddForm(false);
            setReloadTrigger(prev => prev + 1);
          }}
        />
      )}

      {/* Список товаров по категориям */}
      {Object.entries(filteredGroups).map(([categoryId, group]) => (
        <Box key={categoryId} sx={{ mb: 4 }}>
          {/* Заголовок категории */}
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              fontWeight: 'bold',
              color: 'primary.main',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            {group.category.name}
            <Typography
              variant="body2"
              sx={{
                ml: 1,
                color: 'text.secondary'
              }}
            >
              ({group.products.length} товаров)
            </Typography>
          </Typography>

          <Divider sx={{ mb: 2 }} />

          {/* Список товаров или сообщение об отсутствии */}
          {group.products.length > 0 ? (
            <Box sx={{
              display: 'flex',
              flexDirection: 'column',
              flexWrap: 'wrap',
              gap: 3
            }}>
              {group.products.map((product) => (
                <Product
                  key={product.id}
                  product={product}
                  onUpdate={() => setReloadTrigger(prev => prev + 1)}
                />
              ))}
            </Box>
          ) : (
            <Box sx={{
              p: 3,
              backgroundColor: 'action.hover',
              borderRadius: 1,
              textAlign: 'center'
            }}>
              <Typography variant="body1" color="text.secondary">
                В этой категории нет товаров
              </Typography>
            </Box>
          )}
        </Box>
      ))}
    </Box>
  );
}

export default Products;