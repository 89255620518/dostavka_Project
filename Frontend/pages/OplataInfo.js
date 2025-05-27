import Footer from '../components/Footer/Footer'
import o from '../components/Footer/Oplata.module.scss'
import Header from '../components/Header/Header'
import Head from 'next/head'

export default function OplataInfo() {
    return (
        <>
            <Head>
                <title>Доставка-Поминки - оплата</title>
                <meta name="description" content="Оплата в нашем магазине" />
            </Head>
            <Header />
            <section className={o.section__oplata}>
                <div className={o.container}>

                    <p className={o.oplata__title}>
                        Оплата
                    </p>

                    <div className={o.oplata}>

                        <div className={o.oplata__item}>
                            <p className={o.oplata__text}>
                                1. Выбираем товары
                            </p>

                            <p className={o.oplata__text}>
                                2. Переходим на страницу карзины
                            </p>

                            <p className={o.oplata__text}>
                                3. Далее заполняем свои данные и заказываем
                            </p>

                            <p className={o.oplata__text}>
                                4. Если выбрали &quot;Оплата онлайн&quot;, то вы автоматически переходите на страницу онлайн оплаты
                            </p>

                            <p className={o.oplata__text}>
                                5. Так же можно отслеживать свои заказы, в правом левом углу переходите в админку и выбираете раздел &apos;Мои заказы&apos;
                            </p>
                        </div>

                        <div className={o.oplata__item}>
                            <p className={o.oplata__text}>
                                1. Чтобы сделать возврат товара, перейдите на страницу &quot;Возврат&quot;
                            </p>
                        </div>

                    </div>
                </div>
            </section>
            <Footer />
        </>
    )
}
