import React from 'react'
import Footer from "../components/Footer/Footer";
import Header from "../components/Header/Header";
import { Contacts } from "../components/Contacts/Contacts";
import Head from 'next/head'
import Box from "@mui/material/Box";

const Contact = () => {
    return (
        <>
            <Head>
                <title>Доставка-Поминки — контакты</title>
                <meta name="description" content="Доставка-Поминки предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
            </Head>
            <Header />
            <Contacts />
            <Box sx={{ margin: { md: 0, xs: '400px 0 0 0' } }}>
                <Footer />
            </Box>
        </>
    )
}

export default Contact