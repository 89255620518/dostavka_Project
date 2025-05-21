import { useState } from "react";
import {
  Box,
  Select,
  MenuItem,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Typography,
  CircularProgress,
  Avatar
} from "@mui/material";
import appService from "../../api/apiNode";

function ProductAdd({ categories, onSuccess }) {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    weight: "",
    unit: "г",
    image: null,
    imageUrl: "",
    categoryId: categories[0]?.id || ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // const fileInputRef = useRef(null);

  const units = ["г", "кг", "мл", "л", "шт"];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
      alert('Пожалуйста, выберите файл изображения (JPEG, PNG)');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Размер изображения не должен превышать 5MB');
      return;
    }

    setFormData(prev => ({
      ...prev,
      image: file,
      imageUrl: URL.createObjectURL(file),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Проверка обязательных полей
      if (!formData.name.trim()) throw new Error("Введите название продукта");
      if (!formData.description.trim()) throw new Error("Введите описание");
      if (!formData.price || isNaN(formData.price)) throw new Error("Введите корректную цену");
      if (!formData.quantity || isNaN(formData.quantity)) throw new Error("Введите корректное количество");
      if (!formData.weight || isNaN(formData.weight)) throw new Error("Введите корректный вес");
      if (!formData.categoryId) throw new Error("Выберите категорию");

      // Создаем FormData для отправки
      const formDataToSend = new FormData();
      formDataToSend.append("name", formData.name);
      formDataToSend.append("description", formData.description);
      formDataToSend.append("price", formData.price);
      formDataToSend.append("quantity", formData.quantity);
      formDataToSend.append("weight", formData.weight);
      formDataToSend.append("unit", formData.unit);
      formDataToSend.append("categoryId", formData.categoryId);
      if (formData.image) {
        formDataToSend.append('image', formData.image);
      }

      // Отправляем данные
      await appService.createProduct(formDataToSend);

      // Сбрасываем форму после успешного создания
      resetForm();
      alert('Товар успешно добавлен!');
      onSuccess();
    } catch (err) {
      console.error("Ошибка при создании продукта:", err);
      setError(err.message || "Произошла ошибка при создании продукта");
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      price: "",
      quantity: "",
      weight: "",
      unit: "г",
      categoryId: categories[0]?.id || "",
      image: null,
      imageUrl: ''
    });
  };

  if (!categories || categories.length === 0) {
    return (
      <Box sx={{ p: 2 }}>
        <Typography>Загрузка категорий...</Typography>
      </Box>
    );
  }

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        p: 3,
        maxWidth: 400,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 1
      }}
    >
      {error && (
        <Typography color="error" sx={{ mb: 1 }}>
          {error}
        </Typography>
      )}

      {/* Превью изображения */}
      {formData.imageUrl && (
        <Box sx={{ display: "flex", justifyContent: "center" }}>
          <Avatar
            src={formData.imageUrl}
            sx={{ width: 100, height: 100 }}
            variant="rounded"
          />
        </Box>
      )}

      {/* Поля формы */}
      <FormControl fullWidth required>
        <InputLabel id="category-label">Категория</InputLabel>
        <Select
          labelId="category-label"
          id="category"
          name="categoryId"
          value={formData.categoryId}
          onChange={handleChange}
          label="Категория"
        >
          {categories.map((category) => (
            <MenuItem key={category.id} value={category.id}>
              {category.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      <TextField
        name="name"
        label="Название"
        value={formData.name}
        onChange={handleChange}
        required
        fullWidth
      />

      <TextField
        name="description"
        label="Описание"
        value={formData.description}
        onChange={handleChange}
        required
        fullWidth
        multiline
        rows={3}
      />

      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField
          name="price"
          label="Цена"
          type="number"
          value={formData.price}
          onChange={handleChange}
          inputProps={{ min: 0, step: 0.01 }}
          required
          fullWidth
        />

        <TextField
          name="quantity"
          label="Количество"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          required
          fullWidth
        />
      </Box>

      <Box sx={{ display: "flex", gap: 2 }}>
        <TextField
          name="weight"
          label="Вес"
          type="number"
          value={formData.weight}
          onChange={handleChange}
          inputProps={{ min: 0 }}
          required
          fullWidth
        />

        <FormControl fullWidth required>
          <InputLabel id="unit-label">Единица измерения</InputLabel>
          <Select
            labelId="unit-label"
            id="unit"
            name="unit"
            value={formData.unit}
            onChange={handleChange}
            label="Единица измерения"
          >
            {units.map((unit) => (
              <MenuItem key={unit} value={unit}>
                {unit}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Загрузка изображения */}
      <FormControl fullWidth>
        <Button
          variant="outlined"
          component="label"
          sx={{ mt: 1 }}
        >
          {formData.imageUrl ? "Изменить изображение" : "Загрузить изображение"}
          <input
            type="file"
            hidden
            accept="image/*"
            onChange={handleImageChange}
          />
        </Button>
        {formData.imageUrl && (
          <Typography variant="caption" sx={{ mt: 1, display: "block" }}>
            {formData.imageUrl}
          </Typography>
        )}
      </FormControl>

      <Button
        type="submit"
        variant="contained"
        disabled={loading}
        fullWidth
        sx={{ mt: 2 }}
      >
        {loading ? <CircularProgress size={24} /> : "Добавить продукт"}
      </Button>
    </Box>
  );
}

export default ProductAdd;