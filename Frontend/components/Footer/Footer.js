import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.scss";
import { Box } from "@mui/material";
// Импорт изображений
import Logo from "./image/logo.svg";
import Logo2 from "./image/HorizontalLogos.png";
import vkIcon from './image/vk.svg';
import rutube from './image/rutube.svg';
import telegram from './image/telegram.svg';
import Mail from "./image/mail.svg";
import Geol from "./image/bi_geo-alt-fill.svg";
import icon_time from "./image/icon_time.svg";
import tel from "./image/tel.svg";
import img1 from "./image/footer__img1.png";
import img2 from "./image/footer__img2.png";
import img3 from "./image/footer__img3.png";
import img4 from "./image/footer__img4.png";
import img5 from "./image/footer__img5.png";
import img6 from "../../public/icons/Logo.svg";
import img8 from "./image/footer__img8.png";
import img9 from "./image/footer__img9.png";
import img10 from "./image/footer__img10.png";
import dal from "./image/022.png";
import bill from "./image/033.svg";
import stylesH from '../Header/style.module.css';

function Footer() {
  return (
    <footer className={styles.section__footer}>
      <div className={styles.container}>
        <div className={styles.footer}>
          <div className={styles.footer__logos}>
            {/* <div style={{
              width: '100%',
              maxWidth: '450px',
              height: '50px',
              position: 'relative'
            }}>
              <Image src={img6} alt="logo" fill />
            </div> */}
            <Box sx={{
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <div className={`${stylesH.logo} ${stylesH.hover} ${stylesH.margin_logg}`} />
            </Box>
            <div className={styles.bottom_text}>
              <Link href="/OplataPrav" className={styles.link}>Правила оплаты</Link>
              <Link href="/OplataInfo" className={styles.link}>Оплата</Link>
              <Link href="/ReturnInfo" className={styles.link}>Возврат</Link>
            </div>
            <Image src={Logo2} alt="logo" className={styles.footer__logo} width={400} height={50} />
          </div>

          <div className={styles.footer__info}>
            <div className={styles.footer__info_item}>
              <p className={styles.footer__info_item_title}>Контакты</p>

              <p className={styles.footer__info_itemDiv}>
                <span className={styles.footer__info_item_mode}>
                  <Image src={icon_time} alt="icon" width={20} height={20} />
                  Режим работы с 11:00 до 23:00
                </span>
              </p>

              <div className={styles.footer__info_item_geo}>
                <Image src={Geol} alt="svg" width={20} height={20} />
                <p className={styles.footer__info_item_geo_text}>
                  г. Москва, ул. Салтыковская, д. 49А
                </p>
              </div>

              <div className={styles.footer__info_item_contacts}>
                <div className={styles.footer__info_item_contacts_tel}>
                  <Image src={tel} alt="svg" width={20} height={20} />
                  <Link href="tel:+7(968)091-55-54" className={styles.link}>+7 (968) 091-55-54</Link>
                </div>
              </div>
              <div className={styles.footer__info_item_contacts}>
                <div className={styles.footer__info_item_contacts_tel}>
                  <Image src={tel} alt="svg" width={20} height={20} />
                  <Link href="tel:+7(968)091-55-53" className={styles.link}>+7 (968) 091-55-53</Link>
                </div>
              </div>

              <div className={styles.footer__info_item_mail}>
                <Image src={Mail} alt="svg" width={20} height={20} />
                <Link
                  href="mailto:info@tyteda.ru"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className={styles.link}>
                    info@tyteda.ru
                  </span>
                </Link>
              </div>

              <div className={styles.footer__info_item_mail}>
                <Link
                  href="https://vk.com/tyted_a"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <Image src={vkIcon} alt="VK" width={30} height={30} />
                </Link>

                <Link
                  href="https://tyteda.ru/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <Image src={rutube} alt="Rutube" width={30} height={30} />
                </Link>

                <Link
                  href="https://t.me/tytedaa/"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.link}
                >
                  <Image src={telegram} alt="Telegram" width={30} height={30} />
                </Link>
              </div>
            </div>

            <div className={styles.footer__info_port}>
              <p className={styles.footer__info_item_title}>Наши проекты</p>

              <div className={styles.footer__info_port_imgs}>
                {[
                  { href: "https://frantsuz-club.ru/", img: img2, alt: "Frantsuz Club" },
                  { href: "https://shashlandia.ru/", img: img1, alt: "Shashlandia" },
                  { href: "https://reiting.moscow/", img: Logo, alt: "Reiting", className: styles.footer__info_port_imgs_imgR },
                  { href: "http://frantsuz-shop.ru/", img: bill, alt: "Frantsuz Shop", className: styles.footer__info_port_imgs_imgH },
                  { href: "https://poyuvsegda.ru/", img: img9, alt: "Poyuvsegda", className: styles.footer__info_port_imgs_imgH },
                  { href: "https://comicadze.ru/", img: img5, alt: "Comicadze", className: styles.footer__info_port_imgs_imgH },
                  { href: "https://wetop.ru/", img: img4, alt: "WeTop" },
                  { href: "https://tyteda.ru/", img: img10, alt: "Pominki" },
                  { href: "https://frantsuz.ru/", img: img3, alt: "Frantsuz" },
                  { href: "https://dali-khinkali.ru/", img: dal, alt: "Dali Khinkali", className: styles.footer__info_port_imgs_imgW },
                  { href: "https://corp-pitanie.tyteda.ru/", img: img8, alt: "Corp Pitanie", className: styles.footer__info_port_imgs_imgW },
                ].map((item, index) => (
                  <Link
                    href={item.href}
                    key={index}
                    target="_blank"
                    rel="noreferrer"
                    className={styles.link}
                  >
                    <Image
                      src={item.img}
                      alt={item.alt}
                      className={item.className || styles.footer__info_port_imgs_img}
                      width={100}
                      height={50}
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footer__bottom} id="footer">
        <div className={styles.container}>
          <div className={styles.bottom}>
            <p className={styles.bottom_left}>OOO &ldquo;Экостар&ldquo; ИНН: 5041214554 ОГРН: 1235000052330</p>

            <p className={styles.bottom_right}>
              <Link href="/Konfidi" className={styles.link}>Политика конфиденциальности</Link>
              <span>Не является публичной офертой</span>
              <span>© Все права защищены</span>
            </p>

            <p className={styles.bottom_center}>Сделано WeTop digital agency 2023</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;