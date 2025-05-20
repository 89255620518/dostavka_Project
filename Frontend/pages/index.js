import React, { useEffect } from 'react';
import Head from 'next/head'
import Header from "../components/Header/Header";
import { StartScreen } from "../components/StartScreen/StartScreen";
import About from "../components/About/About";
import { Contacts } from "../components/Contacts/Contacts";
import Footer from "../components/Footer/Footer";
import Box from "@mui/material/Box";

export default function Home() {
  useEffect(() => {
    const refreshToken = localStorage.getItem('refreshToken');
    console.log(refreshToken, 'ssss')
  }, [])

  return (
    <>
      <Head>
        <title>Поминки-Доставка — забота о ваших близких в трудные времена</title>
        <meta name="description" content="Поминки-Доставка предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
      </Head>
      <Header />
      <StartScreen />
      <About />
      <Contacts />
      <Box sx={{ marginTop: { md: '-80px', xs: '500px' } }}>
        <Footer />
      </Box>
    </>
  )
}
