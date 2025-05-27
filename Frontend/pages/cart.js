import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import CartComponent from "../components/CartComponent/CartComponent";
import Head from 'next/head'

const Cart = () => {
    return (
        <>
            <Head>
                <title>Доставка-Поминки — корзина</title>
                <meta name="description" content="Доставка-Поминки предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
            </Head>
            <Header />
            <CartComponent />
            <Footer />
        </>
    )
}

export default Cart