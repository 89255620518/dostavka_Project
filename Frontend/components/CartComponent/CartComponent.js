import React, { useState, useEffect, useCallback  } from 'react';
import {
  Container,
  Box,
  Grid,
  Typography,
  TextField,
  Button,
  Divider,
  IconButton,
  Alert,
  Snackbar,
  CircularProgress,
  Slide,
  styled,
  SlideProps
} from "@mui/material";
import {
  LocalizationProvider,
  DateTimePicker
} from "@mui/x-date-pickers";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  Close,
  DeleteSweep,
  ShoppingCart,
  CheckCircleOutline,
  ArrowForward
} from "@mui/icons-material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DeleteSweepIcon from "@mui/icons-material/DeleteSweep";
import { format, addHours, addMinutes, isToday, isTomorrow } from 'date-fns';
import { ru } from 'date-fns/locale';
import { useRouter } from "next/router";
import appService from '../../api/apiNode';
import CartItem from './CartItem';


const deliveryZones = [
  {
    id: 1,
    name: "Зона-1",
    price: 250,
    minDeliveryMinutes: 60,
    coordinates: [[[55.75703353915172, 37.74856185125254], [55.7431713418004, 37.75230142001706], [55.70926426219205, 37.83847543124618], [55.70461184257735, 37.882420743746565], [55.71779225336766, 37.88207742099247], [55.72418701985822, 37.92945596103141], [55.7989083514606, 37.939412320894654], [55.811147036200225, 37.83115475392036], [55.79838506925878, 37.75013058399836], [55.75703353915172, 37.74856185125254]]]
  },
  {
    id: 2,
    name: "Зона-2",
    price: 500,
    minDeliveryMinutes: 90,
    coordinates: [[[55.722354767343575, 37.69845824983815], [55.668060185753625, 37.875612790853715], [55.69715598690719, 38.03560119417402], [55.75141000588335, 38.10151916292406], [55.88787182291366, 37.9998956277678], [55.91256132959364, 37.938097532064674], [55.90523327925528, 37.75544982698657], [55.88787182291366, 37.71837096956468], [55.79553237878535, 37.632540281088154], [55.752184514934136, 37.61674743440847], [55.70103378477238, 37.62430053499442], [55.722354767343575, 37.69845824983815]]]
  },
  {
    id: 3,
    name: "Зона-3",
    price: 750,
    minDeliveryMinutes: 120,
    coordinates: [[[55.54560865219406, 37.7425213922097], [55.59774112956269, 38.124639617306876], [55.728155972510855, 38.270895110471265], [55.82374828958632, 38.20841036926017], [55.87570262448246, 38.21871005187752], [55.92816548580464, 38.006193267209355], [55.9503250478695, 37.8269787896702], [55.90985015722947, 37.54545413146723], [55.61056906138037, 37.65531741271736], [55.60784833701693, 37.704069243772196], [55.54560865219406, 37.7425213922097]]]
  },
  {
    id: 4,
    name: "Зона-4",
    price: 1000,
    minDeliveryMinutes: 150,
    coordinates: [[[55.7754626287408, 37.39839790479192], [55.61412870187471, 37.578299027838675], [55.60907623780748, 37.65451667920589], [55.56785481983639, 37.66687629834652], [55.54333469321858, 37.739660722174655], [55.47046219898422, 37.81862495557312], [55.399408015075, 37.79665229932313], [55.372436299886246, 37.83922432080751], [55.40956647812847, 37.97312019483093], [55.51100693739622, 38.38442085401066], [55.56357463510854, 38.46544502393253], [55.690612976059754, 38.39540718213567], [55.83694980634834, 38.62680671826848], [55.97195557655364, 38.57462165967472], [56.054653877649486, 38.31644294873723], [55.99043387086085, 37.87081001416691], [55.98312060619181, 37.7376007856513], [55.956935433373765, 37.64078376904972], [55.955394574832475, 37.55151985303411], [55.92417893537564, 37.45401619092472], [55.85278917703434, 37.410757523932546], [55.7754626287408, 37.39839790479192]]]
  }
];

const SuccessAlert = styled(Alert)(({ theme }) => ({
  backgroundColor: theme.palette.success.main,
  color: theme.palette.success.contrastText,
  borderRadius: '12px',
  boxShadow: theme.shadows[6],
  '& .MuiAlert-icon': {
    fontSize: '2rem',
    alignItems: 'center'
  },
  '& .MuiAlert-message': {
    padding: '8px 0'
  }
}));

function TransitionUp(props) {
  return <Slide {...props} direction="up" />;
}

const CartComponent = () => {
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(() => {
    const now = new Date();
    const defaultDate = addMinutes(now, 60);
    // Устанавливаем время по умолчанию в пределах 12:00-23:00
    if (defaultDate.getHours() < 12) {
      defaultDate.setHours(12, 0, 0, 0);
    } else if (defaultDate.getHours() >= 23) {
      defaultDate.setHours(23, 0, 0, 0);
    }
    return defaultDate;
  });
  const [deliveryZone, setDeliveryZone] = useState(null);
  const [comment, setComment] = useState('');
  const [address, setAddress] = useState({
    city: '',
    street: '',
    building: '',
    entrance: '',
    apartment: ''
  });
  const [addressValidated, setAddressValidated] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [openSuccess, setOpenSuccess] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const accessToken = localStorage.getItem("accessToken");
      setIsAuthenticated(!!accessToken);

      if (!accessToken) {
        setLoading(false);
        return false;
      }
      return true;
    };

    const fetchCart = async () => {
      try {
        if (!checkAuth()) return;

        const cartData = await appService.getCart();
        setCart(cartData);
      } catch (error) {
        console.error("Error loading cart:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const cartData = await appService.getCart();
        setCart(cartData);
        setLoading(false);
      } catch (error) {
        console.error("Error loading cart:", error);
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // const pointInPolygon = (point, polygon) => {
  //   const x = point[0], y = point[1];
  //   let inside = false;

  //   for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
  //     const xi = polygon[i][0], yi = polygon[i][1];
  //     const xj = polygon[j][0], yj = polygon[j][1];

  //     const intersect = ((yi > y) !== (yj > y))
  //       && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

  //     if (intersect) inside = !inside;
  //   }

  //   return inside;
  // };
  const pointInPolygon = useCallback((point, polygon) => {
    const x = point[0], y = point[1];
    let inside = false;

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
      const xi = polygon[i][0], yi = polygon[i][1];
      const xj = polygon[j][0], yj = polygon[j][1];

      const intersect = ((yi > y) !== (yj > y))
        && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

      if (intersect) inside = !inside;
    }

    return inside;
  }, []);

  // const geocodeAddress = async (address) => {
  //   try {
  //     const response = await fetch(
  //       `https://geocode-maps.yandex.ru/1.x/?apikey=ce7ec650-69be-44c4-a85c-dc5f2f77f147&format=json&geocode=${encodeURIComponent(address)}`
  //     );

  //     const data = await response.json();
  //     const pos = data.response.GeoObjectCollection.featureMember[0]?.GeoObject.Point.pos;

  //     if (pos) {
  //       return pos.split(' ').map(Number).reverse();
  //     }

  //     return null;
  //   } catch (error) {
  //     console.error('Geocoding error:', error);
  //     return null;
  //   }
  // };
  const geocodeAddress = useCallback(async (address) => {
    try {
      const response = await fetch(
        `https://geocode-maps.yandex.ru/1.x/?apikey=ce7ec650-69be-44c4-a85c-dc5f2f77f147&format=json&geocode=${encodeURIComponent(address)}`
      );
      const data = await response.json();
      const pos = data.response.GeoObjectCollection.featureMember[0]?.GeoObject.Point.pos;
      return pos ? pos.split(' ').map(Number).reverse() : null;
    } catch (error) {
      console.error('Geocoding error:', error);
      return null;
    }
  }, []);

  // const determineDeliveryZone = async () => {
  //   if (!address.city || !address.street || !address.building) {
  //     setDeliveryZone(null);
  //     return;
  //   }

  //   const fullAddress = `${address.city}, ${address.street}, ${address.building}`;
  //   const coordinates = await geocodeAddress(fullAddress);

  //   if (!coordinates) {
  //     setError(true);
  //     setErrorMessage('Не удалось определить координаты адреса');
  //     setDeliveryZone(null);
  //     setAddressValidated(false);
  //     return;
  //   }

  //   for (const zone of deliveryZones) {
  //     for (const polygon of zone.coordinates) {
  //       if (pointInPolygon(coordinates, polygon)) {
  //         setDeliveryZone(zone);
  //         setError(false);
  //         setAddressValidated(true);
  //         return;
  //       }
  //     }
  //   }

  //   setError(true);
  //   setErrorMessage('Адрес находится вне зоны доставки');
  //   setDeliveryZone(null);
  //   setAddressValidated(false);
  // };
  const determineDeliveryZone = useCallback(async () => {
    if (!address.city || !address.street || !address.building) {
      setDeliveryZone(null);
      return;
    }

    const fullAddress = `${address.city}, ${address.street}, ${address.building}`;
    const coordinates = await geocodeAddress(fullAddress);

    if (!coordinates) {
      setError(true);
      setErrorMessage('Не удалось определить координаты адреса');
      setDeliveryZone(null);
      setAddressValidated(false);
      return;
    }

    for (const zone of deliveryZones) {
      for (const polygon of zone.coordinates) {
        if (pointInPolygon(coordinates, polygon)) {
          setDeliveryZone(zone);
          setError(false);
          setAddressValidated(true);
          return;
        }
      }
    }

    setError(true);
    setErrorMessage('Адрес находится вне зоны доставки');
    setDeliveryZone(null);
    setAddressValidated(false);
  }, [address.city, address.street, address.building, geocodeAddress, pointInPolygon]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (address.city && address.street && address.building) {
        determineDeliveryZone();
      }
    }, 1000);

    return () => clearTimeout(timer);
  }, [address.city, address.street, address.building, determineDeliveryZone ]);

  const handleAddressChange = (field) => (e) => {
    setAddress({ ...address, [field]: e.target.value });
    setAddressValidated(false);
  };

  const handleUpdateCart = async (productId, quantity) => {
    try {
      const updatedCart = await appService.updateCartItem(productId, quantity);
      setCart(updatedCart);
    } catch (error) {
      console.error("Error updating cart:", error);
    }
  };

  const handleRemoveFromCart = async (productId) => {
    try {
      const updatedCart = await appService.removeFromCart(productId);
      setCart(updatedCart);
    } catch (error) {
      console.error("Error removing from cart:", error);
    }
  };

  const handleClearCart = async () => {
    try {
      await appService.clearCart();
      setCart(null);
    } catch (error) {
      console.error("Error clearing cart:", error);
    }
  };

  const handleDateChange = (newValue) => {
    if (!newValue) return;

    let deliveryTime = new Date(newValue);

    // Устанавливаем время в пределах 12:00-23:00
    if (deliveryTime.getHours() < 12) {
      deliveryTime.setHours(12, 0, 0, 0);
    } else if (deliveryTime.getHours() >= 23) {
      deliveryTime.setHours(23, 0, 0, 0);
    }

    // Если дата сегодня, проверяем минимальное время для зоны
    if (isToday(deliveryTime) && deliveryZone) {
      const now = new Date();
      const minDeliveryTime = addMinutes(now, deliveryZone.minDeliveryMinutes);

      if (deliveryTime < minDeliveryTime) {
        deliveryTime = new Date(minDeliveryTime);

        // Проверяем, что скорректированное время не позже 23:00
        if (deliveryTime.getHours() >= 23) {
          deliveryTime.setHours(23, 0, 0, 0);
        }
      }
    }

    setDeliveryDate(deliveryTime);
  };

  const handleCheckout = async () => {
    setIsLoading(true);
    let fullAddress = `${address.city}, ${address.street}, ${address.building}`;
    if (address.entrance) fullAddress += `, подъезд ${address.entrance}`;
    if (address.apartment) fullAddress += `, кв. ${address.apartment}`;

    if (!cart || cart.items.length === 0) {
      setError(true);
      setErrorMessage('Ваша корзина пуста. Добавьте товары для оформления заказа.');
      return;
    }

    if (!address.city || !address.street || !address.building || !deliveryZone) {
      setError(true);
      setErrorMessage('Укажите полный адрес доставки');
      return;
    }

    // Проверка времени доставки
    const now = new Date();
    const hours = deliveryDate.getHours();

    // Проверяем часы работы (12:00-23:00)
    if (hours < 12 || hours > 23) {
      setError(true);
      setErrorMessage('Доставка возможна только с 12:00 до 23:00');
      return;
    }

    // Для сегодняшней даты проверяем минимальное время доставки
    if (isToday(deliveryDate)) {
      const minDeliveryTime = addMinutes(now, deliveryZone.minDeliveryMinutes);
      if (deliveryDate < minDeliveryTime) {
        setError(true);
        setErrorMessage(
          `Минимальное время доставки для ${deliveryZone.name} - ${format(minDeliveryTime, 'HH:mm')} (через ${deliveryZone.minDeliveryMinutes} минут)`
        );
        return;
      }
    }

    try {
      const orderData = {
        cart: cart.items.map((item) => ({
          productId: item.product.id,
          name: item.product.name,
          quantity: item.quantity,
          price: item.product.price,
          total: item.product.price * item.quantity
        })),
        deliveryAddress: fullAddress,
        deliveryTime: deliveryDate.toISOString(),
        totalAmount: cart.total + deliveryZone.price,
        deliveryCost: deliveryZone.price,
        ...(comment && { comment })
      };

      const orderResponse = await appService.createOrder(orderData);
      const user = JSON.parse(localStorage.getItem('user') || '{}');

      const { paymentLink, invoiceId } = await appService.generatePaymentLink({
        orderId: orderResponse.id,
        amount: orderResponse.totalAmount,
        description: `Заказ #${orderResponse.id} (${itemsLength} товаров)`,
        clientEmail: user.email,
        clientPhone: user.phoneNumber,
      });



      await appService.clearCart();

      window.location.href = paymentLink;

      setOrderSuccess({
        orderId: orderResponse.id,
        paymentLink: paymentLink,
        invoiceId: invoiceId
      });

    } catch (error) {
      console.error('Ошибка оформления заказа:', error);
      setError(true);
      setErrorMessage(
        (error).message || 'Произошла ошибка при оформлении заказа. Пожалуйста, попробуйте позже.'
      );
    } finally {
      setIsSubmitting(false);
      setIsLoading(false);
    }
  };

  const formatDeliveryDate = (date) => {
    if (isToday(date)) {
      return `Сегодня, ${format(date, 'HH:mm')}`;
    } else if (isTomorrow(date)) {
      return `Завтра, ${format(date, 'HH:mm')}`;
    } else {
      return format(date, 'EEEE, d MMMM, HH:mm', { locale: ru });
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg">
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
          <Typography variant="h6">Загрузка корзины...</Typography>
        </Box>
      </Container>
    );
  }

  if (!isAuthenticated) {
    return (
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '300px',
          textAlign: 'center',
          paddingTop: '100px'
        }}>
          <ShoppingCartIcon color="primary" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Для просмотра корзины необходимо авторизоваться
          </Typography>
          <Alert severity="info" sx={{ mb: 2, width: '100%', maxWidth: 400 }}>
            Авторизуйтесь, чтобы сохранять товары в корзине между сессиями
          </Alert>
          <Button
            variant="contained"
            color="primary"
            onClick={() => router.push('/login')}
            sx={{ mt: 2 }}
          >
            Войти в аккаунт
          </Button>
        </Box>
      </Container>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <Container maxWidth="lg">
        <Box sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          height: '300px',
          textAlign: 'center'
        }}>
          <ShoppingCartIcon color="primary" sx={{ fontSize: 60, mb: 2 }} />
          <Typography variant="h5" sx={{ color: '#ffffff' }} gutterBottom>Ваша корзина пуста</Typography>
          <Button
            variant="contained"
            color="primary"
            onClick={() => router.push('/menu')}
            sx={{ mt: 2 }}
          >
            Перейти в меню
          </Button>
        </Box>
      </Container >
    );
  }

  const deliveryPrice = deliveryZone?.price || 0;
  const totalWithDelivery = cart.total + deliveryPrice;
  const itemsLength = cart.items.length;

  return (
    <Container maxWidth="lg" sx={{ py: 4, paddingTop: '100px', backgroundColor: 'rgba(0, 0, 0, 0.7)', borderRadius: '12px' }}>
      <Typography variant="h4" sx={{ color: '#ffffff', mb: 3 }} gutterBottom>
        Ваша корзина
      </Typography>

      <Grid container spacing={4}>
        <Grid item xs={12} md={8}>
          {cart.items.map((item) => (
            <div key={item.product.id}>
              <CartItem
                key={item.product.id}
                dish={item.product}
                count={item.quantity}
                onUpdate={handleUpdateCart}
                onRemove={handleRemoveFromCart}
              />
            </div>
          ))}

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 2 }}>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteSweepIcon />}
              onClick={handleClearCart}
              sx={{
                color: '#ff5252',
                borderColor: '#ff5252',
                '&:hover': {
                  borderColor: '#ff1744',
                  backgroundColor: 'rgba(255, 23, 68, 0.08)'
                }
              }}
            >
              Очистить корзину
            </Button>
          </Box>

          <Box sx={{ mt: 4 }}>
            <Typography variant="h6" sx={{ color: '#ffffff', mb: 2 }} gutterBottom>
              Данные для доставки
            </Typography>

            {['city', 'street', 'building', 'entrance', 'apartment'].map((field) => (
              <TextField
                key={field}
                label={
                  field === 'city' ? 'Город' :
                    field === 'street' ? 'Улица' :
                      field === 'building' ? 'Дом' :
                        field === 'entrance' ? 'Подъезд' : 'Квартира'
                }
                fullWidth
                value={address[field]}
                onChange={handleAddressChange(field)}
                sx={{
                  mb: 3,
                  '& .MuiInputLabel-root': { color: '#b0bec5' },
                  '& .MuiOutlinedInput-root': {
                    '& fieldset': { borderColor: '#424242' },
                    '&:hover fieldset': { borderColor: '#616161' },
                    '&.Mui-focused fieldset': { borderColor: '#90caf9' }
                  },
                  '& .MuiInputBase-input': { color: '#ffffff' },
                  '& .MuiFormHelperText-root': { color: '#b0bec5' }
                }}
                required={field === 'city' || field === 'street' || field === 'building'}
                helperText={
                  field === 'city' ? 'Введите город' :
                    field === 'street' ? 'Введите улицу' :
                      field === 'building' ? 'Номер дома' : 'Необязательно'
                }
              />
            ))}

            {/* <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
              <DateTimePicker
                label="Дата и время доставки"
                value={deliveryDate}
                onChange={handleDateChange}
                minDateTime={isToday(deliveryDate) ? addMinutes(new Date(), deliveryZone?.minDeliveryMinutes || 60) : undefined}
                minutesStep={1}
                shouldDisableTime={(timeValue, clockType) => clockType === 'hours' && (timeValue < 12 || timeValue > 23)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    sx={{
                      '& .MuiInputLabel-root': { color: '#b0bec5' },
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': { borderColor: '#424242' },
                        '&:hover fieldset': { borderColor: '#616161' },
                        '&.Mui-focused fieldset': { borderColor: '#90caf9' }
                      },
                      '& .MuiInputBase-input': { color: '#ffffff' },
                      '& .MuiFormHelperText-root': { color: '#b0bec5' }
                    }}
                    helperText={
                      deliveryZone
                        ? isToday(deliveryDate)
                          ? `Доставка с 12:00 до 23:00. Минимальное время для вашей зоны: через ${deliveryZone.minDeliveryMinutes} минут`
                          : 'Доставка доступна с 12:00 до 23:00'
                        : "Сначала укажите адрес доставки"
                    }
                  />
                )}
              />
            </LocalizationProvider> */}
            <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={ru}>
              <DateTimePicker
                label="Дата и время доставки"
                value={deliveryDate}
                onChange={handleDateChange}
                minDateTime={isToday(deliveryDate) ? addMinutes(new Date(), deliveryZone?.minDeliveryMinutes || 60) : undefined}
                minutesStep={1}
                shouldDisableTime={(timeValue, clockType) => clockType === 'hours' && (timeValue < 12 || timeValue > 23)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    fullWidth
                    InputProps={{
                      ...params.InputProps,
                      endAdornment: (
                        <IconButton sx={{ color: '#ffffff' }}> {/* Белый цвет иконки */}
                          {params.InputProps?.endAdornment}
                        </IconButton>
                      )
                    }}
                    sx={{
                      '& .MuiInputLabel-root': { color: '#b0bec5' },
                      '& .MuiOutlinedInput-root': {
                        '& fieldset': { borderColor: '#424242' },
                        '&:hover fieldset': { borderColor: '#616161' },
                        '&.Mui-focused fieldset': { borderColor: '#90caf9' }
                      },
                      '& .MuiButtonBase-root': { color: '#ffffff' },
                      '& .MuiInputBase-input': { color: '#ffffff' },
                      '& .MuiFormHelperText-root': { color: '#b0bec5' }
                    }}
                    helperText={
                      deliveryZone
                        ? isToday(deliveryDate)
                          ? `Доставка с 12:00 до 23:00. Минимальное время для вашей зоны: через ${deliveryZone.minDeliveryMinutes} минут`
                          : 'Доставка доступна с 12:00 до 23:00'
                        : "Сначала укажите адрес доставки"
                    }
                  />
                )}
              />
            </LocalizationProvider>

            <Box sx={{ mb: 3 }}>
              {deliveryZone ? (
                <Alert severity="success" sx={{ backgroundColor: '#2e7d32', color: '#ffffff' }}>
                  Адрес находится в зоне доставки: <strong>{deliveryZone.name}</strong>.
                  Стоимость доставки: <strong>{deliveryZone.price} ₽</strong>
                </Alert>
              ) : error ? (
                <Alert severity="error">
                  {errorMessage}
                </Alert>
              ) : address.city && address.street && address.building ? (
                <Alert severity="info" sx={{ backgroundColor: '#0277bd', color: '#ffffff' }}>
                  Определяем зону доставки...
                </Alert>
              ) : null}
            </Box>

            <TextField
              label="Комментарий к заказу"
              fullWidth
              multiline
              rows={3}
              variant="outlined"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{
                mb: 3,
                '& .MuiInputLabel-root': { color: '#b0bec5' },
                '& .MuiOutlinedInput-root': {
                  '& fieldset': { borderColor: '#424242' },
                  '&:hover fieldset': { borderColor: '#616161' },
                  '&.Mui-focused fieldset': { borderColor: '#90caf9' }
                },
                '& .MuiInputBase-input': { color: '#ffffff' }
              }}
            />
          </Box>
        </Grid>

        <Grid item xs={12} md={4}>
          <Box sx={{
            position: 'sticky',
            top: '100px',
            p: 3,
            border: '1px solid #424242',
            borderRadius: '8px',
            backgroundColor: 'rgba(33, 33, 33, 0.8)',
            color: '#ffffff'
          }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#ffffff' }}>
              Итого
            </Typography>

            <Box sx={{ mb: 2 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography sx={{ color: '#b0bec5' }}>Товары ({itemsLength}):</Typography>
                <Typography sx={{ color: '#ffffff' }}>{cart.total} ₽</Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography sx={{ color: '#b0bec5' }}>Доставка:</Typography>
                <Typography sx={{ color: '#ffffff' }}>
                  {deliveryZone ? `${deliveryZone.name} (${deliveryPrice} ₽)` : '—'}
                </Typography>
              </Box>
            </Box>

            <Divider sx={{ my: 2, backgroundColor: '#424242' }} />

            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
              <Typography variant="h6" sx={{ color: '#ffffff' }}>Всего:</Typography>
              <Typography variant="h6" sx={{ color: '#4caf50' }}>
                {deliveryZone ? totalWithDelivery : cart.total} ₽
              </Typography>
            </Box>

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={handleCheckout}
              disabled={!deliveryZone || isSubmitting || isLoading}
              sx={{
                backgroundColor: '#4caf50',
                color: '#ffffff',
                '&:hover': { backgroundColor: '#388e3c' },
                '&:disabled': { backgroundColor: '#424242', color: '#757575' }
              }}
            >
              {isSubmitting ? (
                <CircularProgress size={24} color="inherit" />
              ) : isLoading ? (
                <>
                  <CircularProgress size={24} color="inherit" /> {/* Индикатор загрузки */}
                  <Box component="span" sx={{ ml: 1 }}>Загрузка...</Box> {/* Текст во время загрузки */}
                </>
              ) : (
                'Оформить заказ'
              )}
            </Button>
          </Box>
        </Grid>
      </Grid>

      <Snackbar
        open={openSuccess}
        autoHideDuration={6000}
        onClose={() => setOpenSuccess(false)}
        TransitionComponent={TransitionUp}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <SuccessAlert
          icon={<CheckCircleOutline fontSize="large" />}
          onClose={() => setOpenSuccess(false)}
          sx={{ backgroundColor: '#2e7d32', color: '#ffffff' }}
        >
          <Box>
            <Typography variant="subtitle1" fontWeight={600}>
              Заказ успешно оформлен!
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Номер вашего заказа:
            </Typography>
          </Box>
        </SuccessAlert>
      </Snackbar>

      <Snackbar
        open={error}
        autoHideDuration={6000}
        onClose={() => setError(false)}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert severity="error" onClose={() => setError(false)} sx={{ backgroundColor: '#d32f2f', color: '#ffffff' }}>
          {errorMessage}
        </Alert>
      </Snackbar>
    </Container>
  );
};

export default CartComponent;