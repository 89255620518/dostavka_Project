import o from '../components/Footer/OplataPr.module.scss';
import Image from 'next/image';
import carta from '../components/Footer/image/oplataBK.jpg';
import visa from '../components/Footer/image/visa.jpg';
import Header from '../components/Header/Header.js';
import Footer from '../components/Footer/Footer.js';
import Head from 'next/head';

export default function OplataPrav() {
    return (
        <>
            <Head>
                <title>Доставка-Поминки - Правила оплаты</title>
                <meta name="description" content="Правила оплаты в нашем магазине" />
            </Head>

            <Header />
            <section className={o.section__oplata}>
                <div className={o.container}>
                    <h1 className={o.oplata__title}>
                        Правила оплаты
                    </h1>

                    <div className={o.oplata}>
                        <div className={o.oplata__item}>
                            <p className={o.oplata__text}>
                                К оплате принимаются платежные карты: VISA Inc, MasterCard WorldWide, МИР.
                            </p>

                            <p className={o.oplata__text}>
                                Для оплаты товара банковской картой при оформлении заказа в интернет-магазине выберите способ
                                оплаты: банковской картой.
                            </p>

                            <p className={o.oplata__text}>
                                При оплате заказа банковской картой, обработка платежа происходит на авторизационной странице
                                банка, где Вам необходимо ввести данные Вашей банковской карты:
                            </p>

                            <ul className={o.oplata__list}>
                                <li className={o.oplata__listItem}>Тип карты</li>
                                <li className={o.oplata__listItem}>Номер карты</li>
                                <li className={o.oplata__listItem}>Срок действия карты (указан на лицевой стороне карты)</li>
                                <li className={o.oplata__listItem}>Имя держателя карты (латинскими буквами, точно также как указано на карте)</li>
                                <li className={o.oplata__listItem}>CVC2/CVV2 код</li>
                            </ul>

                            <div className={o.oplata__imageWrapper}>
                                <Image
                                    src={carta}
                                    alt="Пример банковской карты с указанием реквизитов"
                                    className={o.oplata__img}
                                    priority
                                />
                            </div>

                            <p className={o.oplata__text}>
                                Если Ваша карта подключена к услуге 3D-Secure, Вы будете автоматически переадресованы на страницу банка, выпустившего карту, для прохождения процедуры аутентификации. Информацию о правилах и методах дополнительной идентификации уточняйте в Банке, выдавшем Вам банковскую карту.
                            </p>

                            <p className={o.oplata__text}>
                                Безопасность обработки интернет-платежей через платежный шлюз банка гарантирована
                                международным сертификатом безопасности PCI DSS. Передача информации происходит с
                                применением технологии шифрования SSL. Эта информация недоступна посторонним лицам.
                            </p>
                        </div>

                        <div className={o.oplata__item}>
                            <h2 className={o.oplata__subtitle}>
                                Советы и рекомендации по необходимым мерам безопасности проведения платежей с
                                использованием банковской карты:
                            </h2>

                            <ul className={o.oplata__list}>
                                <li className={o.oplata__listItem}>
                                    <strong>Берегите свои пластиковые карты</strong> так же, как бережете наличные деньги. Не забывайте их в
                                    машине, ресторане, магазине и т.д.
                                </li>
                                <li className={o.oplata__listItem}>
                                    Никогда <strong>не передавайте полный номер своей кредитной карты</strong> по телефону каким-либо лицам
                                    или компаниям
                                </li>
                                <li className={o.oplata__listItem}>
                                    Всегда имейте под рукой номер телефона для экстренной связи с банком, выпустившим вашу карту,
                                    и в случае ее утраты немедленно свяжитесь с банком
                                </li>
                                <li className={o.oplata__listItem}>
                                    Вводите реквизиты карты только при совершении покупки. Никогда не указывайте их по каким-то
                                    другим причинам.
                                </li>
                            </ul>

                            <div className={o.oplata__imageWrapper}>
                                <Image
                                    src={visa}
                                    className={o.oplata__img}
                                    alt="Логотипы платежных систем Visa, Mastercard и Мир"
                                    priority
                                />
                            </div>
                        </div>
                    </div>

                    <div className={o.reqviziti}>
                        <h2 className={o.oplata__title}>Реквизиты</h2>

                        <div className={o.tableWrapper}>
                            <table className={o.table}>
                                <tbody>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Название компании</td>
                                        <td className={o.td}>ООО &quot;ЭкоСтар&quot;</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>ИНН</td>
                                        <td className={o.td}>5041214554</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>ОГРН</td>
                                        <td className={o.td}>1235000052330</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Телефон:</td>
                                        <td className={o.td}>+7 (968) 091-55-53</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Режим работы:</td>
                                        <td className={o.td}>11:00 - 23:00</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Почтовый адрес:</td>
                                        <td className={o.td}>г. Москва, ул. Сталеваров, д. 14, корпус 1</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Физический адрес:</td>
                                        <td className={o.td}>г. Москва, ул. Сталеваров, д. 14, корпус 1</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>Юридический адрес:</td>
                                        <td className={o.td}>143960, Московская область, г. Реутов, ул. Гагарина, дом 40, кв. 100</td>
                                    </tr>
                                    <tr className={o.tr}>
                                        <td className={o.td}>e-mail:</td>
                                        <td className={o.td}>info@tyteda.ru</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}