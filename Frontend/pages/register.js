import { useState } from "react";
import { useRouter } from "next/router";
import Head from "next/head";
import {
    Avatar,
    Button,
    CssBaseline,
    TextField,
    Link,
    Box,
    Typography,
    Container,
    Snackbar,
    Alert,
    InputAdornment,
    IconButton,
    ThemeProvider,
} from "@mui/material";
import { createTheme } from "@mui/material/styles";
import {
    LockOutlined as LockOutlinedIcon,
    Visibility as VisibilityIcon,
    VisibilityOff as VisibilityOffIcon,
    PriorityHigh as PriorityHighIcon,
} from "@mui/icons-material";
import appService from "../api/apiNode";

const theme = createTheme();

const Copyright = () => (
    <Typography variant="body2" color="text.secondary" align="center" mt={8} mb={4}>
        {"Copyright © "}
        <Link color="inherit" href="https://tyteda.ru/">
            tyteda.ru
        </Link>{" "}
        {new Date().getFullYear()}
        {"."}
    </Typography>
);

const initialValues = {
    firstName: "",
    lastName: "",
    password: "",
    email: "",
    phoneNumber: "",
    passwordRepeat: "",
};

const regexPatterns = {
    name: /^[a-zA-Zа-яА-Я'][a-zA-Zа-яА-Я-' ]+[a-zA-Zа-яА-Я']?$/,
    phone: /^\+7[\d\(\)\s\-]{10,15}$/,
    email: /[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?/,
};

export default function Register() {
    const router = useRouter();
    const [values, setValues] = useState(initialValues);
    const [showPassword, setShowPassword] = useState(false);
    const [showPasswordRepeat, setShowPasswordRepeat] = useState(false);
    const [error, setError] = useState({ isError: false, message: "" });
    const [success, setSuccess] = useState({ isSuccess: false, message: "" });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setValues({ ...values, [name]: value });
    };

    const handlePhoneChange = (e) => {
        let value = e.target.value.replace(/\D/g, "");

        if (!value.startsWith("7") && value !== "") {
            value = "7" + value;
        }

        if (value.length > 11) {
            value = value.slice(0, 11);
        }

        let formatted = "+7";
        if (value.length > 1) formatted += ` (${value.slice(1, 4)}`;
        if (value.length > 4) formatted += `) ${value.slice(4, 7)}`;
        if (value.length > 7) formatted += `-${value.slice(7, 9)}`;
        if (value.length > 9) formatted += `-${value.slice(9, 11)}`;

        setValues({ ...values, phoneNumber: formatted });
    };

    const validateField = (name, value) => {
        switch (name) {
            case "firstName":
            case "lastName":
                return regexPatterns.name.test(value);
            case "phoneNumber":
                return regexPatterns.phone.test(value);
            case "email":
                return regexPatterns.email.test(value);
            case "password":
            case "passwordRepeat":
                return value.length >= 6 && values.password === values.passwordRepeat;
            default:
                return true;
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;

        if (value === "") return;

        const isValid = validateField(name, value);

        if (!isValid) {
            let message = "";
            switch (name) {
                case "firstName":
                    message = "Проверьте правильность написания имени";
                    break;
                case "lastName":
                    message = "Проверьте правильность написания фамилии";
                    break;
                case "phoneNumber":
                    message = "Проверьте правильность написания номера телефона";
                    break;
                case "email":
                    message = "Проверьте правильность написания Email";
                    break;
                case "password":
                case "passwordRepeat":
                    message = value.length < 5
                        ? "Пароль должен быть длиннее 5 символов"
                        : "Пароли не совпадают";
                    break;
            }
            setError({ isError: true, message });
        } else {
            setError({ isError: false, message: "" });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (values.password !== values.passwordRepeat) {
            setError({ isError: true, message: "Пароли не совпадают" });
            return;
        }

        try {
            localStorage.getItem('accessToken', response.accessToken);
            localStorage.getItem('refreshToken', response.refreshToken);

            const phoneToSend = values.phoneNumber.replace(/\D/g, '');

            await appService.register({
                firstName: values.firstName,
                lastName: values.lastName,
                phoneNumber: phoneToSend,
                email: values.email,
                password: values.password,
            });

            localStorage.setItem('accessToken', response.accessToken);
            localStorage.setItem('refreshToken', response.refreshToken);

            setSuccess({ isSuccess: true, message: "Пользователь успешно зарегистрирован" });
            setTimeout(() => router.push("/login"), 2000);
        } catch (err) {
            console.error("Ошибка при регистрации:", err);
            // Обрабатываем конкретную ошибку о существующем пользователе
            if (err.message && err.message.includes("Пользователь с этим email уже зарегистрирован")) {
                setError({ isError: true, message: "Пользователь с таким email уже существует" });
            } else {
                setError({ isError: true, message: "Ошибка соединения с сервером" });
            }
        }
    };

    const Notification = ({ type, message }) => (
        <Box
            sx={{
                position: "fixed",
                bottom: 20,
                left: "50%",
                transform: "translateX(-50%)",
                width: 300,
                height: 70,
                bgcolor: type === "error" ? "error.main" : "success.main",
                color: "white",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                borderRadius: "20px",
                gap: 2,
            }}
        >
            <PriorityHighIcon />
            <Typography>{message}</Typography>
        </Box>
    );

    return (
        <ThemeProvider theme={theme}>
            <Head>
                <title>Доставка-Поминки - регистрация</title>
                <meta name="viewport" content="initial-scale=1.0, width=device-width" />
            </Head>

            <Container component="main" maxWidth="xs">
                <CssBaseline />

                <Box
                    sx={{
                        mt: 8,
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        p: 3,
                        bgcolor: "background.paper",
                        borderRadius: "15px",
                        boxShadow: 3,
                    }}
                >
                    <Avatar sx={{ m: 1, bgcolor: "secondary.main" }}>
                        <LockOutlinedIcon />
                    </Avatar>

                    <Typography component="h1" variant="h5">
                        Регистрация
                    </Typography>

                    <Box component="form" noValidate onSubmit={handleSubmit} sx={{ mt: 1, width: "100%" }}>
                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="firstName"
                            label="Имя"
                            name="firstName"
                            autoComplete="given-name"
                            value={values.firstName}
                            onChange={handleChange}
                            onFocus={() => setError({ isError: false, message: "" })}
                            onBlur={handleBlur}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="lastName"
                            label="Фамилия"
                            name="lastName"
                            autoComplete="family-name"
                            value={values.lastName}
                            onChange={handleChange}
                            onFocus={() => setError({ isError: false, message: "" })}
                            onBlur={handleBlur}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="phoneNumber"
                            label="Телефон"
                            name="phoneNumber"
                            placeholder="+7 (___) ___-__-__"
                            autoComplete="tel"
                            value={values.phoneNumber}
                            onChange={handlePhoneChange}
                            onFocus={() => {
                                setError({ isError: false, message: "" });
                                if (!values.phoneNumber) {
                                    setValues({ ...values, phoneNumber: "+7" });
                                }
                            }}
                            onBlur={handleBlur}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            id="email"
                            label="Email"
                            name="email"
                            autoComplete="email"
                            type="email"
                            value={values.email}
                            onChange={handleChange}
                            onFocus={() => setError({ isError: false, message: "" })}
                            onBlur={handleBlur}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="password"
                            label="Пароль"
                            type={showPassword ? "text" : "password"}
                            id="password"
                            autoComplete="new-password"
                            value={values.password}
                            onChange={handleChange}
                            onFocus={() => setError({ isError: false, message: "" })}
                            onBlur={handleBlur}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPassword(!showPassword)}
                                            edge="end"
                                        >
                                            {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            margin="normal"
                            required
                            fullWidth
                            name="passwordRepeat"
                            label="Повторите пароль"
                            type={showPasswordRepeat ? "text" : "password"}
                            id="passwordRepeat"
                            autoComplete="new-password"
                            value={values.passwordRepeat}
                            onChange={handleChange}
                            onFocus={() => setError({ isError: false, message: "" })}
                            onBlur={handleBlur}
                            InputProps={{
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton
                                            onClick={() => setShowPasswordRepeat(!showPasswordRepeat)}
                                            edge="end"
                                        >
                                            {showPasswordRepeat ? <VisibilityOffIcon /> : <VisibilityIcon />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <Button
                            type="submit"
                            fullWidth
                            variant="contained"
                            sx={{ mt: 3, mb: 2 }}
                        >
                            Зарегистрироваться
                        </Button>
                    </Box>

                    <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
                        <Typography variant="body1">Уже зарегистрированы?</Typography>
                        <Link href="/login" color="error.main" variant="body1">
                            Вход
                        </Link>
                    </Box>
                </Box>

                <Copyright />

                {error.isError && <Notification type="error" message={error.message} />}
                {success.isSuccess && <Notification type="success" message={success.message} />}
            </Container>
        </ThemeProvider>
    );
}