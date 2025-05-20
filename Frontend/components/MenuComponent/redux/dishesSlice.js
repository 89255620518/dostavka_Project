import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import appService from "../../../api/apiNode";

// Начальное состояние
const initialState = {
  dishes: [],
  categories: [],
  currentDish: null,
  maxLength: null,
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null
};

// Асинхронные Thunks с использованием appService
export const fetchDishes = createAsyncThunk(
  'dishes/fetchDishes',
  async (_, { rejectWithValue }) => {
    try {
      return await appService.getProducts();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch dishes');
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'dishes/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      return await appService.getCategories();
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch categories');
    }
  }
);

export const fetchDishById = createAsyncThunk(
  'dishes/fetchDishById',
  async (id, { rejectWithValue }) => {
    try {
      return await appService.getProductById(id);
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch dish');
    }
  }
);

const dishesSlice = createSlice({
  name: "dishes",
  initialState,
  reducers: {
    setCurrentDish: (state, action) => {
      state.currentDish = action.payload;
    },
    setMaxLength: (state, action) => {
      state.maxLength = action.payload;
    },
    resetDishesState: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      // Обработка fetchDishes
      .addCase(fetchDishes.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchDishes.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.dishes = action.payload;
      })
      .addCase(fetchDishes.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // Обработка fetchCategories
      .addCase(fetchCategories.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })

      // Обработка fetchDishById
      .addCase(fetchDishById.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchDishById.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.currentDish = action.payload;
      })
      .addCase(fetchDishById.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      });
  },
});

// Экспорт действий и редюсера
export const {
  setCurrentDish,
  setMaxLength,
  resetDishesState
} = dishesSlice.actions;

export default dishesSlice.reducer;

// Селекторы
export const selectAllDishes = (state) => state.dishes.dishes;
export const selectDishById = (id) => (state) =>
  state.dishes.dishes.find(dish => dish.id === id);
export const selectCurrentDish = (state) => state.dishes.currentDish;
export const selectCategories = (state) => state.dishes.categories;
export const selectDishesStatus = (state) => state.dishes.status;
export const selectDishesError = (state) => state.dishes.error;