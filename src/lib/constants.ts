export const PRODUCTS = [
  {
    id: 'classic',
    name: 'Dragon Classic',
    subtitle: 'Классическая аджика',
    description: 'Традиционный рецепт, выдержанный веками. Идеальный баланс остроты и аромата. Красный перец, чеснок, грецкий орех, хмели-сунели — каждый ингредиент отобран вручную.',
    heat: 3,
    maxHeat: 5,
    price: 490,
    weight: '200 мл',
    color: '#E31E00',
    ingredients: ['Красный перец', 'Чеснок', 'Грецкий орех', 'Хмели-сунели', 'Кориандр', 'Соль'],
    image: '/images/classic.png',
    badge: 'Бестселлер',
  },
  {
    id: 'inferno',
    name: 'Dragon Inferno',
    subtitle: 'Экстра-острая аджика',
    description: 'Для тех, кто не боится огня. Carolina Reaper и Trinidad Scorpion в составе делают эту аджику настоящим испытанием. Только для смельчаков.',
    heat: 5,
    maxHeat: 5,
    price: 690,
    weight: '200 мл',
    color: '#B71500',
    ingredients: ['Carolina Reaper', 'Trinidad Scorpion', 'Чеснок', 'Грецкий орех', 'Специи'],
    image: '/images/inferno.png',
    badge: 'Огонь',
  },
  {
    id: 'golden',
    name: 'Dragon Gold',
    subtitle: 'Мягкая золотая аджика',
    description: 'Нежная и ароматная, с жёлтым перцем и куркумой. Мягкое тепло, которое раскрывается постепенно. Идеальна для тех, кто ценит вкус больше остроты.',
    heat: 1,
    maxHeat: 5,
    price: 550,
    weight: '200 мл',
    color: '#FFB800',
    ingredients: ['Жёлтый перец', 'Куркума', 'Чеснок', 'Кинза', 'Грецкий орех', 'Шафран'],
    image: '/images/golden.png',
    badge: 'Новинка',
  },
  {
    id: 'smoky',
    name: 'Dragon Smoke',
    subtitle: 'Копчёная аджика',
    description: 'Перцы холодного копчения на дубовой щепе придают этой аджике глубокий дымный характер. Незаменима для мяса на гриле и барбекю.',
    heat: 3,
    maxHeat: 5,
    price: 590,
    weight: '200 мл',
    color: '#FF6B00',
    ingredients: ['Копчёный перец', 'Паприка', 'Чеснок', 'Грецкий орех', 'Дубовая щепа'],
    image: '/images/smoky.png',
    badge: 'Хит сезона',
  },
  {
    id: 'green',
    name: 'Dragon Herb',
    subtitle: 'Зелёная аджика с травами',
    description: 'Свежая зелёная аджика с базиликом, кинзой и зелёным перцем. Яркий травяной вкус с приятной остротой. Идеальна для рыбы и овощей.',
    heat: 2,
    maxHeat: 5,
    price: 520,
    weight: '200 мл',
    color: '#4CAF50',
    ingredients: ['Зелёный перец', 'Базилик', 'Кинза', 'Чеснок', 'Грецкий орех', 'Укроп'],
    image: '/images/green.png',
    badge: null,
  },
] as const;

export const HERO_MODES = [
  { id: 'liquid', name: 'Liquid Inferno', icon: '🌊' },
  { id: 'dragon', name: "Dragon's Breath", icon: '🐉' },
  { id: 'drip', name: 'The Drip', icon: '💧' },
  { id: 'volcano', name: 'Volcanic', icon: '🌋' },
] as const;

export type HeroMode = typeof HERO_MODES[number]['id'];

export const NAV_LINKS = [
  { href: '/', label: 'Главная' },
  { href: '/catalog', label: 'Продукция' },
  { href: '/about', label: 'О нас' },
  { href: '/contacts', label: 'Контакты' },
] as const;

export const BRAND_STORY = {
  title: 'Рождённая в огне',
  paragraphs: [
    'Dragon Blood — это не просто аджика. Это философия вкуса, рождённая в горах Кавказа и закалённая огнём современных кулинарных технологий.',
    'Каждая банка Dragon Blood — результат многомесячной работы. Мы отбираем перцы на пике зрелости, используем только свежий чеснок и грецкие орехи нового урожая.',
    'Наш секрет — в балансе. Мы не гонимся за бессмысленной остротой. Каждый вид аджики Dragon Blood — это симфония вкусов, где острота лишь одна из нот.',
  ],
};

export const STATS = [
  { value: '12', label: 'видов перца', suffix: '+' },
  { value: '48', label: 'часов ферментации', suffix: 'ч' },
  { value: '100', label: 'натуральный состав', suffix: '%' },
  { value: '5000', label: 'довольных клиентов', suffix: '+' },
];

export const REVIEWS = [
  {
    name: 'Александр К.',
    text: 'Dragon Classic — идеальная аджика. Не слишком острая, но с характером. Теперь не представляю шашлык без неё.',
    rating: 5,
    product: 'Dragon Classic',
  },
  {
    name: 'Мария С.',
    text: 'Попробовала Dragon Gold и влюбилась! Нежная, ароматная, с потрясающим послевкусием. Добавляю буквально везде.',
    rating: 5,
    product: 'Dragon Gold',
  },
  {
    name: 'Дмитрий В.',
    text: 'Inferno — это вызов! Реально острая, но при этом вкусная. Не просто жжёт, а раскрывает букет вкусов. Респект!',
    rating: 5,
    product: 'Dragon Inferno',
  },
  {
    name: 'Елена П.',
    text: 'Dragon Smoke — открытие года. Копчёный аромат невероятный. Муж теперь готовит бургеры только с ней.',
    rating: 5,
    product: 'Dragon Smoke',
  },
];

export const RECIPES = [
  {
    title: 'Хачапури с Dragon Classic',
    time: '45 мин',
    difficulty: 'Средне',
    description: 'Классическое хачапури по-аджарски с щедрой порцией Dragon Classic внутри. Сырная начинка с аджикой — это совершенно новый уровень.',
  },
  {
    title: 'Стейк с соусом Dragon Smoke',
    time: '30 мин',
    difficulty: 'Легко',
    description: 'Рибай на гриле с соусом из Dragon Smoke, сливочного масла и розмарина. Копчёная аджика идеально дополняет мясо.',
  },
  {
    title: 'Паста Arrabiata с Dragon Inferno',
    time: '25 мин',
    difficulty: 'Легко',
    description: 'Итальянская классика с кавказским характером. Томатный соус с Dragon Inferno превращает простую пасту в огненное блюдо.',
  },
];
