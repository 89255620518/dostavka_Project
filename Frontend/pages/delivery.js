import React from 'react'
import Header from "../components/Header/Header";
import Maps from "../components/yaMaps/yaMaps";
import Footer from "../components/Footer/Footer";
import Box from "@mui/material/Box";
import Head from 'next/head'

const Delivery = () => {
    return (
        <>
            <Head>
                <title>Доставка-Поминки — правила доставки и оплаты</title>
                <meta name="description" content="Доставка-Поминки предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
            </Head>
            <Header />
            <Maps />
            <Box sx={{ margin: { md: 0, xs: '10px 0 0 0' } }}>
                <Footer />
            </Box>
        </>
    )
}

export default Delivery