import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import CssBaseline from "@mui/material/CssBaseline";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import { Alert, Snackbar, IconButton, InputAdornment } from "@mui/material";
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import NextLink from "next/link";
import appService from '../api/apiNode.js';
import CircularProgress from '@mui/material/CircularProgress';

const theme = createTheme();

export default function SignIn() {
  const [toast, setToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("Неверный email или пароль");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  


  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  const handleMouseDownPassword = (event) => {
    event.preventDefault();
  };

  // Страница SignIn

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    const formData = new FormData(event.currentTarget);

    try {
      const credentials = {
        email: formData.get('email'),
        password: formData.get('password'),
      };

      // Используем appService для логина
      const response = await appService.login(credentials);

      // Сохраняем токены и данные пользователя
      localStorage.setItem("accessToken", response.accessToken);
      localStorage.setItem("refreshToken", response.refreshToken);
      localStorage.setItem("user", JSON.stringify(response.user));

      // Сохраняем время истечения токенов
      const tokenData = {
        accessToken: response.accessToken,
        refreshToken: response.refreshToken,
        accessTokenExpires: Date.now() + 15 * 60 * 1000, // 15 минут
        refreshTokenExpires: Date.now() + 15 * 24 * 60 * 60 * 1000, // 15 дней
      };
      localStorage.setItem("tokenData", JSON.stringify(tokenData));

      // Запускаем проверку токена
      startTokenCheck();

      // Перенаправляем в зависимости от роли
      if (response.user.role === 'admin') {
        await router.push("/admin");
      } else {
        await router.push("/");
      }
    } catch (err) {
        setToastMessage(err instanceof Error ? err.message : "Ошибка входа");
        setToast(true);
    } finally {
        setIsLoading(false); // Выключаем состояние загрузки в любом случае
    }
  };

  // Функция для проверки и обновления токена
  const startTokenCheck = () => {
    const checkInterval = setInterval(async () => {
      const tokenDataStr = localStorage.getItem("tokenData");
      if (!tokenDataStr) {
        clearInterval(checkInterval);
        return;
      }

      const tokenData = JSON.parse(tokenDataStr);
      const now = Date.now();

      // Если access token истек или скоро истечет (например, осталось меньше 5 минут)
      if (now >= tokenData.accessTokenExpires - 5 * 60 * 1000) {
        try {
          const refreshToken = localStorage.getItem("refreshToken");
          if (!refreshToken) throw new Error("No refresh token");

          // Обновляем токены
          const response = await appService.refreshToken(refreshToken);

          // Сохраняем новые токены
          localStorage.setItem("accessToken", response.accessToken);
          localStorage.setItem("refreshToken", response.refreshToken);

          // Обновляем данные о времени истечения
          const newTokenData = {
            accessToken: response.accessToken,
            refreshToken: response.refreshToken,
            accessTokenExpires: Date.now() + 15 * 60 * 1000, // 15 минут
            refreshTokenExpires: Date.now() + 15 * 24 * 60 * 60 * 1000, // 15 дней
          };
          localStorage.setItem("tokenData", JSON.stringify(newTokenData));
        } catch (error) {
          // Если не удалось обновить токен - разлогиниваем
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");
          localStorage.removeItem("tokenData");
          clearInterval(checkInterval);
          router.push("/login");
        }
      }
    }, 60 * 1000); // Проверяем каждую минуту

    return () => clearInterval(checkInterval);
  };

  return (
    <ThemeProvider theme={theme}>
      <Head>
        <title>Доставка-Поминки - авторизация</title>
        <meta name="viewport" content="initial-scale=1.0, width=device-width" />
      </Head>

      <Header />
      <Container component="main" maxWidth="xs" sx={{ paddingTop: '150px' }}>
        <CssBaseline />
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 3,
            background: "white",
            borderRadius: "15px",
            boxShadow: 3,
          }}
        >
          <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
            <LockOutlinedIcon />
          </Avatar>
          <Typography component="h1" variant="h5">
            Вход в личный кабинет
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            noValidate
            sx={{ mt: 1 }}
          >
            <TextField
              margin="normal"
              required
              fullWidth
              id="email"
              label="Email"
              name="email"
              autoComplete="email"
              autoFocus
            />
            <TextField
              margin="normal"
              required
              fullWidth
              name="password"
              label="Пароль"
              type={showPassword ? "text" : "password"}
              id="password"
              autoComplete="current-password"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleClickShowPassword}
                      onMouseDown={handleMouseDownPassword}
                      edge="end"
                      sx={{
                        '&:hover': {
                          backgroundColor: 'transparent',
                        },
                        padding: '5px',
                      }}
                    >
                      {showPassword ? (
                        <VisibilityOff sx={{ color: 'action.active' }} />
                      ) : (
                        <Visibility sx={{ color: 'action.active' }} />
                      )}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            {/* <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Войти
            </Button> */}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={isLoading} // Блокируем кнопку во время загрузки
            >
              {isLoading ? (
                <>
                  <CircularProgress size={24} color="inherit" /> {/* Индикатор загрузки */}
                  <Box component="span" sx={{ ml: 1 }}>Загрузка...</Box> {/* Текст во время загрузки */}
                </>
              ) : (
                "Войти"
              )}
            </Button>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
          <p style={{ margin: '16px 0 5px 0', fontSize: '20px' }}>Еще не зарегистрированы?</p>
          <NextLink href="/register" passHref>
            <Typography
              component="span"
              sx={{
                margin: '16px 0 16px 10px',
                fontSize: '20px',
                color: 'red',
                textDecoration: 'none',
                cursor: 'pointer'
              }}
            >
              Регистрация
            </Typography>
          </NextLink>
        </Box>
        <Snackbar
          open={toast}
          autoHideDuration={3000}
          onClose={() => setToast(false)}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "center",
          }}
        >
          <Alert
            onClose={() => setToast(false)}
            variant="filled"
            severity="error"
            sx={{ width: "100%" }}
          >
            {toastMessage}
          </Alert>
        </Snackbar>
      </Container>
      <Footer />
    </ThemeProvider>
  );
}