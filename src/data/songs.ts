export type TileArt =
  | 'bee' | 'hive' | 'honey' | 'sun' | 'monaco' | 'roulette' | 'yacht' | 'cry' | 'bread' | 'eagle' | 'fork' | 'crow' | 'flock' | 'melon' | 'orange' | 'heartHalf'
  | 'handHeart' | 'handsUp' | 'poplar' | 'fluff' | 'compare' | 'helmet' | 'tank' | 'bridge' | 'calendar2000' | 'bigben' | 'wave'
  | 'million' | 'roses' | 'twoEyes' | 'blackSwatch' | 'romance' | 'boat' | 'mullet' | 'sailor' | 'stop' | 'locomotive' | 'rails' | 'semaphore' | 'moonNight' | 'curtain' | 'letter'
  | 'berry' | 'raspberry' | 'phoneHeart' | 'singer' | 'bliss' | 'pointYou' | 'net' | 'phoneDance' | 'dragee' | 'pharma' | 'sigma' | 'glove' | 'duo' | 'ruble' | 'micRap'
  | 'jetPlane' | 'emiratesTower' | 'snowCloud' | 'snowFlame' | 'king' | 'prince' | 'castle' | 'crown' | 'dancer' | 'nightDancer' | 'headVoices' | 'padlock'
  | 'winterIce' | 'beeValenki' | 'sleepyComb' | 'beeHeart' | 'bankHouse' | 'queenAce' | 'sunriseBridge' | 'fireworks'
  | 'waterSplash' | 'djTechno' | 'lowBattery' | 'babyFace' | 'cassette' | 'sunHeat' | 'july' | 'campfire' | 'train' | 'anchorPort' | 'bus' | 'rain'
  | 'painter' | 'singerMic' | 'eye' | 'fullBasket' | 'guitar' | 'sodaCup';

export type IconName =
  | 'Waves' | 'Headphones' | 'CupSoda' | 'BatteryLow' | 'Baby' | 'CassetteTape' | 'Sun' | 'Users' | 'Flame' | 'TrainFront' | 'Anchor'
  | 'Bus' | 'CloudRain' | 'Palette' | 'MicVocal' | 'Eye' | 'ShoppingBasket' | 'Guitar' | 'Citrus' | 'Laugh' | 'TrendingUp' | 'Banknote' | 'CircleCheck';

export type TileTone = 'coral' | 'amber' | 'mint' | 'sky' | 'violet' | 'rose' | 'lime' | 'ink';

export interface RebusTile {
  img?: string;
  art?: TileArt;
  icon?: IconName;
  label: string;
  op?: string;
  tone: TileTone;
}

const ICON_ART: Partial<Record<IconName, TileArt>> = {
  Waves: 'waterSplash',
  CupSoda: 'sodaCup',
  BatteryLow: 'lowBattery',
  Baby: 'babyFace',
  CassetteTape: 'cassette',
  Sun: 'sunHeat',
  Flame: 'campfire',
  TrainFront: 'train',
  Anchor: 'anchorPort',
  Bus: 'bus',
  CloudRain: 'rain',
  Palette: 'painter',
  MicVocal: 'singerMic',
  Eye: 'eye',
  ShoppingBasket: 'fullBasket',
  Guitar: 'guitar',
};

export function tileArt(tile: RebusTile): TileArt | undefined {
  return tile.art ?? (tile.icon ? ICON_ART[tile.icon] : undefined);
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  year: string;
  tiles: [RebusTile, RebusTile, RebusTile, RebusTile];
  derivation: string;
  context: string;
  hostScript: string;
  hook: string;
}

export interface Tour {
  id: string;
  number: number;
  label: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  accent: string;
  accent2: string;
  accent3: string;
  ink: string;
  intro: string;
  rules: string[];
  outro: string;
  songs: Song[];
}

export const TOURS: Tour[] = [
  {
    id: 'efir',
    number: 1,
    label: 'Тур 1',
    title: 'Горячий эфир',
    subtitle: 'Хиты Европы Плюс',
    tagline: 'Большие припевы и максимум узнаваемости',
    description: 'Пять русскоязычных хитов из эфира Европы Плюс. Разминка для зала: включаем радио и собираем названия из четырёх картинок.',
    accent: '#ff6a4d',
    accent2: '#ffc857',
    accent3: '#ff9d84',
    ink: '#2a120c',
    intro: 'Добрый вечер! В эфире — «Музыкальный ребус». Первый тур — «Горячий эфир»: пять песен, которые вы точно слышали по радио. Четыре картинки — одна песня. Никаких подсказок: только логика и наслушанность!',
    rules: [
      'На загадку — 60 секунд. Обсуждать можно, выкрикивать — нет.',
      'Ответ принимается только по поднятой руке. Ведущий выбирает, кто отвечает.',
      'Правильный ответ — 1 балл. За песню без автора балл не начисляется.',
      'После сигнала ведущий открывает ответ и включает припев.',
    ],
    outro: 'Первый тур был разогревом. Дальше — больше ностальгии: включаем кассетник и переносимся в девяностые.',
    songs: [
      {
        id: 'bee',
        title: 'Пчеловод',
        artist: 'RASA',
        year: '2019',
        tiles: [
          { img: 'stock/bee-flower.jpg', art: 'bee', label: 'пчела', op: '+', tone: 'amber' },
          { img: 'stock/water-splash.jpg', icon: 'Waves', label: 'вода', op: '− А', tone: 'sky' },
          { img: 'stock/beehive-wood.jpg', art: 'hive', label: 'улей', tone: 'coral' },
          { img: 'stock/honey-jar.jpg', art: 'honey', label: 'мёд', tone: 'amber' },
        ],
        derivation: 'ПЧЕЛА + ВОДА − последняя А = ПЧЕЛОВОД. Улей и мёд подсказывают профессию героя.',
        context: 'Хит RASA 2019 года, который сделал исполнителя известным всей стране. Название — профессия, а не имя героя.',
        hostScript: 'Первая песня — та, что заставила всю страну танцевать под слово из шести букв. Смотрите на четыре картинки: слева направо, как в ребусе.',
        hook: 'Пчела + вода без последней буквы = профессия.',
      },
      {
        id: 'sun',
        title: 'Солнце Монако',
        artist: 'Люся Чеботина',
        year: '2021',
        tiles: [
          { img: 'stock/sun-sky.jpg', art: 'sun', label: 'солнце', op: '+', tone: 'amber' },
          { img: 'stock/monaco-flag.jpg', art: 'monaco', label: 'флаг Монако', op: '=', tone: 'coral' },
          { img: 'stock/casino-roulette.jpg', art: 'roulette', label: 'казино', tone: 'violet' },
          { img: 'stock/yacht-sea.jpg', art: 'yacht', label: 'яхта', tone: 'sky' },
        ],
        derivation: 'СОЛНЦЕ + МОНАКО. Рулетка и яхта — образы княжества-казино на море.',
        context: 'Солнечный поп-хит Люси Чеботиной, выпущенный в 2021 году и ставший одним из самых ротируемых на российском радио.',
        hostScript: 'Смотрите на небо, на флаг и на всё, что окружает эти картинки. Ответ — название песни, где солнце светит круглый год.',
        hook: 'Солнце + княжество на море.',
      },
      {
        id: 'cry',
        title: 'Плачу на техно',
        artist: 'Cream Soda & Хлеб',
        year: '2020',
        tiles: [
          { img: 'stock/woman-tears.jpg', art: 'cry', label: 'плачу', op: '+', tone: 'sky' },
          { img: 'stock/headphones.jpg', art: 'djTechno', label: 'техно', op: '=', tone: 'violet' },
          { img: 'stock/bread-loaf.jpg', art: 'bread', label: 'хлеб', tone: 'amber' },
          { img: 'stock/soda-drink.jpg', icon: 'CupSoda', label: 'газировка', tone: 'coral' },
        ],
        derivation: 'ПЛАЧУ (слёзы) + ТЕХНО (диджей с колонками) = «Плачу на техно». Буханка — участник «Хлеб», а сливочная газировка — Cream Soda.',
        context: 'Совместная версия Cream Soda и Хлеба, вышедшая в 2020 году. Название буквально описывает настроение: грустно, но танцевать хочется.',
        hostScript: 'Если вам грустно, но ноги сами идут в пляс — этот ребус для вас. Кто прячется за буханкой и стаканом газировки?',
        hook: 'Слёзы под наушники, а рядом — дуэт со странными именами.',
      },
      {
        id: 'eagle',
        title: 'Орлы или вороны',
        artist: 'Максим Фадеев & Григорий Лепс',
        year: '2017',
        tiles: [
          { img: 'stock/eagle-bird.jpg', art: 'eagle', label: 'орёл', op: '+', tone: 'amber' },
          { img: 'stock/road-fork.jpg', art: 'fork', label: 'или', op: '+', tone: 'coral' },
          { img: 'stock/crow-bird.jpg', art: 'crow', label: 'ворона', op: '=', tone: 'violet' },
          { img: 'stock/flock-birds.jpg', art: 'flock', label: 'стая', tone: 'sky' },
        ],
        derivation: 'ОРЛЫ ИЛИ ВОРОНЫ. Развилка со словом «или» — главная подсказка; стая напоминает о множественном числе.',
        context: 'Хит Максима Фадеева и Григория Лепса 2017 года: песня-выбор между двумя стаями и двумя жизненными стратегиями.',
        hostScript: 'Слева — гордая птица, справа — её полная противоположность. А между ними — развилка. Что выбираем?',
        hook: 'Гордая птица или стайная — выбирайте.',
      },
      {
        id: 'malo',
        title: 'Мало половин',
        artist: 'Ольга Бузова',
        year: '2018',
        tiles: [
          { img: 'stock/low-battery.jpg', icon: 'BatteryLow', label: 'мало', op: '+', tone: 'rose' },
          { img: 'stock/watermelon.jpg', art: 'melon', label: 'половина', op: '+', tone: 'coral' },
          { img: 'stock/orange-fruit.jpg', art: 'orange', label: 'половина', op: '+', tone: 'amber' },
          { img: 'stock/red-heart.jpg', art: 'heartHalf', label: 'половина', tone: 'rose' },
        ],
        derivation: 'МАЛО + ПОЛОВИНА + ПОЛОВИНА + ПОЛОВИНА = МАЛО ПОЛОВИН. Пустая батарейка подсказывает слово «мало».',
        context: 'Дебютный сольный сингл Ольги Бузовой 2018 года, мгновенно ставший мемом и радиохитом.',
        hostScript: 'Три половинки — это ещё не целое. А заряда на экране совсем мало. Складываем и слушаем, что получилось.',
        hook: 'Половина + половина + половина, а заряда мало.',
      },
    ],
  },
  {
    id: 'nineties',
    number: 2,
    label: 'Тур 2',
    title: 'Золотые девяностые',
    subtitle: 'Хиты 90-х',
    tagline: 'Ностальгия под кассетный шум',
    description: 'Пять русских песен, выросших вместе с целым поколением: двор, дискотека, кассетник и первые большие хиты.',
    accent: '#a78bfa',
    accent2: '#ff7eb6',
    accent3: '#5ad1ff',
    ink: '#130b2b',
    intro: 'Второй тур — «Золотые девяностые». Сейчас включим кассетник, и зал вспомнит, что такое подъезд, дискотека и первая любовь. Правила те же: четыре картинки, одна песня, 60 секунд на размышление.',
    rules: [
      'На загадку — 60 секунд. Версии принимаются только по поднятой руке.',
      'Название песни и исполнитель — по 1 баллу каждый. Можно ответить и одним, но балл будет один.',
      'Ведущий открывает ответ только после сигнала таймера или досрочного ответа.',
      'После ответа коротко напоминаем, как читался ребус.',
    ],
    outro: 'Девяностые закончились, но музыка осталась. Третий тур — «Ресторан и кабаре»: наливаем чай, достаём гитару и поём про любовь.',
    songs: [
      {
        id: 'kroshka',
        title: 'Крошка моя',
        artist: 'Руки Вверх!',
        year: '1998',
        tiles: [
          { img: 'stock/baby-child.jpg', icon: 'Baby', label: 'крошка', op: '+', tone: 'rose' },
          { img: 'stock/heart-hands.jpg', art: 'handHeart', label: 'моя', tone: 'coral' },
          { img: 'stock/cassette-tape.jpg', icon: 'CassetteTape', label: 'кассета', tone: 'violet' },
          { img: 'stock/concert-hands.jpg', art: 'handsUp', label: 'руки вверх', tone: 'sky' },
        ],
        derivation: 'КРОШКА + МОЯ (рука у сердца). Кассета и поднятые руки указывают на группу «Руки Вверх!» и эпоху кассетников.',
        context: 'Главный танцполный хит «Руки Вверх!» конца 90-х. Название — ласковое обращение к девушке, по которой скучает герой.',
        hostScript: 'Первая песня второго тура начинается с одного очень ласкового слова. Кассета и руки, поднятые вверх, подскажут, кто её поёт.',
        hook: 'Малышка + рука у сердца + руки вверх.',
      },
      {
        id: 'puh',
        title: 'Тополиный пух',
        artist: 'Иванушки International',
        year: '1997',
        tiles: [
          { img: 'stock/poplar-tree.jpg', art: 'poplar', label: 'тополь', op: '+', tone: 'lime' },
          { img: 'stock/poplar-fluff.jpg', art: 'fluff', label: 'пух', op: '=', tone: 'sky' },
          { img: 'stock/summer-heat.jpg', art: 'sunHeat', label: 'жара', tone: 'amber' },
          { img: 'stock/three-friends.jpg', art: 'july', label: 'июль', tone: 'coral' },
        ],
        derivation: 'ТОПОЛЬ + ПУХ = ТОПОЛИНЫЙ ПУХ. Солнце с термометром — это «жара», листок календаря с цифрой 7 — «июль»: припев «Тополиный пух, жара, июль».',
        context: 'Летний хит группы «Иванушки International», вышедший в 1997 году. Строка «Тополиный пух, жара, июль» знакома даже тем, кто не помнит остальной текст.',
        hostScript: 'Дерево, белый пух, палящее солнце и листок календаря с цифрой 7. Какая летняя песня начинается этими словами?',
        hook: 'Тополь + пух + жара + июль.',
      },
      {
        id: 'voyna',
        title: 'Как на войне',
        artist: 'Агата Кристи',
        year: '1993',
        tiles: [
          { img: 'stock/mirror-reflection.jpg', art: 'compare', label: 'как', tone: 'violet' },
          { img: 'stock/military-helmet.jpg', art: 'helmet', label: 'каска', op: '+', tone: 'lime' },
          { img: 'stock/military-tank.jpg', art: 'tank', label: 'танк', tone: 'coral' },
          { img: 'stock/campfire-flame.jpg', icon: 'Flame', label: 'огонь', tone: 'amber' },
        ],
        derivation: 'КАК (сравнение) + НА ВОЙНЕ (каска, танк, огонь). Вместе — «Как на войне».',
        context: 'Одна из самых известных песен «Агаты Кристи» с альбома «Позорная звезда» (1993). Название стало крылатой фразой о предельном напряжении.',
        hostScript: 'Слева — знак сравнения. Дальше — три приметы войны. Соберите фразу, которую мы говорим, когда всё всерьёз.',
        hook: 'Сравнение + каска, танк, огонь.',
      },
      {
        id: 'vlad',
        title: 'Владивосток 2000',
        artist: 'Мумий Тролль',
        year: '1997',
        tiles: [
          { img: 'stock/train-station.jpg', icon: 'TrainFront', label: 'поезд', op: '+', tone: 'sky' },
          { img: 'stock/seaport-harbor.jpg', icon: 'Anchor', label: 'порт', op: '+', tone: 'violet' },
          { img: 'stock/suspension-bridge.jpg', art: 'bridge', label: 'мост', op: '+', tone: 'coral' },
          { img: 'stock/fireworks-night.jpg', art: 'calendar2000', label: '2000', tone: 'amber' },
        ],
        derivation: 'Поезд + порт и мост = город у Тихого океана, ВЛАДИВОСТОК. Календарь подсказывает год — 2000.',
        context: 'Песня с дебютного альбома «Морская» (1997), ставшая визитной карточкой Мумий Тролля. Владивосток в ней — точка на карте и состояние свободы.',
        hostScript: 'Поезд едет на восток, к портовому городу у моря. А календарь показывает, какой год у нас на дворе.',
        hook: 'Поезд + порт + мост + 2000.',
      },
      {
        id: 'london',
        title: 'Лондон, гудбай',
        artist: 'Кар-Мэн',
        year: '1991',
        tiles: [
          { img: 'stock/big-ben.jpg', art: 'bigben', label: 'Биг-Бен', op: '+', tone: 'violet' },
          { img: 'stock/london-bus.jpg', icon: 'Bus', label: 'автобус', op: '+', tone: 'coral' },
          { img: 'stock/rain-window.jpg', icon: 'CloudRain', label: 'дождь', op: '+', tone: 'sky' },
          { img: 'stock/wave-hand.jpg', art: 'wave', label: 'гудбай', tone: 'amber' },
        ],
        derivation: 'Биг-Бен, красный автобус и дождь = ЛОНДОН. Машущая рука с чемоданом = «гудбай».',
        context: 'Хит Кар-Мэна из начала 90-х, с которого началась мода на зарубежные города в русской поп-музыке.',
        hostScript: 'Часы, автобус и дождь — вы уже поняли, какой это город. Осталось помахать ему рукой.',
        hook: 'Часы + автобус + дождь + прощание.',
      },
    ],
  },
  {
    id: 'cabaret',
    number: 3,
    label: 'Тур 3',
    title: 'Ресторан и кабаре',
    subtitle: 'Ресторанные и кабацкие песни',
    tagline: 'Романс, шансон и немного театра',
    description: 'Пять песен, которые поют под гитару, за столиком и с бокалом: от одесских шаланд до фронтовой «Тёмной ночи».',
    accent: '#f2b45c',
    accent2: '#e5484d',
    accent3: '#ffe2a8',
    ink: '#2a0d0a',
    intro: 'Третий тур — «Ресторан и кабаре». Представьте столик у сцены, гитару и человека, который начинает петь тихо, а заканчивает весь зал. Здесь поют сердцем, а ребусы читают внимательно.',
    rules: [
      'На загадку — 60 секунд. Можно взять паузу на размышление, но не на подсказки.',
      'Ответ принимается только с названием песни и автором или исполнителем.',
      'Если зал называет только автора музыки, а не исполнителя, ведущий решает, засчитать ли балл.',
      'Правильный ответ — 1 балл. После ответа звучит фрагмент песни.',
    ],
    outro: 'За столиками допели, бокалы подняли. Четвёртый тур — «ТикТок-вирус»: достаём телефоны и вспоминаем, что завирусилось в коротких видео.',
    songs: [
      {
        id: 'milion',
        title: 'Миллион алых роз',
        artist: 'Алла Пугачёва',
        year: '1982',
        tiles: [
          { img: 'stock/million-dollars.jpg', art: 'million', label: '1 000 000', op: '+', tone: 'amber' },
          { img: 'stock/red-roses.jpg', art: 'roses', label: 'алые розы', op: '=', tone: 'coral' },
          { img: 'stock/artist-painter.jpg', icon: 'Palette', label: 'художник', tone: 'violet' },
          { img: 'stock/female-singer.jpg', icon: 'MicVocal', label: 'певица', tone: 'rose' },
        ],
        derivation: '1 000 000 + АЛЫЕ РОЗЫ. Палитра — художник Нико Пиросмани, микрофон — Алла Пугачёва.',
        context: 'Песня Аллы Пугачёвой на стихи Андрея Вознесенского, основанная на реальной истории грузинского художника Нико Пиросмани.',
        hostScript: 'Эта история началась с художника, который продал всё ради букета. Сколько там было цветов? Считайте!',
        hook: 'Цифра с шестью нулями + красные цветы + художник.',
      },
      {
        id: 'ochi',
        title: 'Очи чёрные',
        artist: 'Фёдор Шаляпин',
        year: 'XIX век',
        tiles: [
          { img: 'stock/eye-closeup.jpg', icon: 'Eye', label: 'око', op: '×2', tone: 'amber' },
          { img: 'stock/woman-eyes.jpg', art: 'twoEyes', label: 'очи', op: '=', tone: 'violet' },
          { img: 'stock/black-color.jpg', art: 'blackSwatch', label: 'чёрный', tone: 'ink' },
          { img: 'stock/candle-wine.jpg', art: 'romance', label: 'романс', tone: 'rose' },
        ],
        derivation: 'ОКО во множественном числе — ОЧИ. Чёрная краска даёт «чёрные», а свеча и гитара — жанр романса.',
        context: 'Старинный романс, известный в исполнении Фёдора Шаляпина. Его пели в гостиных и ресторанах, а сегодня узнают с первых нот.',
        hostScript: 'Слева — глаз. Умножьте его на два и добавьте цвет. Свеча и гитара подскажут жанр.',
        hook: 'Глаз × 2 + чёрный цвет + романс.',
      },
      {
        id: 'shalandy',
        title: 'Шаланды, полные кефали',
        artist: 'Марк Бернес',
        year: '1943',
        tiles: [
          { img: 'stock/fishing-boat.jpg', art: 'boat', label: 'шаланда', op: '+', tone: 'sky' },
          { img: 'stock/basket-fish.jpg', icon: 'ShoppingBasket', label: 'полная', op: '+', tone: 'amber' },
          { img: 'stock/mullet-fish.jpg', art: 'mullet', label: 'кефаль', op: '=', tone: 'mint' },
          { img: 'stock/sailor.jpg', art: 'sailor', label: 'моряк', tone: 'coral' },
        ],
        derivation: 'ШАЛАНДА + ПОЛНАЯ + КЕФАЛЬ. Моряк — герой песни Костя, который плывёт в Одессу.',
        context: 'Песня из фильма «Два бойца» (1943) в исполнении Марка Бернеса. Одесский колорит, море и рыбак Костя, который плывёт к девушке.',
        hostScript: 'Лодка, полная корзина и рыба. Кто из моряков плывёт в Одессу?',
        hook: 'Лодка + полная + рыба + моряк.',
      },
      {
        id: 'parovoz',
        title: 'Постой, паровоз',
        artist: 'Юрий Никулин',
        year: '1965',
        tiles: [
          { img: 'stock/stop-sign.jpg', art: 'stop', label: 'стоп', op: '+', tone: 'coral' },
          { img: 'stock/parovoz.jpg', art: 'locomotive', label: 'паровоз', op: '=', tone: 'violet' },
          { img: 'stock/railway-tracks.jpg', art: 'rails', label: 'рельсы', tone: 'amber' },
          { img: 'stock/semaphore.jpg', art: 'semaphore', label: 'семафор', tone: 'mint' },
        ],
        derivation: 'СТОП + ПАРОВОЗ = ПОСТОЙ, ПАРОВОЗ. Рельсы и семафор — приметы железной дороги.',
        context: 'Песня из комедии «Операция „Ы“ и другие приключения Шурика» (1965). В фильме её поёт Юрий Никулин, а знакомые слова подхватывает весь зал.',
        hostScript: 'Красный стоп-сигнал, паровоз и рельсы. Какая фраза просит машину не стучать колёсами?',
        hook: 'Стоп + паровоз + рельсы.',
      },
      {
        id: 'noch',
        title: 'Тёмная ночь',
        artist: 'Марк Бернес',
        year: '1943',
        tiles: [
          { img: 'stock/dark-night.jpg', art: 'curtain', label: 'тёмная', op: '+', tone: 'violet' },
          { img: 'stock/moon-night.jpg', art: 'moonNight', label: 'ночь', op: '=', tone: 'ink' },
          { img: 'stock/envelope-letter.jpg', art: 'letter', label: 'письмо', tone: 'amber' },
          { img: 'stock/guitar.jpg', icon: 'Guitar', label: 'гитара', tone: 'coral' },
        ],
        derivation: 'ТЁМНАЯ (задёрнутая штора) + НОЧЬ. Письмо и гитара — образы фронтовой песни из фильма «Два бойца».',
        context: 'Одна из самых проникновенных песен о войне, написанная для фильма «Два бойца» (1943) и исполненная Марком Бернесом.',
        hostScript: 'Ночь, задёрнутая штора, письмо и гитара. Эта песня звучит как колыбельная для того, кто на фронте.',
        hook: 'Ночь + темнота + письмо + гитара.',
      },
    ],
  },
  {
    id: 'tiktok',
    number: 4,
    label: 'Тур 4',
    title: 'ТикТок-вирус',
    subtitle: 'Хиты TikTok',
    tagline: 'Тренды, которые залетели в каждый телефон',
    description: 'Пять русских хитов, которые сейчас звучат в каждом втором коротком видео: MACAN & YASMI, VILLIAN & madk1d, «Шадэ», «Кто пчелок уважает» и «БАНК».',
    accent: '#3ee6b0',
    accent2: '#5bb8ff',
    accent3: '#d7ff5a',
    ink: '#06231e',
    intro: 'Четвёртый тур — «ТикТок-вирус». Достаём телефоны, но не для подсказок, а чтобы вспомнить, что мы слышали в каждом втором коротком видео. Финальный рывок: четыре картинки, одна песня, 60 секунд.',
    rules: [
      'На загадку — 60 секунд. Обсуждать можно, гуглить — нет.',
      'Ответ принимается только по поднятой руке: название песни и исполнитель.',
      'Правильный ответ — 1 балл. В финальном туре баллы удваиваются: 2 балла за полный ответ.',
      'После сигнала ведущий открывает ответ и включает трек.',
    ],
    outro: 'Вот и всё! Считаем баллы, благодарим зал и включаем финальный трек. Спасибо, что играли в «Музыкальный ребус»!',
    songs: [
      {
        id: 'jet',
        title: 'Jet',
        artist: 'MACAN & YASMI',
        year: '2025',
        tiles: [
          { img: 'stock/jet-plane.jpg', art: 'jetPlane', label: 'реактивный самолёт', op: '+', tone: 'amber' },
          { img: 'stock/jet-flight.jpg', art: 'emiratesTower', label: 'небоскрёб в Дубае', op: '+', tone: 'sky' },
          { img: 'stock/jet-speed.jpg', art: 'snowCloud', label: 'туча со снегом', op: '+', tone: 'coral' },
          { img: 'stock/jet-sky.jpg', art: 'snowFlame', label: 'огонь и снежинка', tone: 'violet' },
        ],
        derivation: 'Четыре картинки — весь припев: «Джеб, ушёл, джеб, ушёл — джет» (реактивный самолёт), «Меня укачает Emirates» (небоскрёб в Дубае), «Небо роняет снег, но я могу его поджечь» (туча со снегом и огонь). Ответ — Jet.',
        context: '«Jet» — трек MACAN и YASMI из альбома BRATLAND (2025); в коротких видео его узнают по припеву про Emirates и снег, который можно поджечь.',
        hostScript: 'Реактивный самолёт, небоскрёб в Дубае, снег из тучи и огонь. Вспомните припев: «Джеб, ушёл — джет, меня укачает Emirates, небо роняет снег, но я могу его поджечь». Что это за трек?',
        hook: 'Самолёт + Эмираты + снег + огонь = Jet.',
      },
      {
        id: 'dinastiya',
        title: 'ДИНАСТИЯ',
        artist: 'VILLIAN & madk1d',
        year: '2026',
        tiles: [
          { img: 'stock/dynasty-kings.jpg', art: 'king', label: 'король', op: '+', tone: 'amber' },
          { img: 'stock/dynasty-family.jpg', art: 'prince', label: 'наследник', op: '+', tone: 'coral' },
          { img: 'stock/dynasty-castle.jpg', art: 'castle', label: 'замок', op: '+', tone: 'mint' },
          { img: 'stock/dynasty-royal.jpg', art: 'crown', label: 'корона', tone: 'violet' },
        ],
        derivation: 'КОРОЛЬ + НАСЛЕДНИК + ЗАМОК = ДИНАСТИЯ. Король в короне, его наследник-принц, родовой замок и корона — род, который держится поколениями.',
        context: '«ДИНАСТИЯ» — трек VILLIAN и madk1d из альбома «Красивое Зло» (2026), один из топовых русских хитов декабря 2026 года.',
        hostScript: 'Король, наследник, замок и корона. Как называют род, который держится поколениями?',
        hook: 'Король + наследник + замок = род.',
      },
      {
        id: 'shade',
        title: 'Шадэ',
        artist: 'By Индия, Xcho & МОТ',
        year: '2026',
        tiles: [
          { img: 'stock/shade-dance.jpg', art: 'dancer', label: 'девушка танцует', op: '+', tone: 'amber' },
          { img: 'stock/shade-india.jpg', art: 'nightDancer', label: 'танец во тьме', op: '+', tone: 'violet' },
          { img: 'stock/shade-woman.jpg', art: 'headVoices', label: 'голоса в голове', op: '+', tone: 'coral' },
          { img: 'stock/shade-jewelry.jpg', art: 'padlock', label: 'пароли', tone: 'mint' },
        ],
        derivation: 'Весь припев на четырёх картинках: «Она танцует под «Шадэ», танцы — прямо на мне, танцы прямо во тьме», «о чём эти голоса поют в её голове?», «помнишь ли ты пароли?». Девушка в танце, силуэт во тьме, голоса-ноты в голове и замок с паролем — это «Шадэ».',
        context: '«Шадэ» — совместный трек By Индия, Xcho и МОТ 2026 года: афро-хаус с восточным настроением, который танцуют в каждом втором коротком видео.',
        hostScript: 'Девушка танцует, танцует прямо в темноте, у неё в голове голоса-ноты, а ты не помнишь пароли. Что она танцует?',
        hook: 'Танец + тьма + голоса + пароли.',
      },
      {
        id: 'pchelki',
        title: 'Кто пчелок уважает',
        artist: 'stimulvibe',
        year: '2025',
        tiles: [
          { img: 'stock/pchelki-bee.jpg', art: 'winterIce', label: 'зима и лёд на лужах', op: '+', tone: 'sky' },
          { img: 'stock/pchelki-hive.jpg', art: 'beeValenki', label: 'пчёлы в валенках', op: '+', tone: 'amber' },
          { img: 'stock/pchelki-honey.jpg', art: 'sleepyComb', label: 'пчёлы спят в сотах', op: '+', tone: 'coral' },
          { img: 'stock/pchelki-flower.jpg', art: 'beeHeart', label: 'пчёлка с сердцем', tone: 'rose' },
        ],
        derivation: 'Строчка из песни: «Когда зима завьюжит и льдом покроет лужи, оденут пчёлы валенки и лягут в соты баиньки». Зима с льдом на лужах, пчёлы в валенках, сон в сотах и пчёлка с сердцем — «Кто пчелок уважает».',
        context: '«Кто пчелок уважает» stimulvibe — официальный звук TikTok с ноября 2025 года и главный мем осени 2026-го: простая песенка про пчёлок в валенках стала массовым челленджем.',
        hostScript: 'Лёд на лужах, пчёлы в валенках, сон в сотах и пчёлка с сердцем. Вспомните песенку: кого в ней уважают?',
        hook: 'Зима + пчёлы в валенках + соты = «Кто пчелок уважает».',
      },
      {
        id: 'bank',
        title: 'БАНК',
        artist: 'ICEGERGERT & Zivert',
        year: '2025',
        tiles: [
          { img: 'stock/bank-jar.jpg', art: 'bankHouse', label: 'здание банка', op: '+', tone: 'amber' },
          { img: 'stock/bank-money.jpg', art: 'queenAce', label: 'дама бьёт туз', op: '+', tone: 'coral' },
          { img: 'stock/bank-gold.jpg', art: 'sunriseBridge', label: 'восход над Питером', op: '+', tone: 'sky' },
          { img: 'stock/bank-safe.jpg', art: 'fireworks', label: 'салют над Питером', tone: 'violet' },
        ],
        derivation: 'Припев целиком: «Я как будто бы банк, но я не коплю», «моя дама бьёт туз», «поднимаю sunrise, шлю в Питер салют». Здание банка с рублём, карточная дама бьёт туз, восход над разводным мостом и салют — это «БАНК».',
        context: '«БАНК» — дуэт ICEGERGERT и Zivert (2025), который российские стриминги назвали треком года: в коротких видео его поют и танцуют до сих пор.',
        hostScript: 'Здание банка, карточная дама бьёт туз, восход над Питером и салют. Вспомните припев: «Я как будто бы банк, но я не коплю...». Что это за песня?',
        hook: 'Банк + дама бьёт туз + восход + салют.',
      },
    ],
  },
];

export const TOTAL_SONGS = TOURS.reduce((sum, tour) => sum + tour.songs.length, 0);

export function getSong(tourIndex: number, songIndex: number): Song {
  const tour = TOURS[((tourIndex % TOURS.length) + TOURS.length) % TOURS.length];
  return tour.songs[((songIndex % tour.songs.length) + tour.songs.length) % tour.songs.length];
}

const M4A_SONGS = new Set(['jet', 'dinastiya', 'shade', 'pchelki', 'bank']);

export function audioUrl(songId: string): string {
  return `audio/${songId}.${M4A_SONGS.has(songId) ? 'm4a' : 'mp3'}`;
}
