import React from 'react'
import Header from "../components/Header/Header";
import Head from 'next/head'
import Footer from "../components/Footer/Footer";
import { NaborMenuComponent } from "../components/NaborMenuComponent/NaborMenuComponent";

const nabor = () => {
    return (
        <>
            <Head>
                <title>Доставка-Поминки — меню</title>
                <meta name="description" content="Доставка-Поминки предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
            </Head>
            <Header />
            <NaborMenuComponent />
            <Footer />
        </>
    )
}

export default nabor