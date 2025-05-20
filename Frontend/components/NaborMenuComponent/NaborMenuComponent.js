import React, { useEffect, useState } from 'react';
import styles from './style.module.css';
import { Container, Modal } from "@mui/material";
import Box from "@mui/material/Box";
import Link from "next/link";
import Image from 'next/image';
import noImage from '../../public/Image/no-camera--v1.png';
import appService from "../../api/apiNode";
import { useRouter } from "next/router";
import mini from '../../public/Image/mini.jpg';
import middle from '../../public/Image/middle.jpg';
import big from '../../public/Image/big.jpg';

const arrTest = [
    {
        id: 144,
        image: mini,
        title: 'Мини',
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
        image: middle,
        title: 'Средний',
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
        image: big,
        title: 'Большой',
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

const ProductModal = ({ product, onClose, quantity, onAdd, onRemove }) => (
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
                    loader={() => product.image.src}
                    width={300}
                    height={300}
                    alt='photo'
                    src={product.image.src}
                    className={styles.img}
                />
                <Box sx={{ margin: { md: '0 0 0 50px', xs: '0' } }}>
                    <h4 style={{ fontSize: '35px', color: 'black', textAlign: 'left' }}>
                        {product.title}
                    </h4>
                    <p style={{ fontSize: '17px', color: 'black', textAlign: 'left' }}>
                        {product.description}
                    </p>
                    <Box sx={{ display: 'flex' }}>
                        <Box sx={{ marginRight: '50px' }}>
                            <p style={{ fontSize: '18px', color: 'black' }}>
                                {product.weight}{product.unit}
                            </p>
                            <p style={{ fontSize: '29px', color: 'black', width: '100px' }}>
                                {product.price} Р
                            </p>
                        </Box>
                        <div className="btn-container" style={{ display: 'flex' }}>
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
            <Box sx={{
                overflow: 'auto',
                marginLeft: { md: '50px', xs: '0' },
            }} className={styles.box__nabor}>
                <p id="modal-modal-title" style={{ fontSize: '1.7rem', marginBottom: '15px' }}>
                    В набор входит:
                </p>
                <ul style={{ width: '300px' }}>
                    {product.structure.map((element, i) => (
                        <li key={i} className={styles.li__modal}>
                            {element.name} {element.w}
                        </li>
                    ))}
                </ul>
            </Box>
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
    const [dishes, setDishes] = useState([]);
    const [categories, setCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const router = useRouter();

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [dishesRes, categoriesRes] = await Promise.all([
                    appService.getProducts(),
                    appService.getCategories()
                ]);
                setDishes(dishesRes.products || []);
                setCategories(categoriesRes.categories || []);
            } catch (error) {
                console.error("Error fetching data:", error);
            }
        };

        fetchData();
    }, []);

    useEffect(() => {
        const savedCart = localStorage.getItem('cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cartItems));
    }, [cartItems]);

    const handleModal = (id) => setModal(id);
    const handleClose = () => setModal(null);

    const getItemQuantity = (id) => {
        const item = cartItems.find(item => item.id === id);
        return item ? item.quantity : 0;
    };

    const addToCart = (dish) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === dish.id);
            return existingItem
                ? prevItems.map(item =>
                    item.id === dish.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                )
                : [...prevItems, { ...dish, quantity: 1 }];
        });
    };

    const removeFromCart = (dish) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === dish.id);
            if (!existingItem) return prevItems;
            return existingItem.quantity === 1
                ? prevItems.filter(item => item.id !== dish.id)
                : prevItems.map(item =>
                    item.id === dish.id
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                );
        });
    };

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
                {arrTest.map((el) => {
                    const quantity = getItemQuantity(el.id);
                    const isModalOpen = modal === el.id;

                    return (
                        <Box key={el.id} className={styles.card}>
                            <Image
                                loader={() => el.image.src}
                                width={250}
                                height={300}
                                src={el.image.src}
                                className={styles.img}
                                alt='photo'
                            />
                            <Box className={styles.description}>
                                <h4 className={styles.card__title}>{el.title}</h4>
                                <p className={styles.card__text}>{el.description}</p>
                                <Box className={styles.box__btn}>
                                    <Box>
                                        <p className={styles.card__weight}>{el.weight}{el.unit}</p>
                                        <p className={styles.card__price}>
                                            {el.oldPrice !== 0 && (
                                                <span style={{ marginRight: '10px', textDecoration: 'line-through' }}>
                                                    {el.oldPrice} P <br />
                                                </span>
                                            )}
                                            {el.price} Р
                                        </p>
                                    </Box>
                                    <div className="btn-container">
                                        <button
                                            className={quantity > 0 ? styles.btn : styles.none}
                                            onClick={() => removeFromCart(el)}
                                        >
                                            -
                                        </button>
                                        <button
                                            className={styles.btn}
                                            onClick={() => addToCart(el)}
                                        >
                                            {quantity > 0 ? quantity : "+"}
                                        </button>
                                    </div>
                                </Box>
                                <DetailButton
                                    onClick={() => handleModal(el.id)}
                                    isActive={isModalOpen}
                                />
                            </Box>

                            {isModalOpen && (
                                <ProductModal
                                    product={el}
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
        </Container>
    );
};