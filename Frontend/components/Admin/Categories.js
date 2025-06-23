import { useState, useEffect, useCallback } from "react";
import {
  TextField,
  Box,
  Button,
  CircularProgress,
  Alert,
  Snackbar,
  Typography
} from "@mui/material";
import { useRouter } from "next/router";
import appService from "../../api/apiNode";
import Category from "./Category";

function Categories() {
  const router = useRouter();
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState({
    list: true,
    create: false
  });
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    description: ""
  });
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success"
  });

   const handleError = useCallback((error, defaultMessage) => {
    const errorMessage = error.message || defaultMessage;
    setError(errorMessage);
    showSnackbar(errorMessage, "error");

    if (error.response?.status === 401) {
      setTimeout(() => router.push('/login'), 2000);
    }
  }, [router]);

  // Загрузка категорий
  useEffect(() => {
    const loadCategories = async () => {
      try {
        const response = await appService.getCategories();
        const productsResponse = await appService.getProducts();
        setProducts(productsResponse.products || []);
        setCategories(response.categories || []);
      } catch (err) {
        handleError(err, "Ошибка загрузки категорий");
      } finally {
        setLoading(prev => ({ ...prev, list: false }));
      }
    };

    loadCategories();
  }, [handleError]);


  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar(prev => ({ ...prev, open: false }));
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Добавление новой категории
  const handleAddCategory = async () => {
    if (!formData.name.trim()) {
      showSnackbar("Введите имя категории", "warning");
      return;
    }
    if (!formData.description.trim()) {
      showSnackbar("Введите описание категории", "warning");
      return;
    }

    try {
      setLoading(prev => ({ ...prev, create: true }));

      const response = await appService.createCategory(formData);

      if (response.success) {
        const updatedResponse = await appService.getCategories();
        setCategories(updatedResponse.categories || []);

        // Добавьте обновление продуктов
        const productsResponse = await appService.getProducts();

        setFormData({ name: "", description: "" });
        showSnackbar("Категория успешно добавлена", "success");
      }
    } catch (err) {
      handleError(err, "Ошибка создания категории");
    } finally {
      setLoading(prev => ({ ...prev, create: false }));
    }
  };

  // Обновление списка категорий
  const refreshCategories = async () => {
    try {
      setLoading(prev => ({ ...prev, list: true }));
      const response = await appService.getCategories();
      setCategories(response.categories || []);
    } catch (err) {
      handleError(err, "Ошибка обновления списка");
    } finally {
      setLoading(prev => ({ ...prev, list: false }));
    }
  };

  if (loading.list && categories.length === 0) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return <Alert severity="error">{error}</Alert>;
  }

  return (
    <Box sx={{ p: 3 }}>
      {/* Форма добавления категории */}
      <Box sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        mb: 3,
        flexDirection: { xs: 'column', sm: 'row' }
      }}>
        <Box sx={{ display: "flex", flexDirection: "column" }}>
          <TextField
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            label="Имя новой категории"
            variant="outlined"
            fullWidth
            disabled={loading.create}
            onKeyPress={(e) => e.key === "Enter" && handleAddCategory()}
          />
          <TextField
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            label="Описание категории"
            variant="outlined"
            fullWidth
            disabled={loading.create}
            onKeyPress={(e) => e.key === "Enter" && handleAddCategory()}
          />
        </Box>
        <Button
          variant="contained"
          onClick={handleAddCategory}
          disabled={loading.create || !formData.name.trim() || !formData.description.trim()}
        >
          {loading.create ? <CircularProgress size={24} /> : "Добавить"}
        </Button>
      </Box>

      {/* Список категорий */}
      {categories.length === 0 ? (
        <Box sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "200px",
          textAlign: "center",
          p: 3,
          border: "1px dashed #ccc",
          borderRadius: 1
        }}>
          <Typography variant="h6" gutterBottom>
            Категории не найдены
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Добавьте первую категорию, используя форму выше
          </Typography>
        </Box>
      ) : (
        categories.map((category) => (
          <Category
            key={category.id}
            category={category}
            products={products.filter(p => p.categoryId === category.id)}
            onUpdate={refreshCategories}
          />
        ))
      )}

      {/* Уведомления */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={handleCloseSnackbar}
      >
        <Alert
          severity={snackbar.severity}
          onClose={handleCloseSnackbar}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Categories;