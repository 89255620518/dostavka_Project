const nodemailer = require("nodemailer");

const sendEmail = async (orderDetails) => {
  try {
    // 1. Настройка транспорта с дополнительными параметрами
    const transporter = nodemailer.createTransport({
      host: "server61.hosting.reg.ru",
      port: 465,
      secure: true, // true для порта 465
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      tls: {
        rejectUnauthorized: false // На случай проблем с сертификатом
      },
      connectionTimeout: 10000, // 10 секунд таймаут
      socketTimeout: 10000,
      logger: true, // Добавьте логирование
      debug: true
    });

    console.log("SMTP User:", process.env.SMTP_USER); // Добавьте перед созданием транспорта
    console.log("SMTP Pass:", process.env.SMTP_PASS ? "***" : "не установлен");
    // 2. Проверка соединения с SMTP сервером
    
    try {
      await transporter.verify();
      console.log("SMTP connection verified");
    } catch (verifyError) {
      console.error("SMTP connection verification failed:", verifyError);
      throw new Error("SMTP server connection failed");
    }

    // 3. Формирование содержимого письма
    const paymentStatus = orderDetails.status === 'paid' ? 'Оплачен' : 'Не оплачен';
    // const paymentDetails = orderDetails.status === 'paid' 
    //   ? ` (ID платежа: ${orderDetails.paykeeperId}, Дата оплаты: ${orderDetails.paidAt})` 
    //   : '';

    // const emailText = `
    //   Заказ на доставку от ${orderDetails.firstName} ${orderDetails.lastName}
    //   Телефон: ${orderDetails.phone}
    //   Email: ${orderDetails.email}
    //   Дата и время доставки: ${orderDetails.deliveryDate} в ${orderDetails.deliveryTime}
    //   Адрес доставки: ${orderDetails.deliveryAddress}
    //   ${orderDetails.comment ? `Комментарий: ${orderDetails.comment}\n` : ''}

    //   Детали заказа:
    //   ${orderDetails.orders.map((order, index) => `
    //     Заказ ${index + 1}:
    //     Название: ${order.name}
    //     Количество: ${order.quantity}
    //     Цена: ${order.price} руб.
    //     Сумма: ${order.price * order.quantity} руб.
    //   `).join('\n')}

    //   Итого: ${orderDetails.totalAmount} руб.
    //   Статус оплаты: ${paymentStatus}${paymentDetails}
    // `.replace(/^ +/gm, ''); // Удаляем лишние пробелы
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
      from: `"Поминки-Доставка" <${process.env.SMTP_USER}>`, // Исправлено: используем SMTP_USER вместо process.env
      to: process.env.SMTP_USER, // Исправлено: отправляем на тот же адрес
      subject: `Новый заказ от ${orderDetails.firstName} ${orderDetails.lastName}`,
      text: emailText,
      html: `<pre>${emailText}</pre>` // Добавляем HTML версию для лучшей читаемости
    });

    console.log("Email sent:", info.messageId);
    return true;
  } catch (error) {
    console.error("Email sending failed:", {
      error: error.message,
      stack: error.stack,
      response: error.response
    });
    throw error; // Пробрасываем ошибку дальше для обработки в вызывающем коде
  }
};

module.exports = { sendEmail };