import { useState } from "react";
import {
  Box,
  Divider,
  Avatar,
  TextField,
  Button,
  IconButton,
  Typography,
  CircularProgress,
  Paper,
  Grid
} from "@mui/material";
import {
  Delete as DeleteIcon,
  PhotoCamera as PhotoCameraIcon,
  Edit as EditIcon,
  Check as CheckIcon,
  Close as CloseIcon
} from "@mui/icons-material";
import appService from "../../api/apiNode";

function Product({ product, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: product.name || "",
    price: product.price || "",
    weight: product.weight || "",
    unit: product.unit || "г",
    description: product.description || ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleDelete = async () => {
    setIsLoading(true);
    setError(null);
    try {
      await appService.deleteProduct(product.id);
      onUpdate();
    } catch (err) {
      console.error("Ошибка при удалении продукта:", err);
      setError(err.message || "Ошибка при удалении продукта");
    } finally {
      setIsLoading(false);
    }
  };

  const handleImageUpload = async (e) => {
    if (!e.target.files?.[0]) return;

    setIsLoading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("image", e.target.files[0]);

      await appService.uploadProductImage(product.id, formData);
      onUpdate();
    } catch (err) {
      console.error("Ошибка при загрузке изображения:", err);
      setError(err.message || "Ошибка при загрузке изображения");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      const changes = {};
      Object.keys(formData).forEach(key => {
        if (formData[key] !== product[key]) {
          changes[key] = formData[key];
        }
      });

      if (Object.keys(changes).length > 0) {
        await appService.updateProduct(product.id, changes);
        onUpdate();
        setIsEditing(false);
      }
    } catch (err) {
      console.error("Ошибка при обновлении продукта:", err);
      setError(err.message || "Ошибка при обновлении продукта");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box sx={{ 
      mb: 3,
      boxShadow: '1px 1px 6px 7px #7aabf124'
    }}>
      {!isEditing ? (
        // Режим просмотра
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: 'column', sm: 'row' },
            alignItems: "center",
            p: 2,
            gap: 2
          }}
        >
          <Avatar
            alt={product.name}
            src={product.imageUrl}
            sx={{ width: 80, height: 80 }}
          />

          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" fontWeight="medium">
              {product.name}
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
              Цена: {product.price} ₽
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Вес: {product.weight} {product.unit || "г"}
            </Typography>
            {product.description && (
              <Typography variant="body2" mt={1}>
                {product.description}
              </Typography>
            )}
          </Box>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton component="label" color="primary">
              <input hidden accept="image/*" type="file" onChange={handleImageUpload} />
              <PhotoCameraIcon />
            </IconButton>
            <IconButton onClick={() => setIsEditing(true)} color="primary">
              <EditIcon />
            </IconButton>
            <IconButton onClick={handleDelete} color="error">
              <DeleteIcon />
            </IconButton>
          </Box>
        </Box>
      ) : (
        // Режим редактирования
        <Paper elevation={3} sx={{ p: 3 }}>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 3 }}
          >
            <Grid container spacing={3}>
              <Grid item xs={12} md={3}>
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <Avatar
                    alt={formData.name}
                    src={product.imageUrl}
                    sx={{ width: 120, height: 120, mb: 2 }}
                  />
                  <Button
                    component="label"
                    variant="outlined"
                    startIcon={<PhotoCameraIcon />}
                    fullWidth
                  >
                    Загрузить фото
                    <input hidden accept="image/*" type="file" onChange={handleImageUpload} />
                  </Button>
                </Box>
              </Grid>

              <Grid item xs={12} md={9}>
                <TextField
                  name="name"
                  label="Название продукта"
                  value={formData.name}
                  onChange={handleChange}
                  fullWidth
                  size="medium"
                  sx={{ mb: 2 }}
                />

                <Grid container spacing={2} sx={{ mb: 2 }}>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      name="price"
                      label="Цена (₽)"
                      type="number"
                      value={formData.price}
                      onChange={handleChange}
                      inputProps={{ min: 0, step: 0.01 }}
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      name="weight"
                      label="Вес/Количество"
                      type="number"
                      value={formData.weight}
                      onChange={handleChange}
                      inputProps={{ min: 0 }}
                      fullWidth
                    />
                  </Grid>
                  <Grid item xs={6} sm={3}>
                    <TextField
                      name="unit"
                      label="Единица измерения"
                      value={formData.unit}
                      onChange={handleChange}
                      select
                      SelectProps={{ native: true }}
                      fullWidth
                    >
                      <option value="г">г</option>
                      <option value="кг">кг</option>
                      <option value="мл">мл</option>
                      <option value="л">л</option>
                      <option value="шт">шт</option>
                    </TextField>
                  </Grid>
                </Grid>

                <TextField
                  name="description"
                  label="Описание"
                  value={formData.description}
                  onChange={handleChange}
                  fullWidth
                  multiline
                  rows={3}
                  sx={{ mb: 2 }}
                />
              </Grid>
            </Grid>

            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 2 }}>
              <Button
                variant="outlined"
                color="error"
                startIcon={<CloseIcon />}
                onClick={() => {
                  setIsEditing(false);
                  setFormData({
                    name: product.name,
                    price: product.price,
                    weight: product.weight,
                    unit: product.unit,
                    description: product.description
                  });
                }}
                disabled={isLoading}
              >
                Отмена
              </Button>
              <Button
                type="submit"
                variant="contained"
                color="primary"
                startIcon={isLoading ? <CircularProgress size={20} /> : <CheckIcon />}
                disabled={isLoading}
              >
                Сохранить
              </Button>
            </Box>
          </Box>
        </Paper>
      )}

      {error && (
        <Typography color="error" variant="body2" sx={{ px: 2, pb: 1 }}>
          {error}
        </Typography>
      )}

      <Divider sx={{ mt: 2 }} />
    </Box>
  );
}

export default Product;