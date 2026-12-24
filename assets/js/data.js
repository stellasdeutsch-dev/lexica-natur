/* ============================================================
   IN DER NATUR — учебные данные
   Методика: среда обитания → полевой определитель → грамматика
   места и движения → продукция (заметка, диалог) → контроль.
   ============================================================ */

/* ---------- 1. Шесть сред ---------- */
const HABITATS = [
  {
    id:'wald', scene:'wald', art:'der', de:'Wald', ru:'Лес',
    cap:'Треть Германии покрыта лесом. Поэтому Wald — не пейзаж, а место, куда ходят: в выходной, за грибами, просто дышать.',
    wohin:'Wir gehen in den Wald.', wo:'Wir sind im Wald.',
    words:[
      { art:'der', de:'Baum',        ru:'дерево',  ic:'baum' },
      { art:'der', de:'Pilz',        ru:'гриб',    ic:'pilz' },
      { art:'das', de:'Moos',        ru:'мох',     ic:'moos' },
      { art:'der', de:'Ast',         ru:'ветка',   ic:'ast' },
      { art:'der', de:'Weg',         ru:'тропа',   ic:'weg' },
      { art:'das', de:'Eichhörnchen',ru:'белка',   ic:'eichhoernchen' }
    ]
  },
  {
    id:'berge', scene:'berge', art:'die', de:'Berge', ru:'Горы',
    cap:'Альпы занимают меньше процента страны, но задают всю немецкую культуру прогулки: Wandern — это не спорт, это способ провести воскресенье.',
    wohin:'Wir fahren in die Berge.', wo:'Wir sind in den Bergen.',
    words:[
      { art:'der', de:'Gipfel',   ru:'вершина',  ic:'berg' },
      { art:'der', de:'Fels',     ru:'скала',    ic:'fels' },
      { art:'das', de:'Tal',      ru:'долина',   ic:'tal' },
      { art:'die', de:'Höhle',    ru:'пещера',   ic:'hoehle' },
      { art:'der', de:'Stein',    ru:'камень',   ic:'stein' },
      { art:'der', de:'Hirsch',   ru:'олень',    ic:'hirsch' }
    ]
  },
  {
    id:'see', scene:'see', art:'der', de:'See', ru:'Озеро',
    cap:'Der See — озеро, die See — море. Один артикль меняет географию: в немецком род иногда важнее корня.',
    wohin:'Wir fahren an den See.', wo:'Wir sind am See.',
    words:[
      { art:'das', de:'Wasser',  ru:'вода',    ic:'wasser' },
      { art:'der', de:'Fisch',   ru:'рыба',    ic:'fisch' },
      { art:'das', de:'Ufer',    ru:'берег',   ic:'kueste' },
      { art:'die', de:'Welle',   ru:'волна',   ic:'wasser' },
      { art:'der', de:'Vogel',   ru:'птица',   ic:'vogel' },
      { art:'das', de:'Boot',    ru:'лодка',   ic:'angel' }
    ]
  },
  {
    id:'wiese', scene:'wiese', art:'die', de:'Wiese', ru:'Луг',
    cap:'Луг — самая «глагольная» среда: здесь не смотрят, а лежат, собирают, наблюдают. Отсюда идут глаголы, без которых тема не работает.',
    wohin:'Wir laufen auf die Wiese.', wo:'Wir liegen auf der Wiese.',
    words:[
      { art:'das', de:'Gras',          ru:'трава',   ic:'gras' },
      { art:'die', de:'Blume',         ru:'цветок',  ic:'blume' },
      { art:'die', de:'Biene',         ru:'пчела',   ic:'biene' },
      { art:'der', de:'Schmetterling', ru:'бабочка', ic:'schmetterling' },
      { art:'die', de:'Ameise',        ru:'муравей', ic:'ameise' },
      { art:'die', de:'Sonne',         ru:'солнце',  ic:'sonne' }
    ]
  },
  {
    id:'fluss', scene:'fluss', art:'der', de:'Fluss', ru:'Река',
    cap:'Рейн это der Rhein, а Эльба и Дунай это die Elbe и die Donau. Большинство рек в Германии женского рода. Der Rhein, der Main и der Neckar самые известные исключения.',
    wohin:'Wir gehen an den Fluss.', wo:'Wir sitzen am Fluss.',
    words:[
      { art:'die', de:'Brücke',      ru:'мост',      ic:'weg' },
      { art:'das', de:'Ufer',        ru:'берег',     ic:'erde' },
      { art:'der', de:'Wasserfall',  ru:'водопад',   ic:'wasserfall' },
      { art:'der', de:'Stein',       ru:'камень',    ic:'stein' },
      { art:'die', de:'Angel',       ru:'удочка',    ic:'angel' },
      { art:'der', de:'Busch',       ru:'куст',      ic:'busch' }
    ]
  },
  {
    id:'kueste', scene:'kueste', art:'die', de:'Küste', ru:'Побережье',
    cap:'У Германии два моря: Nordsee и Ostsee. Оба — die See. И оба требуют предлога an: an der Nordsee, an die Ostsee.',
    wohin:'Wir fahren an die Küste.', wo:'Wir sind an der Küste.',
    words:[
      { art:'das', de:'Meer',    ru:'море',    ic:'wasser' },
      { art:'der', de:'Sand',    ru:'песок',   ic:'erde' },
      { art:'die', de:'Möwe',    ru:'чайка',   ic:'vogel' },
      { art:'die', de:'Muschel', ru:'ракушка', ic:'zapfen' },
      { art:'der', de:'Wind',    ru:'ветер',   ic:'wind' },
      { art:'die', de:'Welle',   ru:'волна',   ic:'wasser' }
    ]
  }
];

/* ---------- 2. Полевой определитель ---------- */
const GUIDE = [
{
  key:'land', tab:'Landschaft', title:'Ландшафт',
  note:'Опорный слой темы. Каждое из этих слов входит хотя бы в одно составное: der Wald → der Waldweg, der Berg → die Bergspitze.',
  items:[
    { art:'der', de:'Wald',       pl:'die Wälder',      ru:'лес',      ic:'wald',       ex:'Der Wald beginnt hinter dem Dorf.', exru:'Лес начинается за деревней.' },
    { art:'der', de:'Berg',       pl:'die Berge',       ru:'гора',     ic:'berg',       ex:'Wir steigen auf den Berg.',          exru:'Мы поднимаемся на гору.' },
    { art:'das', de:'Tal',        pl:'die Täler',       ru:'долина',   ic:'tal',        ex:'Im Tal liegt noch Nebel.',           exru:'В долине ещё лежит туман.' },
    { art:'der', de:'Hügel',      pl:'die Hügel',       ru:'холм',     ic:'huegel',     ex:'Auf dem Hügel steht ein Baum.',      exru:'На холме стоит дерево.' },
    { art:'die', de:'Höhle',      pl:'die Höhlen',      ru:'пещера',   ic:'hoehle',     ex:'Die Höhle ist dunkel und kalt.',     exru:'Пещера тёмная и холодная.' },
    { art:'der', de:'See',        pl:'die Seen',        ru:'озеро',    ic:'see',        ex:'Der See ist heute ganz ruhig.',      exru:'Озеро сегодня совсем спокойное.' },
    { art:'der', de:'Fluss',      pl:'die Flüsse',      ru:'река',     ic:'fluss',      ex:'Der Fluss fließt nach Norden.',      exru:'Река течёт на север.' },
    { art:'der', de:'Wasserfall', pl:'die Wasserfälle', ru:'водопад',  ic:'wasserfall', ex:'Man hört den Wasserfall von weitem.', exru:'Водопад слышно издалека.' },
    { art:'die', de:'Wiese',      pl:'die Wiesen',      ru:'луг',      ic:'wiese',      ex:'Auf der Wiese blühen Blumen.',       exru:'На лугу цветут цветы.' },
    { art:'das', de:'Feld',       pl:'die Felder',      ru:'поле',     ic:'feld',       ex:'Hinter dem Feld liegt ein Dorf.',    exru:'За полем лежит деревня.' },
    { art:'der', de:'Weg',        pl:'die Wege',        ru:'тропа, путь', ic:'weg',     ex:'Der Weg führt zum See.',             exru:'Тропа ведёт к озеру.' },
    { art:'die', de:'Küste',      pl:'die Küsten',      ru:'побережье', ic:'kueste',    ex:'An der Küste weht immer Wind.',      exru:'На побережье всегда дует ветер.' }
  ]
},
{
  key:'pflanz', tab:'Pflanzen', title:'Растения',
  note:'Здесь живут самые частотные множественные с умлаутом: der Baum → die Bäume, das Blatt → die Blätter.',
  items:[
    { art:'der', de:'Baum',         pl:'die Bäume',        ru:'дерево',  ic:'baum',   ex:'Der Baum ist über hundert Jahre alt.', exru:'Дереву больше ста лет.' },
    { art:'das', de:'Blatt',        pl:'die Blätter',      ru:'лист',    ic:'blatt',  ex:'Ein Blatt fällt auf den Weg.',         exru:'Лист падает на тропу.' },
    { art:'die', de:'Blume',        pl:'die Blumen',       ru:'цветок',  ic:'blume',  ex:'Pflück die Blume nicht!',              exru:'Не рви цветок!' },
    { art:'das', de:'Gras',         pl:'die Gräser',       ru:'трава',   ic:'gras',   ex:'Das Gras ist noch nass.',              exru:'Трава ещё мокрая.' },
    { art:'der', de:'Busch',        pl:'die Büsche',       ru:'куст',    ic:'busch',  ex:'Hinter dem Busch sitzt ein Hase.',     exru:'За кустом сидит заяц.' },
    { art:'der', de:'Pilz',         pl:'die Pilze',        ru:'гриб',    ic:'pilz',   ex:'Wir sammeln Pilze im Herbst.',         exru:'Осенью мы собираем грибы.' },
    { art:'die', de:'Wurzel',       pl:'die Wurzeln',      ru:'корень',  ic:'wurzel', ex:'Pass auf die Wurzeln auf!',            exru:'Осторожно, корни!' },
    { art:'der', de:'Ast',          pl:'die Äste',         ru:'ветка',   ic:'ast',    ex:'Der Ast ist trocken.',                 exru:'Ветка сухая.' },
    { art:'der', de:'Tannenzapfen', pl:'die Tannenzapfen', ru:'шишка',   ic:'zapfen', ex:'Das Kind sammelt Tannenzapfen.',       exru:'Ребёнок собирает шишки.' },
    { art:'das', de:'Moos',         pl:'die Moose',        ru:'мох',     ic:'moos',   ex:'Moos wächst auf der Nordseite.',       exru:'Мох растёт с северной стороны.' },
    { art:'die', de:'Beere',        pl:'die Beeren',       ru:'ягода',   ic:'beere',  ex:'Diese Beeren sind essbar.',            exru:'Эти ягоды съедобные.' },
    { art:'die', de:'Rinde',        pl:'die Rinden',       ru:'кора',    ic:'baum',   ex:'Die Rinde fühlt sich rau an.',         exru:'Кора на ощупь шершавая.' }
  ]
},
{
  key:'tiere', tab:'Tiere', title:'Животные',
  note:'Внимание на род: das Eichhörnchen среднего рода, потому что слова на -chen всегда das. Das Reh тоже среднего, но это надо просто запомнить.',
  items:[
    { art:'der', de:'Vogel',         pl:'die Vögel',           ru:'птица',   ic:'vogel',         ex:'Ein Vogel singt im Baum.',        exru:'Птица поёт на дереве.' },
    { art:'der', de:'Fisch',         pl:'die Fische',          ru:'рыба',    ic:'fisch',         ex:'Im See gibt es viele Fische.',    exru:'В озере много рыбы.' },
    { art:'der', de:'Hirsch',        pl:'die Hirsche',         ru:'олень',   ic:'hirsch',        ex:'Der Hirsch steht ganz still.',    exru:'Олень стоит совсем неподвижно.' },
    { art:'der', de:'Fuchs',         pl:'die Füchse',          ru:'лиса',    ic:'fuchs',         ex:'Ein Fuchs läuft über den Weg.',   exru:'Лиса перебегает тропу.' },
    { art:'der', de:'Wolf',          pl:'die Wölfe',           ru:'волк',    ic:'wolf',          ex:'Wölfe leben wieder in Deutschland.', exru:'Волки снова живут в Германии.' },
    { art:'der', de:'Bär',           pl:'die Bären',           ru:'медведь', ic:'baer',          ex:'Bären gibt es hier nicht mehr.',  exru:'Медведей здесь больше нет.' },
    { art:'das', de:'Eichhörnchen',  pl:'die Eichhörnchen',    ru:'белка',   ic:'eichhoernchen', ex:'Das Eichhörnchen versteckt Nüsse.', exru:'Белка прячет орехи.' },
    { art:'die', de:'Biene',         pl:'die Bienen',          ru:'пчела',   ic:'biene',         ex:'Die Biene fliegt zur Blume.',     exru:'Пчела летит к цветку.' },
    { art:'der', de:'Schmetterling', pl:'die Schmetterlinge',  ru:'бабочка', ic:'schmetterling', ex:'Ein Schmetterling sitzt auf dem Gras.', exru:'Бабочка сидит на траве.' },
    { art:'die', de:'Ameise',        pl:'die Ameisen',         ru:'муравей', ic:'ameise',        ex:'Ameisen bauen einen Hügel.',      exru:'Муравьи строят муравейник.' },
    { art:'die', de:'Eule',          pl:'die Eulen',           ru:'сова',    ic:'eule',          ex:'Nachts hört man die Eule.',       exru:'Ночью слышно сову.' }
  ]
},
{
  key:'elem', tab:'Elemente', title:'Стихии',
  note:'Эти слова связывают тему с погодой и дают материал для описания: das Wasser ist kalt, der Stein ist glatt.',
  items:[
    { art:'die', de:'Sonne',  pl:'die Sonnen',  ru:'солнце', ic:'sonne',  ex:'Die Sonne geht hinter dem Berg unter.', exru:'Солнце садится за гору.' },
    { art:'der', de:'Wind',   pl:'die Winde',   ru:'ветер',  ic:'wind',   ex:'Der Wind kommt vom Meer.',              exru:'Ветер идёт с моря.' },
    { art:'die', de:'Wolke',  pl:'die Wolken',  ru:'облако', ic:'wolke',  ex:'Die Wolken ziehen schnell.',            exru:'Облака быстро плывут.' },
    { art:'das', de:'Feuer',  pl:'die Feuer',   ru:'огонь',  ic:'feuer',  ex:'Macht das Feuer wieder aus!',           exru:'Погасите огонь!' },
    { art:'der', de:'Stein',  pl:'die Steine',  ru:'камень', ic:'stein',  ex:'Der Stein ist glatt vom Wasser.',       exru:'Камень гладкий от воды.' },
    { art:'der', de:'Fels',   pl:'die Felsen',  ru:'скала',  ic:'fels',   ex:'Der Fels fällt steil ab.',              exru:'Скала обрывается отвесно.' },
    { art:'die', de:'Erde',   pl:'—',           ru:'земля',  ic:'erde',   ex:'Die Erde ist feucht.',                  exru:'Земля влажная.' },
    { art:'das', de:'Wasser', pl:'—',           ru:'вода',   ic:'wasser', ex:'Trink kein Wasser aus dem Fluss.',      exru:'Не пей воду из реки.' }
  ]
},
{
  key:'aus', tab:'Ausrüstung', title:'Снаряжение',
  note:'Почти всё здесь — сложные слова. Разберите их на части, и запоминать не придётся.',
  items:[
    { art:'der', de:'Rucksack',      pl:'die Rucksäcke',     ru:'рюкзак',        ic:'rucksack',   ex:'Mein Rucksack ist zu schwer.',      exru:'Мой рюкзак слишком тяжёлый.' },
    { art:'das', de:'Zelt',          pl:'die Zelte',         ru:'палатка',       ic:'zelt',       ex:'Wir bauen das Zelt am Ufer auf.',   exru:'Мы ставим палатку у берега.' },
    { art:'die', de:'Karte',         pl:'die Karten',        ru:'карта',         ic:'karte',      ex:'Hast du die Karte dabei?',          exru:'Карта у тебя с собой?' },
    { art:'der', de:'Kompass',       pl:'die Kompasse',      ru:'компас',        ic:'kompass',    ex:'Der Kompass zeigt nach Norden.',    exru:'Компас показывает на север.' },
    { art:'das', de:'Fernglas',      pl:'die Ferngläser',    ru:'бинокль',       ic:'fernglas',   ex:'Nimm das Fernglas mit.',            exru:'Возьми бинокль.' },
    { art:'das', de:'Lagerfeuer',    pl:'die Lagerfeuer',    ru:'костёр',        ic:'lagerfeuer', ex:'Am Lagerfeuer wird es gemütlich.',  exru:'У костра становится уютно.' },
    { art:'die', de:'Wanderschuhe',  pl:'—',                 ru:'треккинговые ботинки', ic:'stiefel', ex:'Ohne Wanderschuhe geht es nicht.', exru:'Без ботинок никак.' },
    { art:'die', de:'Wasserflasche', pl:'die Wasserflaschen',ru:'фляга',         ic:'flasche',    ex:'Die Wasserflasche ist leer.',       exru:'Фляга пустая.' },
    { art:'die', de:'Lupe',          pl:'die Lupen',         ru:'лупа',          ic:'lupe',       ex:'Mit der Lupe sieht man das Moos.',  exru:'Через лупу виден мох.' }
  ]
},
{
  key:'verb', tab:'Verben', title:'Глаголы',
  note:'Глаголы движения в Perfekt берут sein: Wir sind gewandert. Остальные — haben.',
  items:[
    { art:'', de:'wandern',        pl:'ist gewandert',       ru:'ходить в поход', ic:'spur',      ex:'Wir wandern drei Stunden.',        exru:'Мы идём три часа.' },
    { art:'', de:'klettern',       pl:'ist geklettert',      ru:'лазать, карабкаться', ic:'berg', ex:'Er klettert auf den Felsen.',      exru:'Он лезет на скалу.' },
    { art:'', de:'zelten',         pl:'hat gezeltet',        ru:'жить в палатке', ic:'zelt',      ex:'Wir zelten am See.',               exru:'Мы стоим с палаткой у озера.' },
    { art:'', de:'spazieren gehen',pl:'ist spazieren gegangen', ru:'гулять',    ic:'weg',        ex:'Gehen wir spazieren?',             exru:'Пойдём погуляем?' },
    { art:'', de:'beobachten',     pl:'hat beobachtet',      ru:'наблюдать',     ic:'fernglas',   ex:'Wir beobachten die Vögel.',        exru:'Мы наблюдаем за птицами.' },
    { art:'', de:'sammeln',        pl:'hat gesammelt',       ru:'собирать',      ic:'korb',       ex:'Sie sammelt Pilze und Beeren.',    exru:'Она собирает грибы и ягоды.' },
    { art:'', de:'angeln',         pl:'hat geangelt',        ru:'ловить рыбу',   ic:'angel',      ex:'Mein Vater angelt am Fluss.',      exru:'Мой отец ловит рыбу на реке.' },
    { art:'', de:'schwimmen',      pl:'ist geschwommen',     ru:'плавать',       ic:'wasser',     ex:'Im Sommer schwimmen wir im See.',  exru:'Летом мы плаваем в озере.' },
    { art:'', de:'pflücken',       pl:'hat gepflückt',       ru:'рвать, срывать',ic:'blume',      ex:'Pflück bitte keine Blumen.',       exru:'Пожалуйста, не рви цветы.' },
    { art:'', de:'sich verlaufen', pl:'hat sich verlaufen',  ru:'заблудиться',   ic:'karte',      ex:'Wir haben uns im Wald verlaufen.', exru:'Мы заблудились в лесу.' }
  ]
}
];

/* ---------- 3. Грамматика ---------- */
const GRAMMATIK = [
{
  id:'wechsel',
  no:'01',
  title:'Wohin? и Wo? — главный механизм темы',
  lead:'Девять предлогов (<b>in, an, auf, über, unter, vor, hinter, neben, zwischen</b>) управляют двумя падежами сразу. Вопрос <b>wohin?</b> — движение, Akkusativ. Вопрос <b>wo?</b> — положение, Dativ. Один и тот же предлог, разный смысл.',
  table:{
    head:['Wohin? — Akkusativ', 'Wo? — Dativ'],
    rows:[
      ['Wir gehen <b>in den</b> Wald.',  'Wir sind <b>im</b> Wald.',        'lit', 'в лес / в лесу'],
      ['Wir fahren <b>an den</b> See.',  'Wir sind <b>am</b> See.',         'lit', 'на озеро / на озере'],
      ['Wir laufen <b>auf die</b> Wiese.','Wir liegen <b>auf der</b> Wiese.','lit', 'на луг / на лугу'],
      ['Wir klettern <b>auf den</b> Berg.','Wir stehen <b>auf dem</b> Berg.','lit', 'на гору / на горе'],
      ['Der Vogel fliegt <b>über den</b> Fluss.','Der Vogel ist <b>über dem</b> Fluss.','lit','через реку / над рекой']
    ]
  },
  warn:'Проверка на автомате: если в предложении есть движение <b>из точки А в точку Б</b> — Akkusativ. Если действие происходит <b>внутри одного места</b> — Dativ. «Мы гуляем в лесу» — это Dativ, хотя вы двигаетесь: вы двигаетесь внутри леса, а не в лес.'
},
{
  id:'komposita',
  no:'02',
  title:'Составные слова: конструктор природы',
  lead:'Немецкий любит склеивать. Род и множественное берутся от <b>последнего</b> слова, ударение падает на <b>первое</b>.',
  chain:[
    { a:'der Wald', b:'der Weg',    r:'der Waldweg',      ru:'лесная тропа' },
    { a:'das Wasser', b:'der Fall', r:'der Wasserfall',   ru:'водопад' },
    { a:'der Berg', b:'die Spitze', r:'die Bergspitze',   ru:'вершина горы' },
    { a:'der Baum', b:'der Stamm',  r:'der Baumstamm',    ru:'ствол дерева' },
    { a:'das Lager', b:'das Feuer', r:'das Lagerfeuer',   ru:'костёр' },
    { a:'die Sonne', b:'der Aufgang', r:'der Sonnenaufgang', ru:'восход' }
  ],
  warn:'В <b>Sonne<u>n</u>aufgang</b> появилась соединительная <b>-n-</b>. Такие вставки (-s-, -n-, -en-) не случайны, но правил слишком много — их запоминают вместе со словом.'
},
{
  id:'plural',
  no:'03',
  title:'Множественное число: пять типов',
  lead:'Природная лексика — идеальный полигон: здесь встречаются пять моделей множественного, включая умлаут без окончания.',
  table:{
    head:['Единственное', 'Множественное'],
    rows:[
      ['der Stein',  'die Stein<b>e</b>',   'e',      'просто -e'],
      ['der Baum',   'die B<b>äu</b>m<b>e</b>', 'umlaut+e', 'умлаут + -e'],
      ['das Blatt',  'die Bl<b>ä</b>tt<b>er</b>', 'umlaut+er', 'умлаут + -er'],
      ['der Vogel',  'die V<b>ö</b>gel',    'umlaut',  'только умлаут'],
      ['die Blume',  'die Blume<b>n</b>',   'n',       'женский род почти всегда -(e)n']
    ]
  },
  warn:'Практическое правило: существительные женского рода образуют множественное на <b>-(e)n</b> примерно в 90 % случаев. Для них можно не заучивать форму отдельно.'
},
{
  id:'perfekt',
  no:'04',
  title:'Рассказ о походе: sein или haben',
  lead:'Чтобы рассказать, как сходили, нужен Perfekt. Глаголы движения и перемены состояния берут <b>sein</b>, остальные — <b>haben</b>.',
  table:{
    head:['sein', 'haben'],
    rows:[
      ['Wir <b>sind</b> gewandert.',   'Wir <b>haben</b> gezeltet.',     'lit', 'ходили / стояли с палаткой'],
      ['Er <b>ist</b> geklettert.',    'Er <b>hat</b> geangelt.',        'lit', 'лазал / ловил рыбу'],
      ['Sie <b>ist</b> geschwommen.',  'Sie <b>hat</b> Pilze gesammelt.','lit', 'плавала / собирала грибы'],
      ['Wir <b>sind</b> spazieren gegangen.', 'Wir <b>haben</b> die Vögel beobachtet.', 'lit', 'гуляли / наблюдали за птицами']
    ]
  },
  warn:'<b>schwimmen</b> — исключение с двойным поведением: <i>Ich bin über den See geschwommen</i> (маршрут, движение) — но <i>Ich habe eine Stunde geschwommen</i> (занятие без маршрута).'
}
];

/* ---------- 4. Ловушки ---------- */
const FALLEN = [
  { w:'das Natur',        r:'die Natur',            y:'Natur — женского рода. И почти всегда с артиклем: <b>in der Natur</b>.' },
  { w:'Ich gehe spazieren im Park.', r:'Ich gehe im Park spazieren.', y:'Отделяемая часть <b>spazieren</b> уходит в самый конец предложения.' },
  { w:'in dem Wald',      r:'im Wald',              y:'in + dem = <b>im</b>, an + dem = <b>am</b>. Полная форма звучит книжно.' },
  { w:'die See ist tief', r:'der See ist tief',     y:'<b>der</b> See — озеро, <b>die</b> See — море. Различает только артикль.' },
  { w:'Wir sind in den Wald.', r:'Wir sind im Wald.', y:'После <b>sein</b> нет движения — значит Dativ.' },
  { w:'viele Baume',      r:'viele B<b>äu</b>me',   y:'Умлаут во множественном — не украшение, а часть формы. Без него слово не опознаётся.' }
];

/* ---------- 5. Инфографика ---------- */
const ZAHLEN = {
  lead:'Германия — страна леса больше, чем принято думать. Эти числа полезно уметь произносить: они собирают тему и проценты в одну фразу.',
  items:[
    { v:32,   unit:'%',   de:'zweiunddreißig Prozent',  t:'Anteil des Waldes', ru:'территории страны занимает лес', bar:32 },
    { v:90,   unit:'Mrd', de:'neunzig Milliarden',      t:'Bäume',             ru:'деревьев растёт в немецких лесах', bar:74 },
    { v:16,   unit:'',    de:'sechzehn',                t:'Nationalparks',     ru:'национальных парков', bar:16 },
    { v:2962, unit:'m',   de:'zweitausendneunhundert&shy;zweiundsechzig Meter', t:'Zugspitze', ru:'высота самой высокой горы', bar:88 }
  ],
  say:'Zweiunddreißig Prozent von Deutschland sind Wald. Dort wachsen etwa neunzig Milliarden Bäume.'
};

/* ---------- 6. Полевая заметка ---------- */
const NOTIZ = {
  title:'Feldnotiz',
  sub:'Модельный текст: так выглядит устный рассказ о походе. Обратите внимание на Perfekt и на предлоги места.',
  lines:[
    { de:'Am Samstag sind wir früh aufgestanden und in den Wald gegangen.', ru:'В субботу мы рано встали и пошли в лес.' },
    { de:'Der Weg war nass, überall lag Moos auf den Steinen.',             ru:'Тропа была мокрой, повсюду на камнях лежал мох.' },
    { de:'Nach zwei Stunden haben wir auf einem Hügel Pause gemacht.',      ru:'Через два часа мы сделали привал на холме.' },
    { de:'Von dort sieht man das ganze Tal und den See.',                   ru:'Оттуда видно всю долину и озеро.' },
    { de:'Wir haben Pilze gesammelt und einen Hirsch beobachtet.',          ru:'Мы собирали грибы и наблюдали за оленем.' },
    { de:'Am Abend haben wir am Ufer gezeltet und ein Lagerfeuer gemacht.', ru:'Вечером мы поставили палатку у берега и развели костёр.' },
    { de:'Es war still. Nur die Eule hat gerufen.',                         ru:'Было тихо. Только сова кричала.' }
  ]
};

/* ---------- 7. Диалог ---------- */
const DIALOG = [
  { who:'A', de:'Wohin gehen wir am Wochenende?',                    ru:'Куда пойдём в выходные?' },
  { who:'B', de:'Ich möchte in die Berge. Oder an den See.',         ru:'Я хочу в горы. Или на озеро.' },
  { who:'A', de:'In den Bergen war ich letztes Jahr. Fahren wir an den See!', ru:'В горах я был в прошлом году. Поедем на озеро!' },
  { who:'B', de:'Gut. Nimmst du das Zelt mit?',                      ru:'Хорошо. Ты возьмёшь палатку?' },
  { who:'A', de:'Ja, und den Rucksack. Hast du eine Karte?',         ru:'Да, и рюкзак. У тебя есть карта?' },
  { who:'B', de:'Ich habe eine App. Aber im Wald gibt es kein Netz.',ru:'У меня есть приложение. Но в лесу нет связи.' },
  { who:'A', de:'Dann nehmen wir doch lieber die Karte mit.',        ru:'Тогда лучше возьмём карту.' },
  { who:'B', de:'Einverstanden. Und bitte pflück keine Blumen — das ist dort verboten.', ru:'Договорились. И, пожалуйста, не рви цветы — там это запрещено.' }
];

/* ---------- 8. Вердикты теста ---------- */
const VERDICTS = [
  { min:0, t:'Пока это прогулка вокруг дома. Пройдите определитель заново — по одной среде за раз.' },
  { min:5, t:'Половина маршрута пройдена. Слабое место обычно одно и то же: Akkusativ против Dativ.' },
  { min:8, t:'Уверенный уровень. Осталось довести до автоматизма множественное с умлаутом.' },
  { min:10, t:'Полный маршрут без потерь. С таким словарём можно вести полевой дневник по-немецки.' }
];
