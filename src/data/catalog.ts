export type CategoryId =
  | 'all'
  | 'women'
  | 'men'
  | 'luxury'
  | 'care'
  | 'health'
  | 'home';

export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  sku: string;
}

export interface FragranceNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  subtitle: string;
  category: Exclude<CategoryId, 'all'>;
  categoryLabel: string;
  price: number;
  volume: string;
  image: string;
  secondaryImage?: string;
  featuredTag?: string;
  description: string;
  notes?: FragranceNotes;
  highlights: string[];
  variants: ProductVariant[];
}

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Весь каталог' },
  { id: 'women', label: 'Женские духи' },
  { id: 'men', label: 'Мужские духи' },
  { id: 'luxury', label: 'Люксовый парфюм' },
  { id: 'care', label: 'Косметика Colostrum' },
  { id: 'health', label: 'Здоровье и БАД' },
  { id: 'home', label: 'Ароматы для дома' },
];

export const HERO_IMAGE = '/src/assets/images/hero_essens_official_bottles_1796547255503.jpg';
export const PROMO_BANNER_IMAGE = '/src/assets/images/essens/banner_1.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'w211',
    sku: 'w21150',
    name: 'Парфюм для женщин w211',
    subtitle: 'Цветочно-восточный аромат · 20% ароматических эссенций',
    category: 'women',
    categoryLabel: 'Женский парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_w21150_0.jpg',
    secondaryImage: '/src/assets/images/essens/prod_w21150_0_sec.jpg',
    featuredTag: 'Хит продаж',
    description:
      'Изысканная женская композиция с нотами белых цветов, жасмина и тёплой восточной амбры. Содержание 20% парфюмерных масел гарантирует стойкость и чистое раскрытие в три ноты.',
    notes: {
      top: 'Бергамот, зелёный мандарин, нероли',
      heart: 'Белый жасмин, гардения, флёрдоранж',
      base: 'Тёплая амбра, сандал, белый мускус',
    },
    highlights: [
      'Концентрация масел 20% (класс Parfum)',
      'Оригинальный стеклянный флакон ESSENS 50 мл',
      'В наличии на складе',
    ],
    variants: [
      { id: 'w211-50', label: '50 мл', price: 2930, sku: 'w21150' },
      { id: 'w211-15', label: 'Пробник 1.5 мл', price: 40, sku: 'w21101' },
    ],
  },
  {
    id: 'w210',
    sku: 'w21050',
    name: 'Парфюм для женщин w210',
    subtitle: 'Нежный фруктово-цветочный шлейф · 20% масел',
    category: 'women',
    categoryLabel: 'Женский парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_w21050_1.jpg',
    description:
      'Лёгкий и женственный аромат с сочным акцентом спелой груши, пиона и пудрового мускуса. Подходит для повседневного образа и деловых встреч.',
    notes: {
      top: 'Груша, бергамот, личи',
      heart: 'Пион, дамасская роза, магнолия',
      base: 'Кедр, кашмеран, белый мускус',
    },
    highlights: [
      '20% ароматических эссенций из Граса',
      'Мягкое шлейфовое раскрытие',
      'Доступен формат пробника 1.5 мл',
    ],
    variants: [
      { id: 'w210-50', label: '50 мл', price: 2930, sku: 'w21050' },
      { id: 'w210-15', label: 'Пробник 1.5 мл', price: 40, sku: 'w21001' },
    ],
  },
  {
    id: 'w209',
    sku: 'w20950',
    name: 'Парфюм для женщин w209',
    subtitle: 'Соблазнительный цветочно-гурманский аромат',
    category: 'women',
    categoryLabel: 'Женский парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_w20950_2.jpg',
    secondaryImage: '/src/assets/images/essens/prod_w20950_2_sec.jpg',
    description:
      'Выразительная композиция с нотами чёрной смородины, турецкой розы и мадагаскарской ванили. Идеальный выбор для вечерних выходов.',
    notes: {
      top: 'Чёрная смородина, розовый перец',
      heart: 'Турецкая роза, жасмин, ирис',
      base: 'Ваниль, пачули, бобы тонка',
    },
    highlights: [
      'Высокая стойкость на коже и одежде',
      'Европейское производство по стандарту GMP',
      'В наличии на складе',
    ],
    variants: [
      { id: 'w209-50', label: '50 мл', price: 2930, sku: 'w20950' },
      { id: 'w209-15', label: 'Пробник 1.5 мл', price: 40, sku: 'w20901' },
    ],
  },
  {
    id: 'w208',
    sku: 'w20850',
    name: 'Парфюм для женщин w208',
    subtitle: 'Свежий цитрусово-цветочный аромат · 20% масел',
    category: 'women',
    categoryLabel: 'Женский парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_w20850_3.jpg',
    secondaryImage: '/src/assets/images/essens/prod_w20850_3_sec.jpg',
    description:
      'Бодрящее сочетание сицилийского лимона, белого чая и нежных цветков апельсина, переходящее в деликатную древесную базу.',
    notes: {
      top: 'Сицилийский лимон, зелёное яблоко',
      heart: 'Белый чай, флёрдоранж, жасмин',
      base: 'Светлый кедр, амбра, мускус',
    },
    highlights: [
      'Освежающий дневной характер',
      '20% натуральных парфюмерных масел',
      'В наличии на складе',
    ],
    variants: [
      { id: 'w208-50', label: '50 мл', price: 2930, sku: 'w20850' },
      { id: 'w208-15', label: 'Пробник 1.5 мл', price: 40, sku: 'w20801' },
    ],
  },
  {
    id: 'w207',
    sku: 'w20750',
    name: 'Парфюм для женщин w207',
    subtitle: 'Элегантный шипрово-цветочный парфюм',
    category: 'women',
    categoryLabel: 'Женский парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_w20750_4.jpg',
    secondaryImage: '/src/assets/images/essens/prod_w20750_4_sec.jpg',
    description:
      'Благородный женский парфюм с балансом спелых ягод, османтуса и бархатистых пачули.',
    notes: {
      top: 'Красный апельсин, персик',
      heart: 'Османтус, роза, гелиотроп',
      base: 'Пачули, ветивер, сандал',
    },
    highlights: [
      'Концентрация эссенций 20%',
      'Сбалансированный шлейф',
      'В наличии на складе',
    ],
    variants: [
      { id: 'w207-50', label: '50 мл', price: 2930, sku: 'w20750' },
      { id: 'w207-15', label: 'Пробник 1.5 мл', price: 40, sku: 'w20701' },
    ],
  },
  {
    id: 'm053',
    sku: 'm05350',
    name: 'Мужской парфюм m053',
    subtitle: 'Древесно-пряный аромат · 20% масел',
    category: 'men',
    categoryLabel: 'Мужской парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_m05350_5.jpg',
    secondaryImage: '/src/assets/images/essens/prod_m05350_5_sec.jpg',
    featuredTag: 'Хит продаж',
    description:
      'Мужественный и уверенный аромат, соединяющий свежесть калабрийского бергамота с пряным перцем, лавандой и благородным кедром.',
    notes: {
      top: 'Бергамот, чёрный перец, грейпфрут',
      heart: 'Лаванда, герань, кардамон',
      base: 'Кедр, ветивер, амброксан',
    },
    highlights: [
      'Стойкость до 48 часов на одежде',
      '20% ароматических эссенций',
      'Фирменный чёрный колпачок и этикетка ESSENS',
    ],
    variants: [
      { id: 'm053-50', label: '50 мл', price: 2930, sku: 'm05350' },
      { id: 'm053-15', label: 'Пробник 1.5 мл', price: 40, sku: 'm05301' },
    ],
  },
  {
    id: 'm052',
    sku: 'm05250',
    name: 'Мужской парфюм m052',
    subtitle: 'Фужерно-водный динамичный аромат',
    category: 'men',
    categoryLabel: 'Мужской парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_m05250_6.jpg',
    secondaryImage: '/src/assets/images/essens/prod_m05250_6_sec.jpg',
    description:
      'Чистая энергия морского бриза, зелёного мандарина и розмарина на стойкой древесной основе из дубового мха и мускуса.',
    notes: {
      top: 'Зелёный мандарин, морская соль, лайм',
      heart: 'Розмарин, шалфей, мускатный орех',
      base: 'Дубовый мох, пачули, белый мускус',
    },
    highlights: [
      'Освежающий универсальный характер',
      'Концентрация масел 20%',
      'В наличии на складе',
    ],
    variants: [
      { id: 'm052-50', label: '50 мл', price: 2930, sku: 'm05250' },
      { id: 'm052-15', label: 'Пробник 1.5 мл', price: 40, sku: 'm05201' },
    ],
  },
  {
    id: 'm051',
    sku: 'm05150',
    name: 'Мужской парфюм m051',
    subtitle: 'Тёплый кожано-амбровый аромат',
    category: 'men',
    categoryLabel: 'Мужской парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_m05150_7.jpg',
    secondaryImage: '/src/assets/images/essens/prod_m05150_7_sec.jpg',
    description:
      'Харизматичный вечерний парфюм с акцентами тёмной кожи, корицы, грейпфрута и смолистой амбры.',
    notes: {
      top: 'Красный мандарин, мята, грейпфрут',
      heart: 'Корица, роза, пряности',
      base: 'Кожа, амбра, индийские пачули',
    },
    highlights: [
      'Глубокий вечерний шлейф',
      'Концентрация 20% эссенций',
      'В наличии на складе',
    ],
    variants: [
      { id: 'm051-50', label: '50 мл', price: 2930, sku: 'm05150' },
      { id: 'm051-15', label: 'Пробник 1.5 мл', price: 40, sku: 'm05101' },
    ],
  },
  {
    id: 'm810',
    sku: 'm81050',
    name: 'Мужской парфюм m810',
    subtitle: 'Благородный древесно-цитрусовый парфюм',
    category: 'men',
    categoryLabel: 'Мужской парфюм',
    price: 2930,
    volume: '50 мл',
    image: '/src/assets/images/essens/prod_m81050_8.jpg',
    secondaryImage: '/src/assets/images/essens/prod_m81050_8_sec.jpg',
    description:
      'Сбалансированный современный аромат с нотами лайма, имбиря, ветивера и ладана.',
    notes: {
      top: 'Лайм, бергамот, розовый перец',
      heart: 'Имбирь, мускатный орех, жасмин',
      base: 'Ладан, кедр, сандал, ветивер',
    },
    highlights: [
      'Деловая и универсальная композиция',
      '20% ароматических масел',
      'В наличии на складе',
    ],
    variants: [
      { id: 'm810-50', label: '50 мл', price: 2930, sku: 'm81050' },
      { id: 'm810-15', label: 'Пробник 1.5 мл', price: 40, sku: 'm81001' },
    ],
  },
  {
    id: 'lux01',
    sku: 'lux01',
    name: 'Люксовый парфюм – Божественный зелёный',
    subtitle: 'Luxury Perfume Collection · Нишевый унисекс 100 мл',
    category: 'luxury',
    categoryLabel: 'Luxury Collection',
    price: 3775,
    volume: '100 мл',
    image: '/src/assets/images/essens/prod_lux01_10.jpg',
    secondaryImage: '/src/assets/images/essens/prod_lux01_10_sec.jpg',
    featuredTag: 'Luxury',
    description:
      'Селективный аромат из коллекции Luxury Perfume. Свежие зелёные аккорды инжира и бергамота переплетаются с белым кедром и мхом.',
    notes: {
      top: 'Лист инжира, зелёный бергамот',
      heart: 'Жасмин, белый чай, фиалка',
      base: 'Кедр, ветивер, дубовый мох',
    },
    highlights: [
      'Дизайнерский флакон 100 мл с каменным колпачком',
      'Нишевая стойкая формула',
      'В наличии на складе',
    ],
    variants: [
      { id: 'lux01-100', label: '100 мл', price: 3775, sku: 'lux01' },
    ],
  },
  {
    id: 'lux02',
    sku: 'lux02',
    name: 'Люксовый парфюм – Серебряный апельсин',
    subtitle: 'Luxury Perfume Collection · Нишевый унисекс 100 мл',
    category: 'luxury',
    categoryLabel: 'Luxury Collection',
    price: 3775,
    volume: '100 мл',
    image: '/src/assets/images/essens/prod_lux02_11.jpg',
    secondaryImage: '/src/assets/images/essens/prod_lux02_11_sec.jpg',
    description:
      'Искрящийся цитрусово-древесный парфюм с сочным горьким апельсином, кардамоном и мягким сандалом.',
    notes: {
      top: 'Горький апельсин, грейпфрут, нероли',
      heart: 'Кардамон, розмарин, герань',
      base: 'Сандал, амбра, мускус',
    },
    highlights: [
      'Большой объём 100 мл',
      'Авторская нишевая композиция',
      'В наличии на складе',
    ],
    variants: [
      { id: 'lux02-100', label: '100 мл', price: 3775, sku: 'lux02' },
    ],
  },
  {
    id: 'lux03',
    sku: 'lux03',
    name: 'Люксовый парфюм – Голубой ультрамарин',
    subtitle: 'Luxury Perfume Collection · Нишевый унисекс 100 мл',
    category: 'luxury',
    categoryLabel: 'Luxury Collection',
    price: 3775,
    volume: '100 мл',
    image: '/src/assets/images/essens/prod_lux03_12.jpg',
    secondaryImage: '/src/assets/images/essens/prod_lux03_12_sec.jpg',
    description:
      'Глубокий акватический и минеральный аромат с нотами озона, кедра и серой амбры.',
    notes: {
      top: 'Морской аккорд, бергамот, мята',
      heart: 'Шалфей, лаванда, кипарис',
      base: 'Серая амбра, светлый кедр',
    },
    highlights: [
      'Скульптурный колпачок цвета ультрамарин',
      'Нишевая стойкость на весь день',
      'В наличии на складе',
    ],
    variants: [
      { id: 'lux03-100', label: '100 мл', price: 3775, sku: 'lux03' },
    ],
  },
  {
    id: 'slux01',
    sku: 'slux01',
    name: 'Набор пробников Luxury Perfume',
    subtitle: 'Полная коллекция миниатюр линейки Luxury',
    category: 'luxury',
    categoryLabel: 'Luxury Collection',
    price: 2405,
    volume: 'Набор',
    image: '/src/assets/images/essens/prod_slux01_9.jpg',
    secondaryImage: '/src/assets/images/essens/prod_slux01_9_sec.jpg',
    description:
      'Подарочный кейс с пробниками всех ароматов Luxury Perfume Collection, чтобы протестировать каждый парфюм на коже перед покупкой полноразмерного флакона.',
    highlights: [
      'Удобный футляр для презентаций и подбора',
      'Включает ключевые нишевые ароматы ESSENS',
      'В наличии на складе',
    ],
    variants: [
      { id: 'slux01-set', label: 'Набор пробников', price: 2405, sku: 'slux01' },
    ],
  },
  {
    id: 'col14',
    sku: 'col14',
    name: 'Гель для душа Colostrum',
    subtitle: 'Бережное очищение с молозивом и конопляным маслом',
    category: 'care',
    categoryLabel: 'Colostrum Cosmetics',
    price: 810,
    volume: '200 мл',
    image: '/src/assets/images/essens/prod_col14_13.jpg',
    secondaryImage: '/src/assets/images/essens/prod_col14_13_sec.jpg',
    description:
      'Мягкий биоразлагаемый гель для душа с натуральным коровьим молозивом и маслом семян конопли. Успокаивает чувствительную кожу и не вызывает сухости.',
    highlights: [
      'Без парабенов и агрессивных ПАВ',
      'Доступен выгодный эко-наполнитель',
      'Подходит для ежедневного ухода',
    ],
    variants: [
      { id: 'col14-200', label: 'Флакон 200 мл', price: 810, sku: 'col14' },
      { id: 'col14-rf', label: 'Наполнитель 500 мл', price: 2070, sku: 'col14rf' },
    ],
  },
  {
    id: 'col16',
    sku: 'col16',
    name: 'Питательный крем Colostrum',
    subtitle: 'Уход для тела с молозивом и маслом ши · 200 мл',
    category: 'care',
    categoryLabel: 'Colostrum Cosmetics',
    price: 1120,
    volume: '200 мл',
    image: '/src/assets/images/essens/prod_col16_16.jpg',
    secondaryImage: '/src/assets/images/essens/prod_col16_16_sec.jpg',
    description:
      'Насыщенный крем для тела с колострумом, маслом ши и витамином E интенсивно питает, повышает эластичность кожи и ускоряет её восстановление.',
    highlights: [
      'Содержит натуральный Colostrum первого надоя',
      'Быстро впитывается без липкости',
      'В наличии на складе',
    ],
    variants: [
      { id: 'col16-200', label: '200 мл', price: 1120, sku: 'col16' },
    ],
  },
  {
    id: 'ave72',
    sku: 'ave72',
    name: 'БАД Алоэ Вера + Коэнзим Q10',
    subtitle: 'Энергия клеток и антиоксидантная защита',
    category: 'health',
    categoryLabel: 'Aloe Vera БАД',
    price: 3370,
    volume: '60 капсул',
    image: '/src/assets/images/essens/prod_ave72_17.jpg',
    secondaryImage: '/src/assets/images/essens/prod_ave72_17_sec.jpg',
    description:
      'Комплекс с концентратом Aloe Vera Barbadensis Miller и коэнзимом Q10 поддерживает энергетический обмен, работу сердца и защиту клеток от окислительного стресса.',
    highlights: [
      '60 мягких желатиновых капсул',
      'Высокая биодоступность активных компонентов',
      'Произведено в Чехии',
    ],
    variants: [
      { id: 'ave72-60', label: '60 капсул', price: 3370, sku: 'ave72' },
    ],
  },
  {
    id: 'ave71',
    sku: 'ave71',
    name: 'БАД «Алоэ Вера + Босвеллия»',
    subtitle: 'Поддержка суставов и комфорта движения · 60 капсул',
    category: 'health',
    categoryLabel: 'Aloe Vera БАД',
    price: 3370,
    volume: '60 капсул',
    image: '/src/assets/images/essens/prod_ave71_18.jpg',
    secondaryImage: '/src/assets/images/essens/prod_ave71_18_sec.jpg',
    description:
      'Биологически активная добавка с экстрактом босвеллии пильчатой и алоэ вера для поддержки подвижности суставов и опорно-двигательного аппарата.',
    highlights: [
      'Натуральный экстракт Boswellia serrata',
      '60 капсул на месячный курс',
      'В наличии на складе',
    ],
    variants: [
      { id: 'ave71-60', label: '60 капсул', price: 3370, sku: 'ave71' },
    ],
  },
  {
    id: 'lac02',
    sku: 'lac02',
    name: 'БАД — ESSENS Lactoferrin',
    subtitle: 'Премиальный лактоферрин для иммунитета · 30 таблеток',
    category: 'health',
    categoryLabel: 'Lactoferrin',
    price: 6300,
    volume: '30 таб.',
    image: '/src/assets/images/essens/prod_lac02_19.png',
    featuredTag: 'Бестселлер',
    description:
      'Уникальный препарат на основе чистейшего лактоферрина, полученного из свежего коровьего молока по щадящей технологии научного совета ESSENS. Способствует укреплению иммунной защиты и усвоению железа.',
    highlights: [
      'Запатентованная разработка фармацевта Милана Краичка',
      'Без химических консервантов и красителей',
      'В наличии на складе',
    ],
    variants: [
      { id: 'lac02-30', label: '30 таблеток', price: 6300, sku: 'lac02' },
    ],
  },
  {
    id: 'hps08',
    sku: 'hps08',
    name: 'Аромат для дома – Шёлковое прикосновение',
    subtitle: 'Диффузор для интерьера с ротанговыми палочками',
    category: 'home',
    categoryLabel: 'Home Perfume',
    price: 2695,
    volume: '150 мл',
    image: '/src/assets/images/essens/prod_hps08_20.jpg',
    secondaryImage: '/src/assets/images/essens/prod_hps08_20_sec.jpg',
    description:
      'Утончённый интерьерный диффузор в тёмном стеклянном флаконе наполняет гостиную или спальню мягким цветочно-мускусным ароматом до 10 недель.',
    notes: {
      top: 'Белый персик, бергамот',
      heart: 'Ландыш, шёлковый пион, роза',
      base: 'Кашемировый мускус, сандал',
    },
    highlights: [
      'Стеклянный диффузор + ротанговые палочки в комплекте',
      'Равномерное испарение без подогрева',
      'Подарочная упаковка',
    ],
    variants: [
      { id: 'hps08-150', label: '150 мл', price: 2695, sku: 'hps08' },
    ],
  },
  {
    id: 'hps09',
    sku: 'hps09',
    name: 'Аромат для дома – Цветочный соблазн',
    subtitle: 'Диффузор для интерьера с ротанговыми палочками',
    category: 'home',
    categoryLabel: 'Home Perfume',
    price: 2695,
    volume: '150 мл',
    image: '/src/assets/images/essens/prod_hps09_21.jpg',
    secondaryImage: '/src/assets/images/essens/prod_hps09_21_sec.jpg',
    description:
      'Свежая цветочная композиция для создания уютной атмосферы дома или в студии.',
    notes: {
      top: 'Зелёное яблоко, фрезия',
      heart: 'Жасмин, магнолия, сирень',
      base: 'Светлая древесина, мускус',
    },
    highlights: [
      'Стильный флакон из дымчатого стекла',
      'Регулировка насыщенности количеством палочек',
      'В наличии на складе',
    ],
    variants: [
      { id: 'hps09-150', label: '150 мл', price: 2695, sku: 'hps09' },
    ],
  },
  {
    id: 'hps10',
    sku: 'hps10',
    name: 'Аромат для дома – Безграничный горизонт',
    subtitle: 'Свежий древесно-озоновый интерьерный диффузор',
    category: 'home',
    categoryLabel: 'Home Perfume',
    price: 2695,
    volume: '150 мл',
    image: '/src/assets/images/essens/prod_hps10_22.jpg',
    secondaryImage: '/src/assets/images/essens/prod_hps10_22_sec.jpg',
    description:
      'Бодрящий морской и цитрусово-древесный аромат для современного интерьера, офиса и прихожей.',
    notes: {
      top: 'Морской бриз, лимон',
      heart: 'Кедр, шалфей',
      base: 'Амбра, ветивер',
    },
    highlights: [
      'Объём 150 мл (до 10 недель звучания)',
      'Подарочная коробка ESSENS',
      'В наличии на складе',
    ],
    variants: [
      { id: 'hps10-150', label: '150 мл', price: 2695, sku: 'hps10' },
    ],
  },
  {
    id: 'hps11',
    sku: 'hps11',
    name: 'Аромат для дома – Величественный король',
    subtitle: 'Тёплый древесно-амбровый интерьерный диффузор',
    category: 'home',
    categoryLabel: 'Home Perfume',
    price: 2695,
    volume: '150 мл',
    image: '/src/assets/images/essens/prod_hps11_23.jpg',
    secondaryImage: '/src/assets/images/essens/prod_hps11_23_sec.jpg',
    description:
      'Глубокий благородный аромат сандала, пряностей и амбры для уютных вечеров и статусных пространств.',
    notes: {
      top: 'Кардамон, бергамот',
      heart: 'Кедровое дерево, пачули',
      base: 'Амбра, ваниль, сандал',
    },
    highlights: [
      'Диффузор + комплект чёрных палочек',
      'Ненавязчивый дорогой шлейф',
      'В наличии на складе',
    ],
    variants: [
      { id: 'hps11-150', label: '150 мл', price: 2695, sku: 'hps11' },
    ],
  },
];

export function formatKgs(amount: number, currency = 'сом'): string {
  return `${amount.toLocaleString('ru-RU')} ${currency}`;
}
