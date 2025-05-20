import express from "express";
import { OrderController } from "../controllers/orderController.js";
import { authenticate } from "../middlewares/authMiddleware.js";

const router = express.Router();
const orderController = new OrderController();

// Вспомогательная функция для обработки ошибок
const handleErrors = (res, error) => {
  console.error('Route error:', error);
  
  if (error.name === 'JsonWebTokenError') {
    return res.status(401).json({ 
      success: false,
      message: 'Ошибка аутентификации',
      error: 'Invalid token'
    });
  }
  
  if (error.name === 'TokenExpiredError') {
    return res.status(401).json({ 
      success: false,
      message: 'Токен истек',
      error: 'Token expired'
    });
  }
  
  if (axios.isAxiosError(error)) {
    return res.status(502).json({
      success: false,
      message: 'Ошибка взаимодействия с платежной системой',
      error: error.response?.data || error.message
    });
  }

  const status = error.statusCode || 500;
  const message = error.message || 'Ошибка сервера';
  
  res.status(status).json({ 
    success: false,
    message,
    error: process.env.NODE_ENV === 'development' ? error.stack : undefined
  });
};

// Применяем middleware аутентификации ко всем защищенным маршрутам
const protectedRoutes = express.Router();

// Создание заказа
protectedRoutes.post("/", async (req, res) => {
  try {
    await orderController.createOrder(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Получение списка заказов с пагинацией
protectedRoutes.get("/", async (req, res) => {
  try {
    await orderController.getOrders(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Получение конкретного заказа
protectedRoutes.get("/:id", async (req, res) => {
  try {
    await orderController.getOrder(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Обновление статуса заказа
protectedRoutes.put("/:id/status", async (req, res) => {
  try {
    await orderController.updateStatus(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Удаление заказа
protectedRoutes.delete("/:id", async (req, res) => {
  try {
    await orderController.deleteOrder(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Генерация платежной ссылки
protectedRoutes.post("/payment", async (req, res) => {
  try {
    await orderController.generatePayment(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Проверка статуса платежа
protectedRoutes.get("/:id/payment-status", async (req, res) => {
  try {
    await orderController.checkPaymentStatus(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Запуск проверки ожидающих платежей
protectedRoutes.get("/check-payments", async (req, res) => {
  try {
    await orderController.checkPendingPayments(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Вебхук для Paykeeper (публичный маршрут)
router.post("/paykeeper-webhook", async (req, res) => {
  try {
    await orderController.handleWebhook(req, res);
  } catch (error) {
    handleErrors(res, error);
  }
});

// Применяем middleware аутентификации ко всем защищенным маршрутам
router.use(authenticate);
router.use(protectedRoutes);

export default router;