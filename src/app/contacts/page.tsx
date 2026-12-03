import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { QuoteContext } from "@/components/quote-context";
import { company } from "@/data/company";
import { getPortfolioItem, getProject, getProjectComplectations } from "@/data/content";
import { single, type Query } from "@/lib/catalog";
import { pageMetadata } from "@/lib/seo";

const title = "Контакты строительной компании ДаДом — Екатеринбург";
const description = "Контакты компании «ДаДом». Строительство каркасных домов в Екатеринбурге и Свердловской области. Консультация, подбор проекта и расчёт стоимости строительства";

export const metadata: Metadata = {
  ...pageMetadata(title, description, "/contacts", true),
  title: { absolute: title },
};
export const dynamic = "force-static";

export default async function ContactsPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const project = getProject(single(query.project));
  const item = getPortfolioItem(single(query.portfolio));
  const packageId = single(query.package);
  const selectedPackage = project ? getProjectComplectations(project).find((entry) => entry.id === packageId) ?? null : null;

  return <section className="contacts-page"><div className="wrap">
    <div className="contacts-page__intro"><p className="eyebrow">Контакты</p><h1>Давайте знакомиться!</h1><p>Расскажите о доме, который хотите построить. Поможем подобрать проект, определиться с комплектацией и рассчитать стоимость строительства.</p></div>
    <QuoteContext project={project} item={item} packageName={selectedPackage?.name} packageId={selectedPackage?.id} requested={Boolean(query.project || query.portfolio)} />
    <div className="contacts-page__grid contacts-page__grid--cards">
      <section className="contacts-card contacts-card--details" aria-labelledby="contacts-details-title"><p className="eyebrow">Контакты</p><h2 id="contacts-details-title">Мы на связи</h2><dl className="contacts-list">
        {company.phone && <div><dt>Телефон</dt><dd><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a></dd></div>}
        {company.email && <div><dt>Электронная почта</dt><dd><a href={`mailto:${company.email}`}>{company.email}</a></dd></div>}
        <div><dt>Регион строительства</dt><dd>{company.region}</dd></div>
        {company.workingHours && <div><dt>График работы</dt><dd>{company.workingHours}</dd></div>}
        {company.officeAddress && <div><dt>Адрес офиса</dt><dd>{company.officeAddress}</dd></div>}
        {company.telegram && <div><dt>Telegram</dt><dd><a href={company.telegram} rel="noopener noreferrer">Написать в Telegram</a></dd></div>}
        {company.whatsapp && <div><dt>WhatsApp</dt><dd><a href={company.whatsapp} rel="noopener noreferrer">Написать в WhatsApp</a></dd></div>}
        {company.socialLinks.map((link) => <div key={link.href}><dt>{link.label}</dt><dd><a href={link.href} rel="noopener noreferrer">Открыть</a></dd></div>)}
      </dl></section>
      <section className="contacts-card contacts-card--form" aria-labelledby="contacts-form-title"><h2 id="contacts-form-title">Обсудим ваш будущий дом</h2><p>Оставьте контакты, и мы свяжемся с вами.</p><ContactForm /></section>
    </div>
    {company.legalName && <p className="contacts-page__legal">{company.legalName}</p>}
    {company.requisites && <p className="contacts-page__legal">{company.requisites}</p>}
  </div></section>;
}