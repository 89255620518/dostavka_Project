import Navigator from '../components/nav/Nav';
import Head from 'next/head'
import Header from "../components/Header/Header";
import { MenuComponent } from "../components/MenuComponent/MenuComponent";
import Footer from "../components/Footer/Footer";


const Menu = () => {
  return (

    <>
      <Head>
        <title>Поминки-Доставка — меню</title>
        <meta name="description" content="Поминки-Доставка предлагает широкий выбор поминальных обедов, чтобы вы могли сосредоточиться на важном. Мы обеспечим быструю и качественную доставку, чтобы ваши близкие были окружены заботой и уважением." />
      </Head>
      <Header />
      <MenuComponent />
      <Footer />
    </>

  )
}

export default Menu;