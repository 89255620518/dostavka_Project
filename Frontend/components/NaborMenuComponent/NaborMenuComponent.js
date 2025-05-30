import React, { useEffect, useState } from 'react';
import styles from './style.module.css';
import { Container, Modal, Avatar, Snackbar, Alert } from "@mui/material";
import Box from "@mui/material/Box";
import Link from "next/link";
import appService from "../../api/apiNode";
import { useRouter } from "next/router";
import mini from '../../public/Image/mini.jpg';
import middle from '../../public/Image/middle.jpg';
import big from '../../public/Image/big.jpg';
import Image from 'next/image';

const arrTest = [
    {
        id: 144,
        imageUrl: mini,
        name: 'Мини',
        description: 'Рассчитан на 6-8 персон',
        weight: '~10',
        unit: 'кг',
        oldPrice: 10000,
        price: 8900,
        structure: [
            { name: 'Суп-лапша с курицей', w: '1000мл' },
            { name: 'Борщ с говядиной', w: '1000мл' },
            { name: 'Блины 12 штук', w: '780г' },
            { name: 'Картофель отварной', w: '600г' },
            { name: 'Овощи на пару', w: '600г' },
            { name: 'Хачапури по-имеретински', w: '550г (30см)' },
            { name: 'Курица отварная', w: '~1100г' },
            { name: 'Говядина отварная', w: '1000г' },
            { name: 'Кутья с изюмом', w: '1000г' },
            { name: 'Лаваш армянский', w: '300г' },
            { name: 'Хлебная корзина', w: '400г' },
            { name: 'Морс ягодный', w: '1000мл' },
            { name: 'Компот из сухофруктов', w: '1000мл' },
        ]
    },
    {
        id: 145,
        imageUrl: middle,
        name: 'Средний',
        description: 'Рассчитан на 10-12 персон',
        weight: '~25',
        unit: 'кг',
        oldPrice: 25000,
        price: 22000,
        structure: [
            { name: 'Суп-лапша с курицей', w: '1500мл' },
            { name: 'Борщ с говядиной', w: '1500мл' },
            { name: 'Блины 20 штук', w: '1300г' },
            { name: 'Оливье', w: '600г' },
            { name: 'Винегрет', w: '600г' },
            { name: 'Язычки из баклажанов жаренные с чесноком', w: '900г' },
            { name: 'Сырное ассорти', w: '400г' },
            { name: 'Селедочка на троих', w: '900г' },
            { name: 'Лобио по грузински', w: '750г' },
            { name: 'Хачапури по-имеретински', w: '1100г (30см) 2шт' },
            { name: 'Курица отварная', w: '~2200г' },
            { name: 'Говядина отварная', w: '2000г' },
            { name: 'Кутья с изюмом', w: '2000г' },
            { name: 'Лаваш армянский', w: '600г' },
            { name: 'Хлебная корзина', w: '800г' },
            { name: 'Морс ягодный', w: '4000мл' },
            { name: 'Компот из сухофруктов', w: '4000мл' },
        ]
    },
    {
        id: 146,
        imageUrl: big,
        name: 'Большой',
        description: 'Рассчитан на 25-30 персон',
        weight: '~57',
        unit: 'кг',
        price: 53000,
        oldPrice: 56000,
        structure: [
            { name: 'Суп-лапша с курицей', w: '3500мл' },
            { name: 'Борщ с говядиной', w: '3500мл' },
            { name: 'Блины 50 штук', w: '3250г' },
            { name: 'Оливье', w: '2000г' },
            { name: 'Винегрет', w: '2000г' },
            { name: 'Язычки из баклажанов жаренные с чесноком', w: '1500г' },
            { name: 'Сырное ассорти', w: '1200г' },
            { name: 'Селедочка на троих', w: '2400г' },
            { name: 'Лобио по грузински', w: '2000г' },
            { name: 'Хачапури по-имеретински', w: '1650г (30см) 3шт' },
            { name: 'Пирог осетинский с мясом', w: '2400г' },
            { name: 'Курица отварная', w: '~4400г' },
            { name: 'Говядина отварная', w: '5000г' },
            { name: 'Кутья с изюмом', w: '3500г' },
            { name: 'Лаваш армянский', w: '1500г' },
            { name: 'Хлебная корзина', w: '2000г' },
            { name: 'Морс ягодный', w: '8000мл' },
            { name: 'Компот из сухофруктов', w: '8000мл' },
        ]
    },
];

const ProductModal = ({ product, matchedProduct, onClose, quantity, onAdd, onRemove }) => (

        <Modal
            open={true}
            onClose={onClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
        >
            <Box sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                height: 500,
                backgroundColor: '#b8b8b8',
                border: '2px solid #000',
                boxShadow: 24,
                p: 4,
                borderRadius: '20px',
                display: 'flex',
                justifyContent: 'space-between'
            }}
                className={styles.modal__box}
            >
                <Box sx={{ display: 'flex' }} className={styles.box__img}>
                    <Image
                        loader={() => product.imageUrl}
                        width={300}
                        height={300}
                        alt='photo'
                        src={product.imageUrl}
                        className={styles.img}
                    />
                    <Box sx={{ margin: { md: '0 0 0 50px', xs: '0' } }}>
                        <h4 style={{ fontSize: '35px', color: 'black', textAlign: 'left' }}>
                            {product.name}
                        </h4>
                        <p style={{ fontSize: '17px', color: 'black', textAlign: 'left' }}>
                            {product.description}
                        </p>
                        <Box sx={{ display: 'flex' }}>
                            <Box sx={{ marginRight: '50px' }}>
                                <p style={{ fontSize: '18px', color: 'black' }}>
                                    {product.weight}{product.unit}
                                </p>
                                <p style={{ fontSize: '29px', color: 'black', width: '100%' }}>
                                    {product.price} Р
                                </p>
                            </Box>
                            <div className="btn-container" style={{ display: 'flex', alignItems: 'center', paddingTop: '32px' }}>
                                <button
                                    className={quantity > 0 ? styles.btn : styles.none}
                                    onClick={() => onRemove(product)}
                                >
                                    -
                                </button>
                                <button
                                    className={styles.btn}
                                    onClick={() => onAdd(product)}
                                >
                                    {quantity > 0 ? quantity : "+"}
                                </button>
                            </div>
                        </Box>
                    </Box>
                </Box>
                {matchedProduct && matchedProduct.structure && (
                    <Box sx={{
                        overflow: 'auto',
                        marginLeft: { md: '50px', xs: '0' },
                    }} className={styles.box__nabor}>
                        <p id="modal-modal-title" style={{ fontSize: '1.7rem', marginBottom: '15px' }}>
                        В набор входит:
                        </p>
                        <ul style={{ width: '300px' }}>
                        {matchedProduct.structure.map((element, i) => (
                            <li key={i} className={styles.li__modal}>
                            {element.name} {element.w}
                            </li>
                        ))}
                        </ul>
                    </Box>
                )}
            </Box>
        </Modal>
    );


const DetailButton = ({ onClick, isActive }) => (
    <button
        onClick={onClick}
        className={`${styles.btn__info} ${isActive ? styles.active : ''}`}
        aria-label={isActive ? 'Закрыть подробности' : 'Показать подробности'}
    >
        {isActive ? 'Скрыть' : 'Подробнее'}
    </button>
);

export const NaborMenuComponent = () => {
    const [modal, setModal] = useState(null);
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [accessToken, setAccessToken] = useState(null);
    const [snackbar, setSnackbar] = useState({
        open: false,
        message: "",
        severity: "info"
    });
    const router = useRouter();

    const showNotification = (message, severity = "info") => {
        setSnackbar({
            open: true,
            message,
            severity
        });
    };

    const handleCloseSnackbar = (event, reason) => {
        if (reason === 'clickaway') {
        return;
        }
        setSnackbar(prev => ({ ...prev, open: false }));
    };

    // Загрузка продуктов и корзины
    useEffect(() => {
        const fetchData = async () => {
            try {
                // Получаем все категории
                const categoriesRes = await appService.getCategories();

                // Находим категорию "Наборы"
                const naborCategory = categoriesRes.categories?.find(
                    cat => cat.name.toLowerCase().includes('наборы')
                );

                if (!naborCategory) {
                    throw new Error('Категория "Наборы" не найдена');
                }

                // Получаем продукты из категории "Наборы"
                const productsRes = await appService.getProducts();
                const naborProducts = productsRes.products.filter(
                    product => product.categoryId === naborCategory.id
                );

                setProducts(naborProducts);

                if (typeof window !== 'undefined') {
                    const token = localStorage.getItem('accessToken');
                    setAccessToken(token);

                    if (token) {
                    // Загрузка корзины с сервера
                        const cartRes = await appService.getCart();
                        setCartItems(cartRes.items || []);
                    }
                }
            } catch (err) {
                console.error("Ошибка загрузки данных:", err);
                setError(err.message || 'Ошибка загрузки данных');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);
    const handleModal = (id) => setModal(id);
    const handleClose = () => setModal(null);

    const getItemQuantity = (id) => {
        const item = cartItems.find(item => item.productId === id);
        return item ? item.quantity : 0;
    };

    const addToCart = async (product) => {
        if (!accessToken) {
            showNotification("Для добавления товаров в корзину необходимо авторизоваться", "warning");
            setTimeout(() => {
                router.push('/login');
            }, 300);
            return
        }
        try {
            await appService.addToCart(product.id);
            const newQuantity = getItemQuantity(product.id) + 1;

            setCartItems(prevItems => {
                const existingItem = prevItems.find(item => item.productId === product.id);
                return existingItem
                    ? prevItems.map(item =>
                        item.productId === product.id
                            ? { ...item, quantity: newQuantity }
                            : item
                    )
                    : [...prevItems, { productId: product.id, quantity: 1, product }];
            });
            showNotification("Товар добавлен в корзину", "success");
        } catch (error) {
            console.error("Ошибка добавления в корзину:", error);
            showNotification("Ошибка при добавлении в корзину", "error");
        }
    };

    const removeFromCart = async (product) => {
        if (!accessToken) {
            showNotification("Для изменения корзины необходимо авторизоваться", "warning");
            return;
        }
        try {
            const currentQuantity = getItemQuantity(product.id);

            if (currentQuantity <= 1) {
                // Удаляем товар из корзины
                await appService.removeFromCart(product.id);
                setCartItems(prevItems => prevItems.filter(item => item.productId !== product.id));
                showNotification("Товар удален из корзины", "info");
            } else {
                // Уменьшаем количество
                const newQuantity = currentQuantity - 1;
                await appService.updateCartItem(product.id, newQuantity);

                setCartItems(prevItems =>
                    prevItems.map(item =>
                        item.productId === product.id
                            ? { ...item, quantity: newQuantity }
                            : item
                    )
                );
            }
        } catch (error) {
            console.error("Ошибка удаления из корзины:", error);
            showNotification("Ошибка при удалении из корзины", "error");
        }
    };

    if (loading) {
        return <div>Загрузка...</div>;
    }

    return (
        <Container>
            <Box className={styles.box}>
                <Box className={styles.box__title}>
                    <div className={styles.border} />
                    <h2 className={styles.title}>Готовые наборы</h2>
                    <div className={styles.border} />
                </Box>
                <p className={styles.text}>Выберите подходящий вам набор блюд, согласно количеству гостей</p>
            </Box>
            <Box sx={{ width: "100%", margin: "36px auto 39px auto", textAlign: "center" }}>
                <Link href="/menu" className={styles.btn_link}>
                    <span className={styles.btn_link}>Перейти в меню</span>
                </Link>
            </Box>
            <Box className={styles.nabor}>
                {products.map((product) => {
                    const quantity = getItemQuantity(product.id);
                    const isModalOpen = modal === product.id;

                    return (
                        <Box key={product.id} className={styles.card}>
                            <Image
                                loader={() => product.imageUrl}
                                width={250}
                                height={300}
                                src={product.imageUrl}
                                className={styles.img}
                                alt={product.name}
                            />
                            <Box className={styles.description}>
                                <h4 className={styles.card__title}>{product.name}</h4>
                                <p className={styles.card__text}>{product.description}</p>
                                <Box className={styles.box__btn}>
                                    <Box>
                                        <p className={styles.card__weight}>{product.weight}{product.unit}</p>
                                        <p className={styles.card__price}>
                                            {product.price} Р
                                        </p>
                                    </Box>
                                    <div className="btn-container">
                                        <button
                                            className={quantity > 0 ? styles.btn : styles.none}
                                            onClick={() => removeFromCart(product)}
                                        >
                                            -
                                        </button>
                                        <button
                                            className={styles.btn}
                                            onClick={() => addToCart(product)}
                                        >
                                            {quantity > 0 ? quantity : "+"}
                                        </button>
                                    </div>
                                </Box>
                                <DetailButton
                                    onClick={() => handleModal(product.id)}
                                    isActive={isModalOpen}
                                />
                            </Box>

                            {isModalOpen && (
                                <ProductModal
                                    product={product}
                                    matchedProduct={arrTest.find(item => item.name === product.name)}
                                    onClose={handleClose}
                                    quantity={quantity}
                                    onAdd={addToCart}
                                    onRemove={removeFromCart}
                                />
                            )}
                        </Box>
                    );
                })}
            </Box>
            <Snackbar
                open={snackbar.open}
                autoHideDuration={6000}
                onClose={handleCloseSnackbar}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
            >
                <Alert
                onClose={handleCloseSnackbar}
                severity={snackbar.severity}
                sx={{ width: '100%' }}
                >
                {snackbar.message}
                </Alert>
            </Snackbar>
        </Container>
    );
};