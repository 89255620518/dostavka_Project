import { useState, useEffect, useCallback } from 'react';
import {
    Container,
    Drawer,
    Button,
    Box,
    IconButton
} from "@mui/material";
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import PhoneIcon from '@mui/icons-material/Phone';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import Link from "next/link";
import { useRouter } from 'next/router';
import { useAppDispatch, useAppSelector } from "../../redux/hooks.ts";
import { setCounter } from './headerSlice';
import styles from './style.module.css';
import appService from '../../api/apiNode.js';

const Header = () => {
    const dispatch = useAppDispatch();
    const [menu, setMenu] = useState(false);
    const cartItems = useAppSelector(state => state.cart.cartItems);
    const router = useRouter();
    const [accessToken, setAccessToken] = useState(null);
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(null);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = localStorage.getItem('accessToken');
            const userData = localStorage.getItem('user');
            setAccessToken(token);
            setUser(userData);

            // Загружаем корзину только если пользователь авторизован
            if (token) {
                const fetchCart = async () => {
                    try {
                        const cartData = await appService.getCart();
                        setCartCount(cartData.items.length);
                    } catch (error) {
                        console.error("Error loading cart:", error);
                        setCartCount(0);
                    }
                };
                fetchCart();
            }
        }
    }, []);

    // Обновление счетчика корзины
    useEffect(() => {
        const fetchData = async () => {
            if (accessToken) {
                await loadCart();
            }
        };

        fetchData();
    }, [loadCart]);

    const loadCart = useCallback(async () => {
        try {
        const cartData = await appService.getCart();
        setCartCount(cartData.items.length);
        } catch (error) {
        console.error("Ошибка загрузки корзины:", error);
        }
    }, []);

    // Обновляем корзину при изменении (например, после добавления товара)
    const updateCartCount = (newCount) => {
        setCartCount(newCount);
    };

    // Эффект для фиксированного хедера при скролле
    useEffect(() => {
        const nav = document.getElementById('header');
        if (!nav) return;

        const handleScroll = () => {
            if (window.pageYOffset > 0) {
                nav.style.cssText = `
                    background: rgb(15, 19, 26, 0.5);
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-around;
                    position: fixed;
                    width: 100%;
                    top: 0;
                    left: 0;
                    padding: 10px 0;
                    z-index: 99999;
                    backdrop-filter: blur(10px);
                    border-bottom: 1px solid #0F131A;
                    align-items: center;
                `;
            } else {
                nav.style.cssText = `
                    background: none;
                    margin: 0 auto;
                    display: flex;
                    flex-direction: column;
                    justify-content: space-around;
                    position: fixed;
                    width: 100%;
                    top: 0;
                    left: 0;
                    padding: 10px 0;
                    align-items: center;
                `;
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleMenu = useCallback(() => {
        setMenu(prev => !prev);
    }, []);

    // Стили вынесены в объект для лучшей читаемости
    const style = {
        btn: {
            color: '#fff',
            textDecoration: 'none',
            margin: '0 15px',
            fontSize: '23px',
            fontWeight: '400',
            cursor: 'pointer'
        },
        btnActive: {
            color: '#fff',
            textDecoration: 'none',
            margin: '0 15px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer'
        },
        btnDiliv: {
            color: '#fff',
            textDecoration: 'none',
            margin: '0 15px',
            fontSize: '23px',
            fontWeight: '400',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
        },
        btnDilivActive: {
            color: '#fff',
            textDecoration: 'none',
            margin: '0 15px',
            fontSize: '23px',
            fontWeight: '600',
            cursor: 'pointer',
            whiteSpace: 'nowrap'
        },
        btnMenu: {
            color: '#fff',
            textDecoration: 'none',
            margin: '15px 0',
            fontSize: '18px',
            fontWeight: '400',
            cursor: 'pointer'
        },
        btnMenuActive: {
            color: '#fff',
            textDecoration: 'none',
            margin: '15px 0',
            fontSize: '18px',
            fontWeight: '600',
            cursor: 'pointer'
        },
        count: {
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            background: 'red',
            borderRadius: '50%',
            width: '20px',
            height: '20px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            fontSize: '12px',
            fontWeight: 'bold'
        }
    };

    return (
        <Container style={{ position: 'relative' }}>
            <Box className={styles.container} id='header'>
                <Link href='/' passHref>
                    <Box sx={{
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <div className={`${styles.logo} ${styles.hover} ${styles.margin_logg}`} />
                    </Box>
                </Link>

                <IconButton
                    onClick={toggleMenu}
                    sx={{ display: { xs: 'flex', md: 'none', width: '100%' } }}
                    aria-label="Меню"
                >
                    <MenuIcon style={{ color: "white" }} />
                </IconButton>

                <Box sx={{
                    display: { xs: 'none', md: 'flex' },
                    alignItems: 'center',
                    width: '100%',
                    justifyContent: 'space-evenly'
                }}>
                    <Link href='/' passHref>
                        <Box component="span" className={styles.hover}
                            sx={router.asPath === '/' ? style.btnActive : style.btn}>
                            Главная
                        </Box>
                    </Link>

                    <Link href='/delivery' passHref>
                        <Box component="span" className={styles.hover}
                            sx={router.asPath === '/delivery' ? style.btnDilivActive : style.btnDiliv}>
                            Оплата и доставка
                        </Box>
                    </Link>

                    <Link href='/contacts' passHref>
                        <Box component="span" className={styles.hover}
                            sx={router.asPath === '/contacts' ? style.btnActive : style.btn}>
                            Контакты
                        </Box>
                    </Link>

                    <Link href="tel:+74951396444" passHref>
                        <IconButton className={styles.phoneLink} aria-label="Телефон">
                            <PhoneIcon className={styles.phoneIcon} />
                        </IconButton>
                    </Link>

                    {/* Блок авторизации/корзины */}
                    {accessToken ? (
                        <>
                            <Link href='/cart' passHref>
                                <IconButton sx={{ color: '#fff', marginRight: '20px', position: 'relative' }}>
                                    <ShoppingCartIcon />
                                    {cartCount > 0 && (
                                        <Box sx={style.count}>{cartCount}</Box>
                                    )}
                                </IconButton>
                            </Link>

                            <Link href='/cabinet' passHref>
                                <IconButton sx={{ color: '#fff' }}>
                                    <AccountCircleIcon />
                                </IconButton>
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link href='/login' passHref>
                                <Button
                                    variant="outlined"
                                    sx={{
                                        color: 'white',
                                        borderColor: 'white',
                                        marginRight: '15px'
                                    }}
                                >
                                    Вход
                                </Button>
                            </Link>

                            <Link href='/register' passHref>
                                <Button
                                    variant="contained"
                                    sx={{
                                        backgroundColor: 'white',
                                        color: 'black',
                                        '&:hover': {
                                            backgroundColor: '#e0e0e0'
                                        }
                                    }}
                                >
                                    Регистрация
                                </Button>
                            </Link>
                        </>
                    )}
                </Box>
            </Box>

            {/* Мобильное меню */}
            <Drawer
                anchor="right"
                open={menu}
                onClose={toggleMenu}
                sx={{
                    '& .MuiDrawer-paper': {
                        background: 'linear-gradient(183.65deg, #0F131A 19.64%, #797777 80.16%)',
                        width: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        paddingTop: '93px'
                    }
                }}
            >
                <IconButton
                    onClick={toggleMenu}
                    sx={{
                        position: 'absolute',
                        top: '15px',
                        right: '15px'
                    }}
                    aria-label="Закрыть меню"
                >
                    <CloseIcon style={{ color: 'white' }} />
                </IconButton>

                {accessToken ? (
                    <>
                        <Link href='/cabinet' passHref>
                            <Box component="span"
                                sx={router.asPath === '/cabinet' ? style.btnMenuActive : style.btnMenu}>
                                Личный кабинет
                            </Box>
                        </Link>

                        <Link href='/cart' passHref>
                            <Box component="span"
                                sx={router.asPath === '/cart' ? style.btnMenuActive : style.btnMenu}>
                                Корзина ({cartCount})
                            </Box>
                        </Link>
                    </>
                ) : (
                    <>
                        <Link href='/login' passHref>
                            <Box component="span"
                                sx={router.asPath === '/login' ? style.btnMenuActive : style.btnMenu}>
                                Вход
                            </Box>
                        </Link>

                        <Link href='/register' passHref>
                            <Box component="span"
                                sx={router.asPath === '/register' ? style.btnMenuActive : style.btnMenu}>
                                Регистрация
                            </Box>
                        </Link>
                    </>
                )}

                <Link href='/' passHref>
                    <Box component="span"
                        sx={router.asPath === '/' ? style.btnMenuActive : style.btnMenu}>
                        Главная
                    </Box>
                </Link>

                <Link href='/delivery' passHref>
                    <Box component="span"
                        sx={router.asPath === '/delivery' ? style.btnMenuActive : style.btnMenu}>
                        Оплата и доставка
                    </Box>
                </Link>

                <Link href='/contacts' passHref>
                    <Box component="span"
                        sx={router.asPath === '/contacts' ? style.btnMenuActive : style.btnMenu}>
                        Контакты
                    </Box>
                </Link>

                <Box sx={{ marginTop: '30px' }}>
                    <Link href='/' passHref>
                        <div className={styles.logo} />
                    </Link>
                </Box>
            </Drawer>
        </Container>
    );
};

export default Header;