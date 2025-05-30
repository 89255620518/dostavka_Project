// api.ts
import axios from 'axios';

// Базовый URL API сервера
const API_URL = 'http://194.58.126.63:3001/api/';
// const API_URL = 'http://localhost:3001/api/';

// Создаем экземпляр axios с базовыми настройками
const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


// Добавляем интерцептор для авторизации
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) {
    config.headers = {
      ...config.headers,
      Authorization: `Bearer ${token}`,
    };
  }
  return config;
});

// Улучшенный интерцептор ответов
apiClient.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    // Если ошибка 401 и это не запрос на обновление токена
    if (error.response?.status === 401 && !originalRequest._retry && !originalRequest.url?.includes('/refresh')) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        const response = await apiClient.post('/refresh', { refreshToken });

        // Сохраняем новые токены
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);

        // Обновляем заголовок Authorization и повторяем запрос
        originalRequest.headers.Authorization = `Bearer ${response.data.accessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Если не удалось обновить токен - разлогиниваем пользователя
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('user');

        // Перенаправляем на страницу входа
        if (typeof window !== 'undefined') {
          window.location.href = '/login';
        }

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// Добавляем метод для проверки токена
const verifyToken = async () => {
  try {
    const token = localStorage.getItem('accessToken');
    if (!token) return false;

    // Простая проверка токена (без верификации на сервере)
    // Проверяем только наличие и базовую структуру
    const tokenParts = token.split('.');
    if (tokenParts.length !== 3) return false;

    // Дополнительно можно проверить срок действия (если есть)
    try {
      const payload = JSON.parse(atob(tokenParts[1]));
      if (payload.exp && Date.now() >= payload.exp * 1000) {
        return false; // Токен просрочен
      }
      return true;
    } catch {
      return false;
    }
  } catch (error) {
    console.error('Token verification error:', error);
    return false;
  }
};

const appService = {

  async checkAuth() {
    try {
      const token = localStorage.getItem('accessToken');
      if (!token) return { isAuthenticated: false };

      // Проверяем токен локально
      const isValid = await verifyToken();
      if (!isValid) {
        // Если токен невалидный, очищаем хранилище
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        return { isAuthenticated: false };
      }

      // Получаем данные пользователя из localStorage
      const user = localStorage.getItem('user');
      return {
        isAuthenticated: true,
        user: user ? JSON.parse(user) : null
      };
    } catch (error) {
      console.error('Auth check error:', error);
      return { isAuthenticated: false };
    }
  },
  /**
   * Регистрация нового пользователя
   * @param userData Данные для регистрации
   */
  async register(userData) {
    try {
      const response = await apiClient.post('/register', userData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка регистрации');
      }
      throw new Error('Ошибка регистрации');
    }
  },

  /**
   * Вход пользователя в систему
   * @param credentials Данные для входа
   */
  async login(credentials) {
    try {
      const response = await apiClient.post('/login', credentials);

      if (response.data.accessToken && response.data.user) {
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);
        localStorage.setItem('user', JSON.stringify(response.data.user));
        return response.data;
      }

      throw new Error('Не получили токены от сервера');
    } catch (error) {
      const message = error.response?.data?.message ||
        error.message ||
        'Ошибка входа';
      throw new Error(message);
    }
  },

  /**
   * Обновление JWT токена
   * @param refreshToken Токен для обновления
   */
  async refreshToken(refreshToken) {
    try {
      const response = await apiClient.post('/refresh', { refreshToken });
      // Обновляем токены в localStorage
      if (response.data.accessToken) {
        localStorage.setItem('accessToken', response.data.accessToken);
        localStorage.setItem('refreshToken', response.data.refreshToken);
      }
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка обновления токена');
      }
      throw new Error('Ошибка обновления токена');
    }
  },

  /**
   * Обновление данных профиля пользователя
   * @param userData Новые данные пользователя
   */
  async updateProfile(userData) {
    try {
      const response = await apiClient.put('/update-profile', userData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка обновления профиля');
      }
      throw new Error('Ошибка обновления профиля');
    }
  },

  /**
   * Выход пользователя из системы
   */
  logout() {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    // Можно добавить запрос на сервер для инвалидации токена
  },

  async getCart() {
    try {
      const response = await apiClient.get('/carts');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка получения корзины');
      }
      throw new Error('Ошибка получения корзины');
    }
  },

  async addToCart(productId, quantity = 1) {
    try {
      const response = await apiClient.post('/carts/add', { productId, quantity });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка добавления в корзину');
      }
      throw new Error('Ошибка добавления в корзину');
    }
  },

  async removeFromCart(productId) {
    try {
      // Изменяем метод на DELETE и передаем productId в URL
      const response = await apiClient.delete(`/carts/remove/${productId}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка удаления из корзины');
      }
      throw new Error('Ошибка удаления из корзины');
    }
  },

  async updateCartItem(productId, quantity) {
    try {
      const response = await apiClient.put('/carts/update', { productId, quantity });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка обновления корзины');
      }
      throw new Error('Ошибка обновления корзины');
    }
  },

  async clearCart() {
    try {
      const response = await apiClient.delete('/carts/clear');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка очистки корзины');
      }
      throw new Error('Ошибка очистки корзины');
    }
  },


  async createProduct(productData) {
    try {
      const response = await apiClient.post('/products/createProduct', productData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка создания продукта');
      }
      throw new Error('Ошибка создания продукта');
    }
  },

  /**
   * Получение списка всех продуктов
   */
  async getProducts() {
    try {
      const response = await apiClient.get('/products/getProducts');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка получения продуктов');
      }
      throw new Error('Ошибка получения продуктов');
    }
  },

  /**
   * Получение продукта по ID
   * @param id ID продукта
   */
  async getProductById(id) {
    try {
      const response = await apiClient.get(`/products/getProduct/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка получения продукта');
      }
      throw new Error('Ошибка получения продукта');
    }
  },
  async uploadProductImage(productId, imageData) {
    try {
      const response = await apiClient.post(
        `/products/${productId}/image`,
        imageData,
        {
          headers: {
            'Content-Type': 'multipart/form-data', // Исправлено с 'multipart'
            'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Upload error:', error);
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка загрузки изображения');
      }
      throw new Error('Не удалось подключиться к серверу');
    }
  },

  async deleteProductImage(productId) {
    try {
      // Исправленный URL - убрал лишний /deleteProductImage
      await apiClient.delete(`/products/${productId}/image`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('accessToken')}`
        }
      });
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(
          apiError.response?.data?.message ||
          apiError.response?.data?.error ||
          'Ошибка удаления изображения продукта'
        );
      }
      throw new Error('Ошибка удаления изображения продукта');
    }
  },

  /**
   * Обновление продукта
   * @param id ID продукта
   * @param productData Обновленные данные продукта
   */
  async updateProduct(id, productData) {
    try {
      const response = await apiClient.put(`/products/updateProduct/${id}`, productData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка обновления продукта');
      }
      throw new Error('Ошибка обновления продукта');
    }
  },

  /**
   * Удаление продукта
   * @param id ID продукта
   */
  async deleteProduct(id) {
    try {
      await apiClient.delete(`/products/deleteProduct/${id}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка удаления продукта');
      }
      throw new Error('Ошибка удаления продукта');
    }
  },

  // ===== МЕТОДЫ ДЛЯ РАБОТЫ С КАТЕГОРИЯМИ =====

  /**
   * Создание новой категории
   * @param categoryData Данные категории
   */
  async createCategory(categoryData) {
    try {
      const response = await apiClient.post('/categories/createCategory', categoryData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка создания категории');
      }
      throw new Error('Ошибка создания категории');
    }
  },

  /**
   * Получение списка всех категорий
   */
  async getCategories() {
    try {
      const response = await apiClient.get('/categories/getCategories');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка получения категорий');
      }
      throw new Error('Ошибка получения категорий');
    }
  },

  /**
   * Получение категории по ID
   * @param id ID категории
   */
  async getCategoryById(id) {
    try {
      const response = await apiClient.get(`/categories/getCategory/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка получения категории');
      }
      throw new Error('Ошибка получения категории');
    }
  },

  /**
   * Обновление категории
   * @param id ID категории
   * @param categoryData Обновленные данные категории
   */
  async updateCategory(id, categoryData) {
    try {
      const response = await apiClient.put(`/categories/updateCategory/${id}`, categoryData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка обновления категории');
      }
      throw new Error('Ошибка обновления категории');
    }
  },

  /**
   * Удаление категории
   * @param id ID категории
   */
  async deleteCategory(id, deleteProducts = false) {
    try {
      await apiClient.delete(`/categories/deleteCategory/${id}`);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.message || 'Ошибка удаления категории');
      }
      throw new Error('Ошибка удаления категории');
    }
  },

  async createOrder(orderData) {
    try {
      const response = await apiClient.post('/orders', orderData);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.error || apiError.response?.data?.message || 'Ошибка создания заказа');
      }
      throw new Error('Ошибка создания заказа');
    }
  },

  /**
   * Получение списка заказов пользователя
   */
  async getOrders() {
    try {
      const response = await apiClient.get('/orders');
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error
        throw new Error(apiError.response?.data?.error || 'Ошибка получения заказов');
      }
      throw new Error('Ошибка получения заказов');
    }
  },

  /**
   * Получение заказа по ID
   * @param id ID заказа
   */
  async getOrder(id) {
    try {
      const response = await apiClient.get(`/orders/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.error || 'Ошибка получения заказа');
      }
      throw new Error('Ошибка получения заказа');
    }
  },

  /**
   * Обновление статуса заказа
   * @param id ID заказа
   * @param status Новый статус
   */
  async updateOrderStatus(id, status) {
    try {
      const response = await apiClient.put(`/orders/${id}/status`, { status });
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.error || 'Ошибка обновления заказа');
      }
      throw new Error('Ошибка обновления заказа');
    }
  },

  /**
   * Удаление заказа
   * @param id ID заказа
   */
  async deleteOrder(id) {
    try {
      const response = await apiClient.delete(`/orders/${id}`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.error || 'Ошибка удаления заказа');
      }
      throw new Error('Ошибка удаления заказа');
    }
  },

  /**
   * Обработка вебхука Paykeeper
   * @param data Данные от Paykeeper
   */

  async generatePaymentLink(data) {
    try {
      const response = await apiClient.post(`/orders/payment`, data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(apiError.response?.data?.error || 'Ошибка генерации платежной ссылки');
      }
      throw new Error('Ошибка генерации платежной ссылки');
    }
  },

  async checkPaymentStatus(orderId) {
    try {
      const response = await apiClient.get(`/orders/${orderId}/payment-status`);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(
          apiError.response?.data?.error ||
          apiError.response?.data?.message ||
          'Ошибка проверки статуса платежа'
        );
      }
      throw new Error('Ошибка проверки статуса платежа');
    }
  },

  async handlePaykeeperWebhook(data) {
    try {
      const response = await apiClient.post('/orders/paykeeper-webhook', data);
      return response.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const apiError = error;
        throw new Error(
          apiError.response?.data?.error ||
          apiError.response?.data?.message ||
          'Ошибка обработки вебхука'
        );
      }
      throw new Error('Ошибка обработки вебхука');
    }
  }
};

export default appService;