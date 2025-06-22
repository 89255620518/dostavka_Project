const nodemailer = require("nodemailer");

const sendEmail = async (orderDetails) => {
  try {
    // 1. Настройка транспорта с явными параметрами
    const transporter = nodemailer.createTransport({
      host: "server61.hosting.reg.ru",
      port: 587,
      secure: false,
      auth: {
        user: "orders@tyteda.ru",  // Прямое указание логина
        pass: "jM9iU6nF9icM8tX0"   // Прямое указание пароля
      },
      tls: {
        rejectUnauthorized: false
      },
      connectionTimeout: 10000,
      socketTimeout: 10000,
      logger: true,
      debug: true
    });

    console.log("Используем SMTP:", "orders@tyteda.ru");

    // 2. Проверка соединения с SMTP сервером
    try {
      await transporter.verify();
      console.log("SMTP соединение успешно проверено");
    } catch (verifyError) {
      console.error("Ошибка проверки SMTP:", verifyError);
      throw new Error("Не удалось подключиться к SMTP серверу");
    }

    // 3. Формирование содержимого письма
    const paymentStatus = orderDetails.status === 'paid' ? 'Оплачен' : 'Не оплачен';
    
    let emailText = `Заказ на доставку от ${orderDetails.firstName} ${orderDetails.lastName}\n`;
    emailText += `Телефон пользователя: ${orderDetails.phone}\n`;
    emailText += `Почта пользователя: ${orderDetails.email}\n`;
    emailText += `Дата и время доставки: ${orderDetails.deliveryDate} в ${orderDetails.deliveryTime}\n`;
    emailText += `Адрес доставки: ${orderDetails.deliveryAddress}\n`;
    
    if (orderDetails.comment) {
      emailText += `Комментарий к заказу: ${orderDetails.comment}\n\n`;
    }
    
    emailText += `Заказы:\n\n`;
    
    orderDetails.orders.forEach((order, index) => {
      emailText += `Заказ ${index + 1}:\n`;
      emailText += `Название: ${order.name}\n`;
      emailText += `Количество: ${order.quantity}\n`;
      emailText += `Сумма: ${order.price * order.quantity} руб.\n\n`;
    });
    
    emailText += `Общая сумма: ${orderDetails.totalAmount} руб.\n`;
    emailText += `Статус оплаты: ${paymentStatus}`;

    // 4. Отправка письма
    const info = await transporter.sendMail({
      from: `"Поминки-Доставка" <orders@tyteda.ru>`,  // Прямое указание отправителя
      to: "orders@tyteda.ru",                         // Прямое указание получателя
      subject: `Новый заказ от ${orderDetails.firstName} ${orderDetails.lastName}`,
      text: emailText,
      html: `<pre>${emailText}</pre>`
    });

    console.log("Письмо успешно отправлено, ID:", info.messageId);
    return true;
  } catch (error) {
    console.error("Ошибка отправки письма:", {
      error: error.message,
      stack: error.stack,
      response: error.response
    });
    throw error;
  }
};

module.exports = { sendEmail };