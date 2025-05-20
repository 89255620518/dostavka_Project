import Head from "next/head";
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js';
import CabinetCompanent from "../components/CabinetCompanent/CabinetCompanent.js";


const Cabinet = () => {

    return (
        <>
            <Head>
                <title>Поминки-Доставка — личный кабинет </title>
                <meta name="description" content="Личный кабинет в нашем магазине" />
            </Head>
            <Header />
            <CabinetCompanent />
            <Footer />
        </>
    )
}

export default Cabinet;