import type { Complectation, HouseProject, ImageAsset, PortfolioItem } from "@/types/content";
import { findPublished, validateContent } from "@/lib/catalog";

type ShowcaseComplectation = Complectation & { badge: string; image: ImageAsset };

// The homepage and the dedicated packages page intentionally use this one source.
export const complectations: ShowcaseComplectation[] = [
  {
    id: "warm-shell",
    name: "Тёплый контур",
    badge: "Базовый старт",
    image: { src: "/images/warm-shell-frame.png", alt: "Тёплый контур" },
    description: "Утеплённый дом, защищённый от ветра и осадков, готовый к монтажу инженерных систем и дальнейшей отделке.",
    includedWorks: ["Свайно-винтовой фундамент.", "Силовой каркас из доски камерной сушки.", "Утепление контура — 150 мм.", "Пароизоляция и гидроветрозащита.", "Подготовка фасада под чистовую отделку.", "Кровля из металлочерепицы.", "Энергосберегающие окна и входная дверь с терморазрывом."],
    excludedWorks: [],
  },
  {
    id: "white-box",
    name: "White Box",
    badge: "Предчистовая",
    image: { src: "/images/white-box-pines.png", alt: "White Box" },
    description: "Дом с готовым фасадом, инженерными коммуникациями и предчистовой подготовкой помещений. Остаётся воплотить интерьер по своему вкусу.",
    includedWorks: ["Всё из комплектации «Тёплый контур».", "Чистовая отделка фасада.", "Водосточная система и снегозадержатели.", "Чистовая отделка оконных и дверных проёмов.", "Укладка террасной доски.", "Скрытая разводка электропроводки.", "Скрытая разводка системы водоснабжения.", "Скрытая разводка системы канализации.", "Монтаж системы «Тёплый пол».", "Монтаж приточно-вытяжной вентиляции.", "Полусухая стяжка пола под чистовое покрытие.", "Обшивка стен гипсокартоном."],
    excludedWorks: [],
  },
  {
    id: "turnkey",
    name: "Под ключ",
    badge: "Максимальная готовность",
    image: { src: "/images/turnkey-scandi-interior.png", alt: "Под ключ" },
    description: "Дом с чистовой отделкой и инженерными системами. Остаётся расставить мебель, добавить любимые детали интерьера и наслаждаться загородной жизнью.",
    includedWorks: ["Всё из комплектации «White Box».", "Чистовая отделка стен — покраска.", "Монтаж натяжных потолков.", "Укладка ламината и монтаж плинтусов.", "Установка межкомнатных дверей.", "Монтаж и чистовая отделка оконных и дверных откосов.", "Монтаж розеток, выключателей и светильников.", "Монтаж электрического распределительного щита.", "Установка электрического котла отопления."],
    excludedWorks: [],
  },
];

export const projects: HouseProject[] = [];
export const portfolio: PortfolioItem[] = [];

const errors = validateContent(projects, portfolio, complectations);
if (errors.length) throw new Error("Ошибки контента:\n" + errors.join("\n"));

export const publishedProjects = projects.filter(p => p.published);
export const publishedPortfolio = portfolio.filter(p => p.published);
export const getProject = (slug: string) => findPublished(projects, slug);
export const getProjectById = (id: string) => findPublished(projects, id, "id");
export const getPortfolioItem = (slug: string) => findPublished(portfolio, slug);
export const getComplectation = (id: string | null) => complectations.find(p => p.id === id) ?? null;
export const getProjectComplectations = (project: HouseProject) =>
  [...new Set([...project.packageIds, ...(project.pricePackageId ? [project.pricePackageId] : [])])]
    .map(getComplectation).filter((p): p is ShowcaseComplectation => p !== null);