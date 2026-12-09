import { CategoryId } from '../data/catalog';

export type Lang = 'ky' | 'ru' | 'uz' | 'en';

export const LANGUAGES: { id: Lang; label: string; short: string }[] = [
  { id: 'ky', label: 'Кыргызча', short: 'КЫР' },
  { id: 'ru', label: 'Русский', short: 'РУС' },
  { id: 'uz', label: 'O‘zbekcha', short: 'O‘ZB' },
  { id: 'en', label: 'English', short: 'ENG' },
];

export interface TranslationPack {
  currency: string;
  nav: {
    perfume: string;
    care: string;
    health: string;
    home: string;
    club: string;
    cart: string;
    menuOpen: string;
    menuClose: string;
  };
  hero: {
    eyebrow1: string;
    eyebrow2: string;
    eyebrow3: string;
    title: string;
    subtitle: string;
    ctaCatalog: string;
    ctaClub: string;
    factPerfume: string;
    factPerfumeVal: string;
    factReg: string;
    factRegVal: string;
    factPhone: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    clearSearch: string;
    sortFeatured: string;
    sortAsc: string;
    sortDesc: string;
    emptyTitle: string;
    emptyDesc: string;
    showAll: string;
    categories: Record<CategoryId, string>;
    categoryTags: Record<string, string>;
    featuredTags: Record<string, string>;
    addToCart: string;
    added: string;
    art: string;
    volume50: string;
    volume15: string;
    volume100: string;
    volumeSet: string;
  };
  quality: {
    eyebrow: string;
    title: string;
    body: string;
    stat1Desc: string;
    stat2Desc: string;
    stat3Title: string;
    stat3Desc: string;
    cardTitle: string;
    cardSubtitle: string;
    deliveryTitle: string;
    deliveryDesc: string;
    hoursTitle: string;
    hoursDesc: string;
    whatsappCta: string;
    distTitle: string;
    distDesc: string;
    btnRegister: string;
    btnOrder: string;
  };
  productModal: {
    inStock: string;
    topNotes: string;
    heartNotes: string;
    baseNotes: string;
    format: string;
    addToBag: string;
    close: string;
  };
  cart: {
    title: string;
    close: string;
    emptyTitle: string;
    emptyDesc: string;
    freeActive: string;
    freeRemaining: string;
    checkoutTitle: string;
    courier: string;
    pickup: string;
    free: string;
    freeByCall: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    cityPlaceholder: string;
    payMbank: string;
    payCash: string;
    errContact: string;
    errCity: string;
    itemsLabel: string;
    deliveryLabel: string;
    totalLabel: string;
    submitOrder: string;
    orderConfirmed: string;
    pickupMsg: string;
    courierMsg: string;
    toPay: string;
    backToCatalog: string;
  };
  club: {
    eyebrow: string;
    title: string;
    desc: string;
    distLabel: string;
    copy: string;
    copied: string;
    withoutReg: string;
    withReg: string;
    goReg: string;
    whatsappBtn: string;
    formIntro: string;
    namePlaceholder: string;
    phonePlaceholder: string;
    submitBtn: string;
    successTitle: string;
    successDesc: string;
    closeBtn: string;
    cities: string[];
  };
  chat: {
    buttonLabel: string;
    title: string;
    subtitle: string;
    welcome: string;
    starters: string[];
    placeholder: string;
    send: string;
    thinking: string;
    errorFallback: string;
    close: string;
  };
  footer: {
    line: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationPack> = {
  ky: {
    currency: 'сом',
    nav: {
      perfume: 'Парфюмерия',
      care: 'Косметика',
      health: 'Ден соолук',
      home: 'Үй үчүн',
      club: 'ESSENS Клубу',
      cart: 'Себет',
      menuOpen: 'Менюну ачуу',
      menuClose: 'Менюну жабуу',
    },
    hero: {
      eyebrow1: 'ESSENS Kyrgyzstan',
      eyebrow2: '20% жыпар майлар',
      eyebrow3: 'КР боюнча жеткирүү',
      title: 'Европалык парфюмерия, косметика жана кам көрүү',
      subtitle:
        '20% концентрациядагы оригиналдуу номерлүү атырлар, Luxury Collection ниша флакондору, Colostrum косметикасы жана үй диффузорлору сом баасында.',
      ctaCatalog: 'Каталогду ачуу',
      ctaClub: 'Катталып -40% алуу',
      factPerfume: 'Атыр 50 мл',
      factPerfumeVal: '2 930 сом',
      factReg: 'Катталганда',
      factRegVal: '-40% (ID 950159356)',
      factPhone: 'Телефон / WhatsApp',
    },
    catalog: {
      title: 'Продукция каталогу',
      subtitle:
        'Ноталарын көрүү үчүн сүрөткө багыттаңыз же көлөмүн жана пробнигин тандоо үчүн карточканы ачыңыз.',
      searchPlaceholder: 'Издөө: w211, m053, Colostrum...',
      clearSearch: 'Издөөнү тазалоо',
      sortFeatured: 'Популярдуулук боюнча',
      sortAsc: 'Алгач арзандары',
      sortDesc: 'Алгач кымбаттары',
      emptyTitle: 'Сурооңуз боюнча эч нерсе табылган жок',
      emptyDesc: 'Башка категорияны тандаңыз же издөөнү тазалаңыз.',
      showAll: 'Бүт каталогду көрсөтүү',
      categories: {
        all: 'Бүт каталог',
        women: 'Аялдар атыры',
        men: 'Эркектер атыры',
        luxury: 'Люкс парфюм',
        care: 'Colostrum косметикасы',
        health: 'Ден соолук жана БАД',
        home: 'Үй үчүн жыттар',
      },
      categoryTags: {
        'Женский парфюм': 'Аялдар атыры',
        'Мужской парфюм': 'Эркектер атыры',
        'Luxury Collection': 'Luxury коллекция',
        'Colostrum Cosmetics': 'Colostrum кам көрүү',
        'Aloe Vera БАД': 'Aloe Vera БАД',
        Lactoferrin: 'Lactoferrin',
        'Home Perfume': 'Үй парфюму',
      },
      featuredTags: {
        'Хит продаж': 'Хит',
        Luxury: 'Luxury',
        Бестселлер: 'Бестселлер',
      },
      addToCart: 'Себетке',
      added: 'Кошулду',
      art: 'Арт.',
      volume50: '50 мл',
      volume15: 'Пробник 1.5 мл',
      volume100: '100 мл',
      volumeSet: 'Топтом',
    },
    quality: {
      eyebrow: 'ESSENS сапат стандарттары',
      title: 'Эмне үчүн ESSENS атырлары кадимки парфюм суусунан узакка сакталат',
      body: 'Көпчүлүк дүкөн атырлары Eau de Parfum (10–15% эссенция) классына кирет. ESSENS атырлары 20% таза жыпар майларды камтыйт, Чехияда 8 жума бышып жетилет жана бейтарап италиялык флакондорго куюлат.',
      stat1Desc: 'Parfum классындагы жыпар эссенциялардын концентрациясы',
      stat2Desc: 'Сертификатталган европалык өндүрүш',
      stat3Title: '40 сом',
      stat3Desc: 'Үйдөн ыңгайлуу тандоо үчүн 1.5 мл пробниктер',
      cardTitle: 'Кеңеш алуу жана жеткирүү',
      cardSubtitle: 'ESSENS Kyrgyzstan Online',
      deliveryTitle: 'Бишкек жана бүт Кыргызстан боюнча жеткирүү',
      deliveryDesc: 'Ошол эле күнү курьердик жеткирүү же аймактарга жөнөтүү',
      hoursTitle: 'Дүйшөмбү – Жума',
      hoursDesc: '09:30 – 17:30 (онлайн буйрутма 24/7)',
      whatsappCta: 'WhatsApp аркылуу жазуу',
      distTitle: '40% арзандатуу үчүн дист. номер:',
      distDesc: 'Катталууда көрсөтүп, товарды 40% арзан алыңыз',
      btnRegister: 'Катталуу -40%',
      btnOrder: 'Буйрутма берүү',
    },
    productModal: {
      inStock: 'Кампада бар',
      topNotes: 'Жогорку ноталар',
      heartNotes: 'Жүрөк ноталары',
      baseNotes: 'Негизги ноталар',
      format: 'Формат / Көлөм',
      addToBag: 'Себетке кошуу',
      close: 'Терезени жабуу',
    },
    cart: {
      title: 'Себет',
      close: 'Себетти жабуу',
      emptyTitle: 'Себет азырынча бош',
      emptyDesc:
        'ESSENS атырларын, Colostrum кам көрүү каражаттарын же үй үчүн диффузорлорду тандаңыз.',
      freeActive: 'Курьердик бекер жеткирүү иштетилди.',
      freeRemaining: 'Бекер жеткирүүгө чейин калды:',
      checkoutTitle: 'Буйрутманы тариздөө',
      courier: 'Курьердик жеткирүү',
      pickup: 'Өзү алып кетүү',
      free: 'Бекер',
      freeByCall: 'Бекер (чалуу боюнча)',
      namePlaceholder: 'Атыңыз',
      phonePlaceholder: 'Телефон (+996 705 ...)',
      cityPlaceholder: 'Жеткирүү шаары же району',
      payMbank: 'MBank / Элкарт QR',
      payCash: 'Алганда накталай',
      errContact: 'Атыңызды жана +996 форматында туура телефон номерин жазыңыз.',
      errCity: 'Жеткирүү шаарын же районун көрсөтүңүз.',
      itemsLabel: 'Товарлар',
      deliveryLabel: 'Жеткирүү',
      totalLabel: 'Жалпы',
      submitOrder: 'Буйрутманы ырастоо',
      orderConfirmed: 'Буйрутма таризделди',
      pickupMsg: 'Менеджер сиз менен байланышып, берүү убактысын тактайт.',
      courierMsg: 'Курьер жеткирүү убактысын макулдашуу үчүн чалат.',
      toPay: 'Төлөнүүчү сумма',
      backToCatalog: 'Каталогго кайтуу',
    },
    club: {
      eyebrow: 'ESSENS Клубуна катталуу',
      title: 'Катталып, 40% арзан алыңыз',
      desc: 'Төмөндөгү дистрибьютордук номерди көрсөтүп бекер катталыңыз да, ESSENS атырларын, косметикасын жана БАДдарын 40% арзан баада алыңыз.',
      distLabel: 'Катталуу үчүн дистрибьютор номер',
      copy: 'Көчүрүү',
      copied: 'Көчүрүлдү',
      withoutReg: 'Катталуусуз (50 мл)',
      withReg: 'Катталганда (-40%)',
      goReg: 'Катталууга өтүү',
      whatsappBtn: 'WhatsApp',
      formIntro: 'Же өтүнмө калтырыңыз — катталууга жардам беребиз:',
      namePlaceholder: 'Аты-жөнүңүз',
      phonePlaceholder: 'WhatsApp / Телефон (+996...)',
      submitBtn: 'Катталууга өтүнмө калтыруу (-40%)',
      successTitle: 'ESSENS Клубуна өтүнмө кабыл алынды',
      successDesc:
        'Биз спонсордук номер 950159356 аркылуу катталууга жардам беребиз жана сизге чалабыз.',
      closeBtn: 'Жабуу',
      cities: ['Бишкек', 'Ош', 'Каракол', 'Жалал-Абад', 'Кыргызстандын башка шаары'],
    },
    chat: {
      buttonLabel: 'Чат-бот',
      title: 'ESSENS Кеңешчиси',
      subtitle: 'Атыр тандоо · -40% катталуу · Баалар',
      welcome:
        'Саламатсызбы! Мен ESSENS атырларын, косметикасын тандоого жана 950159356 номери аркылуу 40% арзандатуу менен катталууга жардам берем. Эмне кызыктырат?',
      starters: [
        'Аялдар үчүн атыр сунуштаңыз',
        'Кантип 40% арзан алсам болот?',
        'Жеткирүү жана баалар кандай?',
      ],
      placeholder: 'Сурооңузду жазыңыз...',
      send: 'Жөнөтүү',
      thinking: 'Жооп даярдалууда...',
      errorFallback: 'Жооп алууда ката кетти. Бир аздан кийин кайталап көрүңүз.',
      close: 'Чатты жабуу',
    },
    footer: {
      line: '+996 705 405 494 · @essens_bussines · Катталуу -40% (дист. номер 950159356) · Баалар сомдо (KGS)',
    },
  },

  ru: {
    currency: 'сом',
    nav: {
      perfume: 'Парфюмерия',
      care: 'Косметика',
      health: 'Здоровье',
      home: 'Для дома',
      club: 'Клуб ESSENS',
      cart: 'Корзина',
      menuOpen: 'Открыть меню',
      menuClose: 'Закрыть меню',
    },
    hero: {
      eyebrow1: 'ESSENS Kyrgyzstan',
      eyebrow2: '20% аромамасел',
      eyebrow3: 'Доставка по КР',
      title: 'Европейская парфюмерия, косметика и уход',
      subtitle:
        'Оригинальные номерные ароматы с концентрацией эссенций 20%, нишевые флаконы Luxury Collection, косметика Colostrum и интерьерные диффузоры по актуальным ценам в сомах.',
      ctaCatalog: 'Открыть каталог',
      ctaClub: 'Скидка 40% при регистрации',
      factPerfume: 'Духи 50 мл',
      factPerfumeVal: '2 930 сом',
      factReg: 'При регистрации',
      factRegVal: '-40% (ID 950159356)',
      factPhone: 'Телефон / WhatsApp',
    },
    catalog: {
      title: 'Каталог продукции',
      subtitle:
        'Наведите на фото для просмотра нот или откройте карточку товара, чтобы выбрать объём и пробник.',
      searchPlaceholder: 'Поиск: w211, m053, Colostrum...',
      clearSearch: 'Очистить поиск',
      sortFeatured: 'По популярности',
      sortAsc: 'Сначала дешевле',
      sortDesc: 'Сначала дороже',
      emptyTitle: 'По вашему запросу ничего не найдено',
      emptyDesc: 'Попробуйте выбрать другую категорию или очистить поиск.',
      showAll: 'Показать весь каталог',
      categories: {
        all: 'Весь каталог',
        women: 'Женские духи',
        men: 'Мужские духи',
        luxury: 'Люксовый парфюм',
        care: 'Косметика Colostrum',
        health: 'Здоровье и БАД',
        home: 'Ароматы для дома',
      },
      categoryTags: {
        'Женский парфюм': 'Женский парфюм',
        'Мужской парфюм': 'Мужской парфюм',
        'Luxury Collection': 'Luxury Collection',
        'Colostrum Cosmetics': 'Colostrum Cosmetics',
        'Aloe Vera БАД': 'Aloe Vera БАД',
        Lactoferrin: 'Lactoferrin',
        'Home Perfume': 'Home Perfume',
      },
      featuredTags: {
        'Хит продаж': 'Хит продаж',
        Luxury: 'Luxury',
        Бестселлер: 'Бестселлер',
      },
      addToCart: 'В корзину',
      added: 'Добавлено',
      art: 'Арт.',
      volume50: '50 мл',
      volume15: 'Пробник 1.5 мл',
      volume100: '100 мл',
      volumeSet: 'Набор',
    },
    quality: {
      eyebrow: 'Стандарты качества ESSENS',
      title: 'Почему ароматы ESSENS держатся дольше обычной парфюмерной воды',
      body: 'Большинство магазинных ароматов относятся к классу Eau de Parfum (10–15% эссенций). Духи ESSENS содержат 20% чистых ароматических масел, проходят 8-недельное созревание в Чехии и разливаются в нейтральные итальянские флаконы.',
      stat1Desc: 'Концентрация ароматических эссенций класса Parfum',
      stat2Desc: 'Сертифицированное европейское производство',
      stat3Title: '40 сом',
      stat3Desc: 'Пробники 1.5 мл для комфортного подбора дома',
      cardTitle: 'Консультация и доставка',
      cardSubtitle: 'ESSENS Kyrgyzstan Online',
      deliveryTitle: 'Доставка по Бишкеку и всему Кыргызстану',
      deliveryDesc: 'Курьерская доставка в день заказа или отправка в регионы',
      hoursTitle: 'Понедельник – Пятница',
      hoursDesc: '09:30 – 17:30 (приём заказов 24/7)',
      whatsappCta: 'Написать в WhatsApp',
      distTitle: 'Дист. номер для скидки 40%:',
      distDesc: 'Укажите при регистрации и покупайте на 40% дешевле',
      btnRegister: 'Регистрация -40%',
      btnOrder: 'Оформить заказ',
    },
    productModal: {
      inStock: 'На складе',
      topNotes: 'Верхние ноты',
      heartNotes: 'Ноты сердца',
      baseNotes: 'Базовые ноты',
      format: 'Формат / Объём',
      addToBag: 'Добавить в корзину',
      close: 'Закрыть окно товара',
    },
    cart: {
      title: 'Корзина',
      close: 'Закрыть корзину',
      emptyTitle: 'Корзина пока пуста',
      emptyDesc:
        'Выберите духи ESSENS, уход Colostrum, добавки для здоровья или ароматы для дома.',
      freeActive: 'Бесплатная доставка курьером активирована.',
      freeRemaining: 'До бесплатной доставки осталось:',
      checkoutTitle: 'Оформление заказа',
      courier: 'Доставка курьером',
      pickup: 'Самовывоз',
      free: 'Бесплатно',
      freeByCall: 'Бесплатно (по звонку)',
      namePlaceholder: 'Ваше имя',
      phonePlaceholder: 'Телефон (+996 705 ...)',
      cityPlaceholder: 'Город или район доставки',
      payMbank: 'MBank / Элкарт QR',
      payCash: 'Наличными при получении',
      errContact: 'Укажите имя и корректный номер телефона в формате +996.',
      errCity: 'Укажите город или район для доставки курьером.',
      itemsLabel: 'Товары',
      deliveryLabel: 'Доставка',
      totalLabel: 'Итого',
      submitOrder: 'Подтвердить заказ',
      orderConfirmed: 'Заказ оформлен',
      pickupMsg: 'Менеджер свяжется с вами и уточнит удобное время выдачи заказа.',
      courierMsg: 'Курьер свяжется с вами по телефону для подтверждения доставки.',
      toPay: 'Итого к оплате',
      backToCatalog: 'Вернуться в каталог',
    },
    club: {
      eyebrow: 'Регистрация в Клуб ESSENS',
      title: 'Скидка 40% после регистрации',
      desc: 'Зарегистрируйтесь бесплатно, указав номер дистрибьютора ниже, и покупайте парфюмерию, косметику и БАДы ESSENS на 40% дешевле.',
      distLabel: 'Номер дистрибьютора для регистрации',
      copy: 'Скопировать',
      copied: 'Скопировано',
      withoutReg: 'Без регистрации (50 мл)',
      withReg: 'С регистрацией (-40%)',
      goReg: 'Перейти к регистрации',
      whatsappBtn: 'WhatsApp',
      formIntro: 'Или оставьте заявку — поможем зарегистрироваться:',
      namePlaceholder: 'Имя и фамилия',
      phonePlaceholder: 'WhatsApp / Телефон (+996...)',
      submitBtn: 'Оставить заявку на регистрацию (-40%)',
      successTitle: 'Заявка в Клуб ESSENS принята',
      successDesc:
        'Мы поможем оформить регистрацию по номеру дистрибьютора 950159356 и свяжемся с вами.',
      closeBtn: 'Закрыть',
      cities: ['Бишкек', 'Ош', 'Каракол', 'Джалал-Абад', 'Другой город Кыргызстана'],
    },
    chat: {
      buttonLabel: 'Чат-бот',
      title: 'Консультант ESSENS',
      subtitle: 'Подбор аромата · Скидка -40% · Цены',
      welcome:
        'Здравствуйте! Помогу подобрать аромат ESSENS, уход Colostrum или оформить бесплатную регистрацию по номеру 950159356 со скидкой 40%. Чем помочь?',
      starters: [
        'Посоветуйте женский аромат',
        'Как получить скидку 40%?',
        'Какие цены и условия доставки?',
      ],
      placeholder: 'Напишите вопрос...',
      send: 'Отправить',
      thinking: 'Печатает ответ...',
      errorFallback: 'Не удалось получить ответ. Попробуйте ещё раз.',
      close: 'Закрыть чат',
    },
    footer: {
      line: '+996 705 405 494 · @essens_bussines · Регистрация -40% (дист. номер 950159356) · Цены в сомах (KGS)',
    },
  },

  uz: {
    currency: 'som',
    nav: {
      perfume: 'Parfyumeriya',
      care: 'Kosmetika',
      health: 'Salomatlik',
      home: 'Uy uchun',
      club: 'ESSENS Klubi',
      cart: 'Savat',
      menuOpen: 'Menyuni ochish',
      menuClose: 'Menyuni yopish',
    },
    hero: {
      eyebrow1: 'ESSENS Kyrgyzstan',
      eyebrow2: '20% efir moylari',
      eyebrow3: 'KR bo‘ylab yetkazib berish',
      title: 'Yevropa parfyumeriyasi, kosmetikasi va parvarishi',
      subtitle:
        '20% konsentratsiyali original raqamli atirlar, Luxury Collection nisha flakonlari, Colostrum kosmetikasi va uy diffuzorlari som narxlarida.',
      ctaCatalog: 'Katalogni ochish',
      ctaClub: 'Ro‘yxatdan o‘tib -40% olish',
      factPerfume: 'Atir 50 ml',
      factPerfumeVal: '2 930 som',
      factReg: 'Ro‘yxatdan o‘tganda',
      factRegVal: '-40% (ID 950159356)',
      factPhone: 'Telefon / WhatsApp',
    },
    catalog: {
      title: 'Mahsulotlar katalogi',
      subtitle:
        'Notalarni ko‘rish uchun rasm ustiga olib boring yoki hajm va probnik tanlash uchun kartani oching.',
      searchPlaceholder: 'Qidirish: w211, m053, Colostrum...',
      clearSearch: 'Qidiruvni tozalash',
      sortFeatured: 'Ommaboplik bo‘yicha',
      sortAsc: 'Avval arzonlari',
      sortDesc: 'Avval qimmatlari',
      emptyTitle: 'So‘rovingiz bo‘yicha hech narsa topilmadi',
      emptyDesc: 'Boshqa toifani tanlang yoki qidiruvni tozalang.',
      showAll: 'Barcha katalogni ko‘rsatish',
      categories: {
        all: 'Barcha katalog',
        women: 'Ayollar atiri',
        men: 'Erkaklar atiri',
        luxury: 'Lyuks parfyum',
        care: 'Colostrum kosmetikasi',
        health: 'Salomatlik va BAD',
        home: 'Uy uchun hidlar',
      },
      categoryTags: {
        'Женский парфюм': 'Ayollar parfyumi',
        'Мужской парфюм': 'Erkaklar parfyumi',
        'Luxury Collection': 'Luxury to‘plami',
        'Colostrum Cosmetics': 'Colostrum parvarish',
        'Aloe Vera БАД': 'Aloe Vera BAD',
        Lactoferrin: 'Lactoferrin',
        'Home Perfume': 'Uy parfyumi',
      },
      featuredTags: {
        'Хит продаж': 'Xit',
        Luxury: 'Luxury',
        Бестселлер: 'Bestseller',
      },
      addToCart: 'Savatga',
      added: 'Qo‘shildi',
      art: 'Art.',
      volume50: '50 ml',
      volume15: 'Probnik 1.5 ml',
      volume100: '100 ml',
      volumeSet: 'To‘plam',
    },
    quality: {
      eyebrow: 'ESSENS sifat standartlari',
      title: 'Nega ESSENS atirlari oddiy parfyum suvidan uzoqroq turadi',
      body: 'Do‘konlardagi ko‘pgina atirlar Eau de Parfum (10–15% essensiya) turiga kiradi. ESSENS atirlari 20% sof efir moylarini o‘z ichiga oladi, Chexiyada 8 hafta yetiladi va neytral italyan flakonlariga quyiladi.',
      stat1Desc: 'Parfum toifasidagi hid essensiyalari konsentratsiyasi',
      stat2Desc: 'Sertifikatlangan Yevropa ishlab chiqarishi',
      stat3Title: '40 som',
      stat3Desc: 'Uyda qulay tanlash uchun 1.5 ml probniklar',
      cardTitle: 'Maslahat va yetkazib berish',
      cardSubtitle: 'ESSENS Kyrgyzstan Online',
      deliveryTitle: 'Bishkek va butun Qirg‘iziston bo‘ylab yetkazib berish',
      deliveryDesc: 'Buyurtma kuni kuryer orqali yoki hududlarga yuborish',
      hoursTitle: 'Dushanba – Juma',
      hoursDesc: '09:30 – 17:30 (onlayn buyurtmalar 24/7)',
      whatsappCta: 'WhatsApp orqali yozish',
      distTitle: '40% chegirma uchun dist. raqam:',
      distDesc: 'Ro‘yxatdan o‘tishda kiriting va 40% arzon xarid qiling',
      btnRegister: 'Ro‘yxatdan o‘tish -40%',
      btnOrder: 'Buyurtma berish',
    },
    productModal: {
      inStock: 'Omborda mavjud',
      topNotes: 'Yuqori notalar',
      heartNotes: 'Yurak notalari',
      baseNotes: 'Asosiy notalar',
      format: 'Format / Hajm',
      addToBag: 'Savatga qo‘shish',
      close: 'Oynani yopish',
    },
    cart: {
      title: 'Savat',
      close: 'Savatni yopish',
      emptyTitle: 'Savat hozircha bo‘sh',
      emptyDesc:
        'ESSENS atirlari, Colostrum parvarish vositalari yoki uy diffuzorlarini tanlang.',
      freeActive: 'Kuryer orqali bepul yetkazib berish faollashtirildi.',
      freeRemaining: 'Bepul yetkazib berishgacha qoldi:',
      checkoutTitle: 'Buyurtmani rasmiylashtirish',
      courier: 'Kuryer yetkazib berish',
      pickup: 'O‘zi olib ketish',
      free: 'Bepul',
      freeByCall: 'Bepul (qo‘ng‘iroq bilan)',
      namePlaceholder: 'Ismingiz',
      phonePlaceholder: 'Telefon (+996 705 ...)',
      cityPlaceholder: 'Yetkazib berish shahri yoki tumani',
      payMbank: 'MBank / Elkart QR',
      payCash: 'Olganda naqd pul',
      errContact: 'Ismingiz va +996 formatidagi to‘g‘ri telefon raqamingizni kiriting.',
      errCity: 'Yetkazib berish shahri yoki tumanini kiriting.',
      itemsLabel: 'Mahsulotlar',
      deliveryLabel: 'Yetkazib berish',
      totalLabel: 'Jami',
      submitOrder: 'Buyurtmani tasdiqlash',
      orderConfirmed: 'Buyurtma rasmiylashtirildi',
      pickupMsg: 'Menejer siz bilan bog‘lanib, olib ketish vaqtini aniqlaydi.',
      courierMsg: 'Kuryer yetkazib berish vaqtini kelishish uchun qo‘ng‘iroq qiladi.',
      toPay: 'To‘lov summasi',
      backToCatalog: 'Katalogga qaytish',
    },
    club: {
      eyebrow: 'ESSENS Klubiga ro‘yxatdan o‘tish',
      title: 'Ro‘yxatdan o‘tib 40% chegirma oling',
      desc: 'Quyidagi distribyutor raqamini kiritib bepul ro‘yxatdan o‘ting va ESSENS atirlari, kosmetikasi hamda BADlarini 40% arzonroq xarid qiling.',
      distLabel: 'Ro‘yxatdan o‘tish uchun distribyutor raqami',
      copy: 'Nusxalash',
      copied: 'Nusxalandi',
      withoutReg: 'Ro‘yxatdan o‘tmasdan (50 ml)',
      withReg: 'Ro‘yxatdan o‘tganda (-40%)',
      goReg: 'Ro‘yxatdan o‘tishga o‘tish',
      whatsappBtn: 'WhatsApp',
      formIntro: 'Yoki ariza qoldiring — ro‘yxatdan o‘tishda yordam beramiz:',
      namePlaceholder: 'Ism va familiya',
      phonePlaceholder: 'WhatsApp / Telefon (+996...)',
      submitBtn: 'Ro‘yxatdan o‘tishga ariza (-40%)',
      successTitle: 'ESSENS Klubiga ariza qabul qilindi',
      successDesc:
        '950159356 homiylik raqami orqali ro‘yxatdan o‘tishda yordam beramiz va siz bilan bog‘lanamiz.',
      closeBtn: 'Yopish',
      cities: ['Bishkek', 'Osh', 'Qorako‘l', 'Jalolobod', 'Qirg‘izistonning boshqa shahri'],
    },
    chat: {
      buttonLabel: 'Chat-bot',
      title: 'ESSENS Maslahatchisi',
      subtitle: 'Atir tanlash · -40% ro‘yxatdan o‘tish · Narxlar',
      welcome:
        'Assalomu alaykum! ESSENS atirlari, Colostrum parvarishini tanlashda va 950159356 raqami orqali 40% chegirma bilan ro‘yxatdan o‘tishda yordam beraman. Nima qiziqtiradi?',
      starters: [
        'Ayollar uchun atir tavsiya qiling',
        'Qanday qilib 40% chegirma olish mumkin?',
        'Narxlar va yetkazib berish qanday?',
      ],
      placeholder: 'Savolingizni yozing...',
      send: 'Yuborish',
      thinking: 'Javob yozilmoqda...',
      errorFallback: 'Javob olishda xatolik yuz berdi. Qayta urinib ko‘ring.',
      close: 'Chatni yopish',
    },
    footer: {
      line: '+996 705 405 494 · @essens_bussines · Ro‘yxatdan o‘tish -40% (dist. raqam 950159356) · Narxlar somda (KGS)',
    },
  },

  en: {
    currency: 'KGS',
    nav: {
      perfume: 'Perfumes',
      care: 'Cosmetics',
      health: 'Wellness',
      home: 'Home Scent',
      club: 'ESSENS Club',
      cart: 'Bag',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
    },
    hero: {
      eyebrow1: 'ESSENS Kyrgyzstan',
      eyebrow2: '20% aromatic oils',
      eyebrow3: 'Nationwide delivery',
      title: 'European perfumes, skincare & daily wellness',
      subtitle:
        'Signature numbered fragrances with 20% essence concentration, Luxury Collection niche bottles, Colostrum skincare, and home reed diffusers in KGS.',
      ctaCatalog: 'Browse catalog',
      ctaClub: 'Register for 40% off',
      factPerfume: 'Perfume 50 ml',
      factPerfumeVal: '2,930 KGS',
      factReg: 'With registration',
      factRegVal: '-40% (ID 950159356)',
      factPhone: 'Phone / WhatsApp',
    },
    catalog: {
      title: 'Product Catalog',
      subtitle:
        'Hover over photos to preview scent notes or open any item to select size and 1.5 ml testers.',
      searchPlaceholder: 'Search: w211, m053, Colostrum...',
      clearSearch: 'Clear search',
      sortFeatured: 'Most popular',
      sortAsc: 'Price: Low to High',
      sortDesc: 'Price: High to Low',
      emptyTitle: 'No products match your search',
      emptyDesc: 'Try choosing another category or clearing the search box.',
      showAll: 'Show all products',
      categories: {
        all: 'All Products',
        women: 'Women’s Perfumes',
        men: 'Men’s Perfumes',
        luxury: 'Luxury Collection',
        care: 'Colostrum Care',
        health: 'Health & Supplements',
        home: 'Home Perfume',
      },
      categoryTags: {
        'Женский парфюм': 'Women’s Perfume',
        'Мужской парфюм': 'Men’s Perfume',
        'Luxury Collection': 'Luxury Collection',
        'Colostrum Cosmetics': 'Colostrum Care',
        'Aloe Vera БАД': 'Aloe Vera Wellness',
        Lactoferrin: 'Lactoferrin',
        'Home Perfume': 'Home Perfume',
      },
      featuredTags: {
        'Хит продаж': 'Best Seller',
        Luxury: 'Luxury',
        Бестселлер: 'Top Pick',
      },
      addToCart: 'Add to bag',
      added: 'Added',
      art: 'SKU',
      volume50: '50 ml',
      volume15: 'Tester 1.5 ml',
      volume100: '100 ml',
      volumeSet: 'Set',
    },
    quality: {
      eyebrow: 'ESSENS Quality Standards',
      title: 'Why ESSENS fragrances last longer than standard Eau de Parfum',
      body: 'Most retail fragrances are Eau de Parfum (10–15% essence). ESSENS perfumes contain 20% pure aromatic oils, mature for 8 weeks in the Czech Republic, and come in sleek Italian glass bottles without luxury brand markups.',
      stat1Desc: 'Concentration of Parfum-grade aromatic essences',
      stat2Desc: 'Certified European GMP & ISO manufacturing',
      stat3Title: '40 KGS',
      stat3Desc: '1.5 ml testers for effortless home sampling',
      cardTitle: 'Consultation & Delivery',
      cardSubtitle: 'ESSENS Kyrgyzstan Online',
      deliveryTitle: 'Delivery in Bishkek & across Kyrgyzstan',
      deliveryDesc: 'Same-day courier delivery or regional dispatch',
      hoursTitle: 'Monday – Friday',
      hoursDesc: '09:30 – 17:30 (online orders 24/7)',
      whatsappCta: 'Message on WhatsApp',
      distTitle: 'Distributor ID for 40% off:',
      distDesc: 'Enter during registration to shop 40% cheaper',
      btnRegister: 'Register -40%',
      btnOrder: 'Place order',
    },
    productModal: {
      inStock: 'In stock',
      topNotes: 'Top notes',
      heartNotes: 'Heart notes',
      baseNotes: 'Base notes',
      format: 'Format / Size',
      addToBag: 'Add to shopping bag',
      close: 'Close product details',
    },
    cart: {
      title: 'Shopping Bag',
      close: 'Close bag',
      emptyTitle: 'Your bag is empty',
      emptyDesc:
        'Explore ESSENS perfumes, Colostrum skincare, supplements, or home reed diffusers.',
      freeActive: 'Free courier delivery unlocked.',
      freeRemaining: 'Free delivery threshold remaining:',
      checkoutTitle: 'Order Checkout',
      courier: 'Courier delivery',
      pickup: 'Pickup',
      free: 'Free',
      freeByCall: 'Free (by phone)',
      namePlaceholder: 'Your name',
      phonePlaceholder: 'Phone (+996 705 ...)',
      cityPlaceholder: 'City or delivery district',
      payMbank: 'MBank / Elcard QR',
      payCash: 'Cash on delivery',
      errContact: 'Please enter your name and a valid +996 phone number.',
      errCity: 'Please specify a city or district for courier delivery.',
      itemsLabel: 'Items',
      deliveryLabel: 'Delivery',
      totalLabel: 'Total',
      submitOrder: 'Confirm order',
      orderConfirmed: 'Order confirmed',
      pickupMsg: 'A manager will contact you shortly to arrange pickup.',
      courierMsg: 'Our courier will call to confirm your delivery window.',
      toPay: 'Total due',
      backToCatalog: 'Back to catalog',
    },
    club: {
      eyebrow: 'ESSENS Club Registration',
      title: 'Get 40% off when you register',
      desc: 'Register for free using the distributor ID below and enjoy 40% member savings on ESSENS perfumes, cosmetics, and wellness products.',
      distLabel: 'Distributor ID for registration',
      copy: 'Copy',
      copied: 'Copied',
      withoutReg: 'Retail price (50 ml)',
      withReg: 'Member price (-40%)',
      goReg: 'Go to registration',
      whatsappBtn: 'WhatsApp',
      formIntro: 'Or leave a request and we will help you register:',
      namePlaceholder: 'Full name',
      phonePlaceholder: 'WhatsApp / Phone (+996...)',
      submitBtn: 'Request registration (-40%)',
      successTitle: 'Registration request received',
      successDesc:
        'We will assist you with registration under distributor ID 950159356 and reach out shortly.',
      closeBtn: 'Close',
      cities: ['Bishkek', 'Osh', 'Karakol', 'Jalal-Abad', 'Other city in Kyrgyzstan'],
    },
    chat: {
      buttonLabel: 'Chat',
      title: 'ESSENS Assistant',
      subtitle: 'Fragrance advice · 40% off · Prices',
      welcome:
        'Hello! I can help you choose an ESSENS fragrance, Colostrum skincare, or register with distributor ID 950159356 for 40% off. How can I help?',
      starters: [
        'Recommend a women’s perfume',
        'How do I get 40% off?',
        'Prices & delivery options?',
      ],
      placeholder: 'Ask a question...',
      send: 'Send',
      thinking: 'Thinking...',
      errorFallback: 'Could not reach the assistant. Please try again.',
      close: 'Close chat',
    },
    footer: {
      line: '+996 705 405 494 · @essens_bussines · Register for -40% (ID 950159356) · Prices in KGS',
    },
  },
};
