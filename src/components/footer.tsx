import Image from 'next/image';
import Link from 'next/link';
import { company } from "@/data/company";
import { CallbackTrigger } from "./callback-trigger";

export function Footer() {
  return <footer className="site-footer">
    <div className="wrap site-footer__grid">
      <div>
        <Link href="/" aria-label="ДаДом — главная" className="site-footer__brand"><span className="site-footer__logo-mark"><Image src="/images/dadom-logo.svg" alt="" width={38} height={38} /></span><span className="site-footer__wordmark">Да<span>Дом</span></span></Link>
        <p className="site-footer__slogan">Скажи «Да» своему новому дому!</p>
        <p className="site-footer__description">Строительство каркасных домов в Екатеринбурге и Свердловской области</p>
      </div>
      <nav aria-label="Навигация в подвале">
        <p className="eyebrow">Навигация</p>
        <div className="site-footer__links"><Link href="/">Главная</Link><Link href="/projects/">Проекты</Link><Link href="/technology/">Технология</Link><Link href="/complectations/">Комплектации</Link><Link href="/contacts/">Контакты</Link></div>
      </nav>
      <div className="site-footer__contacts">
        <p className="eyebrow">Контакты</p>
        {company.phone && <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className="site-footer__phone">{company.phone}</a>}
        <p>{company.region}</p>
        <CallbackTrigger source="footer_callback" className="site-footer__callback">Заказать звонок</CallbackTrigger>
      </div>
    </div>
    <div className="wrap site-footer__bottom"><span>© {company.name}</span><span><Link href="/privacy/">Политика обработки данных</Link><Link href="/consent/">Согласие</Link></span></div>
  </footer>;
}