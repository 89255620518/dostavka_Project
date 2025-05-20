import { useState } from "react";
import {
  Box,
  Divider,
  Avatar,
  IconButton,
  CircularProgress,
  Typography,
  Alert,
  TextField,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button
} from "@mui/material";
import { Delete as DeleteIcon, Edit as EditIcon } from "@mui/icons-material";
import appService from "../../api/apiNode";

function Category({ category, products, onUpdate }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [editData, setEditData] = useState({
    name: category.name,
    description: category.description
  });

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);
      await appService.updateCategory(category.id, editData);
      onUpdate(); // Обновляем список категорий
      setEditMode(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!window.confirm(`Удалить категорию "${category.name}"?`)) return;

    try {
      setLoading(true);
      await appService.deleteCategory(category.id);
      onUpdate();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (error) {
    return (
      <Box sx={{ p: 2 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }


  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          p: 2,
          gap: '15px',
          flexDirection: { xs: 'column', sm: 'row' },
          opacity: loading ? 0.7 : 1,
          boxShadow: '2px 2px 4px 4px'
        }}
      >
        <Avatar sx={{ bgcolor: "primary.main" }}>
          {category.name.charAt(0).toUpperCase()}
        </Avatar>

        <Box sx={{ flexGrow: 1 }}>
          <Typography variant="subtitle1">
            {category.name}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Товаров: {products.length}
          </Typography>
        </Box>
        <Box sx={{ flexDirection: 'row', display: 'flex' }}>
          <IconButton
            onClick={() => setEditMode(true)}
            disabled={loading}
            aria-label="Редактировать категорию"
            color="primary"
          >
            <EditIcon />
          </IconButton>

          <IconButton
            onClick={handleDelete}
            disabled={loading}
            aria-label="Удалить категорию"
            color="error"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Диалог редактирования */}
      <Dialog open={editMode} onClose={() => setEditMode(false)}>
        <DialogTitle>Редактировать категорию</DialogTitle>
        <DialogContent>
          <TextField
            name="name"
            label="Название"
            value={editData.name}
            onChange={handleEditChange}
            fullWidth
            margin="normal"
          />
          <TextField
            name="description"
            label="Описание"
            value={editData.description}
            onChange={handleEditChange}
            fullWidth
            margin="normal"
            multiline
            rows={4}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditMode(false)}>Отмена</Button>
          <Button
            onClick={handleUpdate}
            disabled={loading || !editData.name.trim()}
            variant="contained"
          >
            {loading ? <CircularProgress size={24} /> : "Сохранить"}
          </Button>
        </DialogActions>
      </Dialog>

      <Divider />
    </>
  );
}

export default Category;