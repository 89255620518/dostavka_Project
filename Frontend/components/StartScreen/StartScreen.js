import { useState } from 'react'
import { Container } from "@mui/material";
import Box from "@mui/material/Box";
import Image from 'next/image';
import banner from '../../public/Image/Баннер.png';

import style from './style.module.css'
import Link from 'next/link'

export const StartScreen = () => {
    const [hover, setHover] = useState(0)

    return (
        <Container className={style.container}>
            <Box>
                <Box className={style.box}>
                    <div className={style.border} />
                    <Image src={banner} className={style.container_img} />
                    <h3 className={style.title}>Доставка поминальных обедов</h3>
                    <div className={style.border} />
                </Box>
                <p className={style.text}>
                    Мы возьмем на себя все трудности по организации поминального обеда с соблюдением всех традиций. Доставим домой, на кладбище, в офис
                </p>
            </Box>
            <Box className={style.box2}>
                <Box
                    component={Link}
                    href='/menu'
                    onMouseEnter={() => setHover(1)}
                    onMouseLeave={() => setHover(0)}
                    sx={{ textDecoration: 'none' }}
                >
                    <Box className={style.boxImg1}>
                        <div className={style.hover} />
                        {hover === 1 ? (
                            <span className={style.hover__btn}>Смотреть меню</span>
                        ) : (
                            <>
                                <p className={style.cardTitle}>НАШЕ МЕНЮ</p>
                                <p className={style.cardText}>
                                    Выбирайте понравившиеся блюда и добавляйте их в корзину
                                </p>
                            </>
                        )}
                    </Box>
                </Box>

                <Box
                    component={Link}
                    href='/nabor'
                    onMouseEnter={() => setHover(2)}
                    onMouseLeave={() => setHover(0)}
                    sx={{ textDecoration: 'none' }}
                >
                    <Box className={style.boxImg2}>
                        <div className={style.hover} />
                        {hover === 2 ? (
                            <span className={style.hover__btn}>Смотреть наборы</span>
                        ) : (
                            <>
                                <p className={style.cardTitle}>ГОТОВЫЕ НАБОРЫ</p>
                                <p className={style.cardText}>
                                    Выберите подходящий вам набор блюд, согласно количеству гостей
                                </p>
                            </>
                        )}
                    </Box>
                </Box>
            </Box>
        </Container>
    )
}
