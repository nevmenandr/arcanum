// ============================================================
// ДАННЫЕ БИБЛИОТЕКИ ЗАПРЕТНЫХ ЗНАНИЙ
// ============================================================
//
// Структура:
//   libraryData.sections[] — массив разделов
//     .id                 — уникальный идентификатор раздела
//     .title              — название раздела
//     .books[]            — массив книг в разделе
//
// Поля книги (все, кроме id/title, опциональны):
//   id, title, description, cover, coverImage,
//   languages, condition, hasSeparatePage, pageUrl
//
// Общее правило выдачи для всех книг:
//   «Выдаётся только после полуночи и только левой рукой»
// ============================================================

const libraryData = {
    sections: [

        // ============================================================
        // РАЗДЕЛ I: Гримуары и Ритуалы (Практическая магия)
        // ============================================================
        {
            id: "section-1",
            title: "Раздел I: Гримуары и Ритуалы (Практическая магия)",
            books: [
                {
                    id: 1,
                    title: "Кодекс Теней: Искусство Призыва из Ниоткуда",
                    cover: "📕",
                    coverImage: "images/codex-umbrarum.png",
                    languages: {
                        "Латынь": "Codex Umbrarum: Ars Evocandi ex Nihilo",
                        "Энохианский": "NABALZOD, LILKIS, ZIRACAH",
                        "Древнегреческий": "Κῶδιξ Σκιῶν"
                    },
                    condition: "Хранится в абсолютной темноте. Читается только при свете чёрной свечи. Призывы из книги необратимы.",
                    hasSeparatePage: true,
                    pageUrl: "books/codex-umbrarum.html"
                },
                {
                    id: 2,
                    title: "Шёпот Соли: Ритуалы Морской Ведьмы",
                    cover: "📘",
                    coverImage: "images/susurrus-salis.png",
                    languages: {
                        "Латынь": "Susurrus Salis: Ritūs Sagae Maris",
                        "Древнескандинавский": "Salt hvísla: Sjókonur rítar",
                        "Язык Русалок": "∿≈≋≈∿ ⌇⎮⌇⎮⌇"
                    },
                    condition: "Выдаётся только в полнолуние. Должна касаться воды во время чтения. Страницы нельзя переворачивать правой рукой.",
                    hasSeparatePage: true,
                    pageUrl: "books/susurrus-salis.html"
                },
                {
                    id: 3,
                    title: "Кровавая Арифметика: Жертва как Валюта",
                    cover: "📙",
                    coverImage: "images/arithmetica-sanguinis.png",
                    languages: {
                        "Латынь": "Arithmetica Sanguinis: Sacrificium ut Moneta",
                        "Древнееврейский": "חשבון הדם: קורבן כמטבע",
                        "Язык Демонов": "⸸⸸⸸ ≡ ⸸⸸⸸"
                    },
                    condition: "Чтение требует капли крови читателя на каждой странице. Хранится в серебряном футляре. Не читать в присутствии детей."
                },
                {
                    id: 4,
                    title: "Геометрия Проклятий: Как Сломать Линию Судьбы",
                    cover: "📗",
                    coverImage: "images/geometria-maledictionum.png",
                    languages: {
                        "Латынь": "Geometria Maledictionum: Quomodo Frangere Lineam Fati",
                        "Санскрит": "शाप की ज्यामिति",
                        "Язык Фей": "◇△○ ✕ ◇△○"
                    },
                    condition: "Читается только стоя внутри начерченного круга. После чтения круг должен быть немедленно уничтожен. Хранится перевёрнутой."
                },
                {
                    id: 5,
                    title: "Пепел и Воск: Создание Големов",
                    cover: "📕",
                    coverImage: "images/cinis-et-cera.png",
                    languages: {
                        "Латынь": "Cinis et Cera: Creatio Golemorum",
                        "Иврит": "אפר ושעווה: יצירת גולמים",
                        "Древнеегипетский": "𓂀𓏏𓈖 𓃀𓏏𓈖"
                    },
                    condition: "Хранится в глиняном сосуде. Читается только в мастерской. Голем, созданный по этой книге, не может быть уничтожен обычными средствами."
                },
                {
                    id: 6,
                    title: "Настой из Лунного Света: Алхимия Сновидений",
                    cover: "📘",
                    coverImage: "images/infusum-lunae.png",
                    languages: {
                        "Латынь": "Infusum Lunae: Alchemia Somniorum",
                        "Древнекитайский": "月光酊剂：梦的炼金术",
                        "Язык Эльфов": "✧∘○∘✧ ∘○∘ ✧∘○∘✧"
                    },
                    condition: "Читается только во сне. Пробуждение до окончания чтения приводит к потере фрагментов памяти. Хранится в стеклянной колбе с лунным светом.",
                    hasSeparatePage: true,
                    pageUrl: "books/infusum-lunae.html"
                },
                {
                    id: 7,
                    title: "Книга Пустых Страниц: Магия Забвения",
                    cover: "📗",
                    coverImage: "images/liber-vacuarum.png",
                    languages: {
                        "Латынь": "Liber Paginarum Vacuarum: Magia Oblivionis",
                        "Язык Забвения": "           ",
                        "Древнегреческий": "Βιβλίον Κενῶν Σελίδων"
                    },
                    condition: "ВНИМАНИЕ: После чтения этой книги вы забудете, что читали её. Хранится в запертом ящике. Ключ теряется после каждого использования."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ II: Демонология и Сделки (Высшая магия)
        // ============================================================
        {
            id: "section-2",
            title: "Раздел II: Демонология и Сделки (Высшая магия)",
            books: [
                {
                    id: 8,
                    title: "Инкунабула Ада: Иерархия Падших",
                    cover: "📙",
                    coverImage: "images/incunabula-inferni.png",
                    languages: {
                        "Латынь": "Incunabula Inferni: Hierarchia Lapsorum",
                        "Энохианский": "BAOZPI, DRIPI, TAHOO",
                        "Язык Демонов": "⸸⸸⸸⸸⸸ ≫ ⸸⸸⸸ ≫ ⸸⸸"
                    },
                    condition: "Читается только в присутствии священника или мага высшего ранга. Каждая страница должна быть прочитана вслух. Хранится в освящённом контейнере."
                },
                {
                    id: 9,
                    title: "Контракты с Бездной: Юридический Справочник",
                    cover: "📗",
                    coverImage: "images/contractus-abysso.png",
                    languages: {
                        "Латынь": "Contractus cum Abysso: Manuale Iuridicum",
                        "Древнеарамейский": "חוזה עם התהום",
                        "Язык Демонов-Юристов": "⸸≡⸸ ≡ ⸸≡⸸"
                    },
                    condition: "Читается с пером в руке. Любая подпись в книге считается действительной. Хранится в сейфе с семью замками.",
                    hasSeparatePage: true,
                    pageUrl: "books/contractus-abysso.html"
                },
                {
                    id: 10,
                    title: "Имена, Которые Нельзя Произносить",
                    cover: "📕",
                    coverImage: "images/nomina-prohibita.png",
                    languages: {
                        "Латынь": "Nomina Quae Non Pronuntianda Sunt",
                        "Язык Безмолвия": "∅∅∅∅∅∅∅",
                        "Древнеегипетский": "𓇳𓏭𓀀 𓇳𓏭𓀀"
                    },
                    condition: "Имена в книге зашифрованы. Произнесение любого имени вслух приводит к немедленным последствиям. Читается только мысленно.",
                    hasSeparatePage: true,
                    pageUrl: "books/nomina-prohibita.html"
                },
                {
                id: 11,
                title: "Тень Договора: Как Обмануть Дьявола",
                cover: "📘",
                coverImage: "images/umbra-pacti.png",
                languages: {
                    "Латынь": "Umbra Pacti: Quomodo Fallere Diabolum",
                    "Древнегреческий": "Σκιὰ Συνθήκης",
                    "Язык Трикстеров": "◇≠◇ ≡ ◇≠◇"
                },
                condition: "Читается в зеркальном отражении. После прочтения необходимо сжечь страницу, на которой остановился. Хранится в серебряной оправе."
            },
            {
                id: 12,
                title: "Хроники Люцифера: Взгляд изнутри",
                cover: "📙",
                coverImage: "images/chronica-luciferi.png",
                languages: {
                    "Латынь": "Chronica Luciferi: Visus ab Intus",
                    "Энохианский": "LUCIVMP, SAXORS, MICALZ",
                    "Древнееврейский": "דברי הימים של לוציפר"
                },
                condition: "Читается только после заката. Автор книги может читать твои мысли во время чтения. Хранится в чёрном бархатном мешке."
            }
        ]
    },

    // ============================================================
    // РАЗДЕЛ III: Травы, Кости и Кровь (Народная магия)
    // ============================================================
    {
        id: "section-3",
        title: "Раздел III: Травы, Кости и Кровь (Народная магия)",
        books: [
            {
                id: 13,
                title: "Гнилая Ботаника: Растения, Пьющие Кровь",
                cover: "📗",
                coverImage: "images/botanica-putrida.png",
                languages: {
                    "Латынь": "Botanica Putrida: Plantae Sanguinem Bibentes",
                    "Друидический": "⌘⌘⌘ ≋ ⌘⌘⌘",
                    "Язык Леса": "🌿≡🩸 ≡ 🌿≡🩸"
                },
                condition: "Хранится в гербарии с засушенными образцами. Читается в перчатках. Некоторые страницы покрыты ядовитой пыльцой.",
                    hasSeparatePage: true,
                    pageUrl: "books/botanica-putrida.html"
            },
            {
                id: 14,
                title: "Остеомантия: Гадание на Птичьих Костях",
                cover: "📕",
                coverImage: "images/osteomantia.png",
                languages: {
                    "Латынь": "Osteomantia: Divinatio per Ossibus Avium",
                    "Древнекитайский": "骨占卜：鸟骨占卜",
                    "Язык Шаманов": "☰☱☲ ≡ ☵☶☷"
                },
                condition: "Читается с костью в руке. Кости должны быть собраны лично читателем. Хранится в мешочке из птичьей кожи.",
                    hasSeparatePage: true,
                    pageUrl: "books/osteomantia.html"
            },
            {
                id: 15,
                title: "Поваренная Книга Ведьмы: 100 Рецептов из Мандрагоры",
                cover: "📘",
                coverImage: "images/liber-coquinarius.png",
                languages: {
                    "Латынь": "Liber Coquinarius Sagae: C Recipe ex Mandragora",
                    "Древненемецкий": "Hexen Kochbuch: 100 Rezepte mit Alraune",
                    "Язык Кухонной Магии": "⚗≡⚗ ≡ ⚗≡⚗"
                },
                condition: "Читается на кухне. Все рецепты должны быть приготовлены в течение одного лунного цикла. Мандрагора должна крикнуть трижды перед использованием."
            },
            {
                id: 16,
                title: "Соль, Железо и Круг: Защита Дома",
                cover: "📙",
                coverImage: "images/sal-ferrum-circulus.png",
                languages: {
                    "Латынь": "Sal, Ferrum et Circulus: Protectio Domus",
                    "Древнеславянский": "Соль, Желѣзо и Кръгъ",
                    "Язык Домовых": "⌂≡⌂ ≡ ⌂≡⌂"
                },
                condition: "Читается при строительстве нового дома или обновлении защиты старого. Соль и железо должны быть под рукой во время чтения.",
                    hasSeparatePage: true,
                    pageUrl: "books/sal-ferrum-circulus.html"
            }
        ]
    },

    // ============================================================
    // РАЗДЕЛ IV: Запретные Знания (Теория и История)
    // ============================================================
    {
        id: "section-4",
        title: "Раздел IV: Запретные Знания (Теория и История)",
        books: [
            {
                id: 17,
                title: "Апокрифы Мёртвых Богов",
                cover: "📕",
                coverImage: "images/apocrypha-deorum.png",
                languages: {
                    "Латынь": "Apocrypha Deorum Mortuorum",
                    "Шумерский": "𒀭𒊩𒌆 𒀭𒂗𒆤",
                    "Язык Забытых": "∅≡∅ ≡ ∅≡∅"
                },
                condition: "Чтение может привести к пробуждению спящих сущностей. Читается только в присутствии трёх свидетелей. Хранится в свинцовом контейнере."
            },
            {
                id: 18,
                title: "Атлас Забытых Мест: Карта Выходов",
                cover: "📘",
                coverImage: "images/atlas-oblitorum.png",
                languages: {
                    "Латынь": "Atlas Locorum Oblitorum: Carta Exituum",
                    "Древнекитайский": "遗忘之地地图：出口地图",
                    "Язык Странников": "⊕→⊗ ≡ ⊗→⊕"
                },
                condition: "Карты меняются при каждом чтении. Никогда не следуй карте в одиночку. Хранится в водонепроницаемом футляре."
            },
            {
                id: 19,
                title: "Язык Древа: Как Слушать Деревья",
                cover: "📗",
                coverImage: "images/lingua-arboris.png",
                languages: {
                    "Латынь": "Lingua Arboris: Quomodo Audire Arbores",
                    "Друидический": "⌘⌘⌘ ≋ ⌘⌘⌘ ≋ ⌘⌘⌘",
                    "Язык Леса": "🌳≡🌳 ≡ 🌳≡🌳"
                },
                condition: "Читается в лесу, в одиночестве. После чтения необходимо посадить дерево. Хранится в дупле старого дуба."
            },
            {
                id: 20,
                title: "Хроника Конца: Пророчества, Которые Сбылись",
                cover: "📙",
                coverImage: "images/chronica-finis.png",
                languages: {
                    "Латынь": "Chronica Finis: Prophetiae quae Factae Sunt",
                    "Древнееврейский": "דברי הימים של הסוף",
                    "Язык Оракулов": "⌛≡⌛ ≡ ⌛≡⌛"
                },
                condition: "Читается только в високосный год. После прочтения необходимо сжечь одну страницу наугад. Хранится в песочных часах."
            },
            {
                    id: 21,
                    title: "Трактат о Невидимом: Почему Нас Не Видят",
                    cover: "📕",
                    coverImage: "images/de-invisibili.png",
                    languages: {
                        "Латынь": "Tractatus de Invisibili: Cur Non Videamur",
                        "Древнегреческий": "Πραγματεία περὶ τοῦ Ἀοράτου",
                        "Язык Невидимок": "∅∅∅ ≡ ∅∅∅"
                    },
                    condition: "Читается в тёмной комнате. Читатель постепенно становится невидимым для других. Эффект проходит через 7 дней. Хранится в невидимом футляре."
                },
                {
                    id: 78,
                    title: "Вздох Агатота: Наука Тёмной Поэзии",
                    description: "трактат чернокнижника Дарквира, написанный при содействии артефакта Уста Агатота",
                    cover: "👁",
                    languages: {
                        "Латынь": "Suspirium Agatothi: Scientia Poesis Tenebrarum",
                        "Энохианский": "AGATOTH, DARQVIRUM, AGAMOTTO",
                        "Тёмное наречие": "⸸⟊⸸ ⟊ ⸸⟊⟊⸸"
                    },
                    condition: "⛔ НЕ ВЫДАЁТСЯ. Хранится в клетке, читать запрещено. 🌊 Нельзя переносить через водоёмы. 🐕 Нельзя читать в присутствии охотничьих собак. Вслух не произносится никогда. С 1913 года Верховный Синклит магов рассматривает вопрос об изъятии тома.",
                    hasSeparatePage: true,
                    pageUrl: "books/agatoth.html"
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ V: Личные записи и Дневники
        // ============================================================
        {
            id: "section-5",
            title: "Раздел V: Личные записи и Дневники",
            books: [
                {
                    id: 22,
                    title: "Дневник Ученика: 10 Лет в Подвале",
                    cover: "📓",
                    coverImage: "images/diarius-discipuli.png",
                    languages: {
                        "Латынь": "Diarius Discipuli: Decem Annorum in Subterraneo",
                        "Коптский": "ⲡⲓⲇⲓⲁⲣⲓⲟⲛ ⲛⲁⲡⲉ", 
                        "Наречие Подвалов": "◢◣◢ ◣ ◢◣◢"
                    },
                    condition: "📚 Выдаётся с полки, которой нет в ярусе. Страницы написаны углём и слезами. Читать с осторожностью — дневник может начать писать сам."
                },
                {
                    id: 23,
                    title: "Письма к Себе из Прошлой Жизни",
                    cover: "📔",
                    coverImage: "images/epistolae-vitae-prioris.png",
                    languages: {
                        "Латынь": "Epistolae ad Me Ipsum ex Vita Priore",
                        "Геэз": "ዘአማርአ ለራስ ዘይትርአ", 
                        "Язык Чужой Памяти": "⧇⧇⧇ ⧇ ⧇⧇⧇"
                    },
                    condition: "Конверты запечатаны воспоминаниями. Открывать только в одиночестве. Автор писем не помнит, что их писал."
                },
                {
                    id: 24,
                    title: "Исповедь Некроманта: Я Не Хотел",
                    cover: "📓",
                    coverImage: "images/confessio-necromantis.png",
                    languages: {
                        "Латынь": "Confessio Necromantis: Nolui",
                        "Аккадский": "tamâtu ša mūti", 
                        "Наречие Мёртвых": "⍂⍂⍂ ⍂ ⍂⍂⍂"
                    },
                    condition: "Читается только в присутствии мёртвых. Мёртвые могут возразить. Возражения записываются на полях."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ VI: Именные Кодексы (Имена Власти)
        // ============================================================
        {
            id: "section-6",
            title: "Раздел VI: Именные Кодексы (Имена Власти)",
            books: [
                {
                    id: 25,
                    title: "Книга Агарты",
                    description: "толкование снов, украденных у спящих богов",
                    cover: "📕",
                    coverImage: "images/liber-agarta.png",
                    languages: {
                        "Латынь": "Liber Agarta",
                        "Санскрит": "अगर्त ग्रन्थ",
                        "Энохианский": "AGARTA, LILKIS, ZIRACAH"
                    },
                    condition: "Читается только во сне. Пробуждение до окончания чтения приводит к потере фрагментов памяти.",
                    hasSeparatePage: true,
                    pageUrl: "books/agarta.html"
                },
                {
                    id: 26,
                    title: "Книга Фуаран",
                    description: "азбука огня, читается только в темноте",
                    cover: "📙",
                    coverImage: "images/liber-fuaran.png",
                    languages: {
                        "Латынь": "Liber Fuaran",
                        "Авестийский": "ātrəm vahištəm", 
                        "Язык Пламени": "⦿⦿⦿ ⦿ ⦿⦿⦿"
                    },
                    condition: "Читается только в абсолютной темноте. При свете свечи страницы становятся нечитаемыми."
                },
                {
                    id: 27,
                    title: "Свиток Кхар-Ульм",
                    description: "печати, запирающие двери между мирами",
                    cover: "📜",
                    coverImage: "images/volumen-khar-ulm.png",
                    languages: {
                        "Латынь": "Volumen Khar-Ulm",
                        "Пра-иллюминатский": "⨀⨀⨀ ⨀ ⨀⨀⨀"
                    },
                    condition: "Хранится в свинцовом футляре. Развертывание без защитного круга запрещено."
                },
                {
                    id: 28,
                    title: "Кодекс Зерафиэль",
                    description: "ангельские имена, вызывающие бурю",
                    cover: "📘",
                    coverImage: "images/codex-zeraphiel.png",
                    languages: {
                        "Латынь": "Codex Zeraphiel",
                        "Древнеисландский": "þula engla", 
                        "Исчисление высказываний": "⊢ p → (q → p)", 
                        "Forth": ": STORM 42 EMIT ;"
                    },
                    condition: "Читается только в грозу. Произнесение имён вне грозы вызывает бурю."
                },
                {
                    id: 29,
                    title: "Гримуар Маль-Тэссар",
                    description: "искусство забывать чужие лица",
                    cover: "📗",
                    coverImage: "images/grimorium-mal-tessar.png",
                    languages: {
                        "Латынь": "Grimorium Mal-Tessar",
                        "Этрусский": "𐌠𐌡𐌢 𐌣 𐌠𐌡𐌢", 
                        "Комбинаторная логика": "S K K x = x", 
                        "Befunge": "1_@#:"
                    },
                    condition: "После чтения читатель забывает лица всех, кого видел за последний год."
                },
                {
                    id: 30,
                    title: "Книга Йор-Ваал",
                    description: "родословная теней, живущих под лестницей",
                    cover: "📕",
                    coverImage: "images/liber-yor-vaal.png",
                    languages: {
                        "Латынь": "Liber Yor-Vaal",
                        "Древнеармянский": "Ծննդաբանութիւն շուքերուն", 
                        "Нотация Дийкстры": "if B1 → S1 □ B2 → S2 fi", 
                        "Mercury": "ancestor(X, Y) :- parent(X, Y)."
                    },
                    condition: "Читается только под лестницей. Тени могут потребовать признания родства."
                },
                {
                    id: 31,
                    title: "Тетрадь Ашшу-Намтар",
                    description: "записи о том, как умирали цари",
                    cover: "📙",
                    coverImage: "images/quadernus-asshu-namtar.png",
                    languages: {
                        "Латынь": "Quadernus Ashshu-Namtar",
                        "Пехлевийский": "nāmag ī šāhān", 
                        "Формальная арифметика": "∀X(X(0) ∧ ∀n(X(n)→X(S n)) → ∀n X(n))", 
                        "PostScript": "/king {0 dict begin} def"
                    },
                    condition: "Чтение в присутствии правителей запрещено. Может вызвать нежелательные ассоциации."
                },
                {
                    id: 32,
                    title: "Книга Ойкумена-Тла",
                    description: "карта мест, которых нет на картах",
                    cover: "📘",
                    coverImage: "images/liber-oikoumena-tla.png",
                    languages: {
                        "Латынь": "Liber Oikoumena-Tla",
                        "Тангутское письмо": "𗁀𗁁𗁂 𗁃 𗁀𗁁𗁂", 
                        "Нотация Бурбаки": "τx(A)", 
                        "SQL": "SELECT p.* FROM places p LEFT JOIN maps m ON m.p = p.id WHERE m.id IS NULL"
                    },
                    condition: "Карты меняются при каждом чтении. Никогда не следуй карте в одиночку."
                },
                {
                    id: 33,
                    title: "Свиток Ин-Кхариб",
                    description: "песни, которыми зовут песчаных духов",
                    cover: "📜",
                    coverImage: "images/volumen-in-kharib.png",
                    languages: {
                        "Латынь": "Volumen In-Kharib",
                        "Сабейский": "𐩠𐩡𐩢 𐩣 𐩠𐩡𐩢", 
                        "μ-исчисление": "νX. μY. R(X, Y)", 
                        "AWK": "/дух/ { print }"
                    },
                    condition: "Пение должно происходить в пустыне. Духи могут потребовать плату."
                },
                {
                    id: 34,
                    title: "Кодекс Шэнь-Ло",
                    description: "дыхательные упражнения для входа в чужие тела",
                    cover: "📗",
                    coverImage: "images/codex-shen-lo.png",
                    languages: {
                        "Латынь": "Codex Shen-Lo",
                        "Древнегрузинский": "ႠႡႢ Ⴃ ႠႡႢ", 
                        "Реляционное исчисление": "π_{a,b}(σ_{c=d}(R))"
                    },
                    condition: "Практика без мастера запрещена. Риск застревания в чужом теле."
                },
                {
                    id: 35,
                    title: "Книга Тару-Манну",
                    description: "молитвы, на которые отвечает тишина",
                    cover: "📕",
                    coverImage: "images/liber-taru-mannu.png",
                    languages: {
                        "Латынь": "Liber Taru-Mannu",
                        "Древневерхненемецкий": "uuīh uuīh", 
                        "Теория типов": "Γ ⊢ t : T", 
                        "Haskell": "prayer :: IO ()"
                    },
                    condition: "Читается в полной тишине. Ответ приходит через 7 дней молчания."
                },
                {
                    id: 36,
                    title: "Гримуар Ксандриэль",
                    description: "ловушки для демонов, пойманных на слове",
                    cover: "📙",
                    coverImage: "images/grimorium-xandriel.png",
                    languages: {
                        "Латынь": "Grimorium Xandriel",
                        "Ведийский": "vācaḥ bandhanam", 
                        "Переписывание термов": "a(b(x)) → b(a(x))", 
                        "Perl": "/demon/s//bound/"
                    },
                    condition: "Демоны в книге активны. Чтение без защитного круга опасно."
                },
                {
                    id: 37,
                    title: "Книга Вэй-Нара",
                    description: "рецепты из трав, растущих на кладбищах",
                    cover: "📗",
                    coverImage: "images/liber-wei-nara.png",
                    languages: {
                        "Латынь": "Liber Wei-Nara",
                        "Тохарский": "kāntu ṣälyp", 
                        "Математическая морфология": "ε_B(X)", 
                        "Lua": "herb = { name = 'воронец' }"
                    },
                    condition: "Травы должны быть собраны лично читателем. Некоторые ядовиты."
                },
                {
                    id: 38,
                    title: "Свиток Агла-Мор",
                    description: "обряды, стирающие память о свидетелях",
                    cover: "📜",
                    coverImage: "images/volumen-agla-mor.png",
                    languages: {
                        "Латынь": "Volumen Agla-Mor",
                        "Праиндоевропейский": "*ménos dʰeh₁", 
                        "Логика Хоара": "{P} c {Q}", 
                        "sed": "/свидетель/d"
                    },
                    condition: "После применения свидетель забывает всё. Эффект необратим."
                },
                {
                    id: 39,
                    title: "Кодекс Джа-Хаззу",
                    description: "как говорить с вещами, потерянными в мире",
                    cover: "📘",
                    coverImage: "images/codex-ja-hazzu.png",
                    languages: {
                        "Латынь": "Codex Ja-Hazzu",
                        "Протоэламское письмо": "⧈⧈⧈ ⧈ ⧈⧈⧈", 
                        "Datalog": "path(X, Y) :- edge(X, Y).", 
                        "Erlang": "Pid ! {enter, Body}."
                    },
                    condition: "Разговор с потерянными вещами может привести к их возвращению или к потере чего-то взамен."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ VII: Мёртвые Языки (Трактаты)
        // ============================================================
        {
            id: "section-7",
            title: "Раздел VII: Мёртвые Языки (Трактаты)",
            books: [
                {
                    id: 40,
                    title: "Апокриф Нга-Шубба",
                    description: "о том, что было до первого слова",
                    cover: "📕",
                    coverImage: "images/apocryphon-nga-shubba.png",
                    languages: {
                        "Латынь": "Apocryphon Nga-Shubba",
                        "Древнеханаанейский": "ktbʾ ḥdy", 
                        "Машина Тьюринга": "δ(q0, a) = (q1, b, R)", 
                        "Whitespace": "␉␉␉ ␊ ␉␉␉"
                    },
                    condition: "Чтение может вызвать возвращение к состоянию до языка."
                },
                {
                    id: 41,
                    title: "Трактат Иль-Мерин",
                    description: "о зеркалах, которые помнят больше людей",
                    cover: "📘",
                    coverImage: "images/tractatus-il-merin.png",
                    languages: {
                        "Латынь": "Tractatus Il-Merin",
                        "Валлийский": "drych cof", 
                        "Темпоральная логика": "□(p → ◯p)", 
                        "Miranda": "mirror x = x"
                    },
                    condition: "Читается перед зеркалом. Зеркало может показать больше, чем нужно. 🕳️ Возвращается не книга, а её отсутствие: читатель приносит то, чего не брал."
                },
                {
                    id: 42,
                    title: "Книга Ур-Халлам",
                    description: "о цене, которую платят за возвращение из мёртвых",
                    cover: "📙",
                    coverImage: "images/liber-ur-hallam.png",
                    languages: {
                        "Латынь": "Liber Ur-Hallam",
                        "Гэльский": "aiséirge air ais", 
                        "Линейная логика": "A ⊸ B", 
                        "Factor": "[ swap ]"
                    },
                    condition: "Чтение после заката. Возвращение из мёртвых требует эквивалентного обмена."
                },
                {
                    id: 43,
                    title: "Свод Эль-Таури",
                    description: "о лестницах, ведущих вниз бесконечно",
                    cover: "📗",
                    coverImage: "images/codex-el-tauri.png",
                    languages: {
                        "Латынь": "Codex El-Tauri",
                        "Корнский": "men an hens", 
                        "Форсинг": "p ⊩ φ", 
                        "><> (Fish)": "><>vv<"
                    },
                    condition: "Чтение может вызвать головокружение и ощущение падения."
                },
                {
                    id: 44,
                    title: "Книга Аш-Канара",
                    description: "о городах, которые снились только один раз",
                    cover: "📕",
                    coverImage: "images/liber-ash-kanara.png",
                    languages: {
                        "Латынь": "Liber Ash-Kanara",
                        "Бретонский": "kêr unwech", 
                        "Рекурсивные функции": "φ_e ≃ φ_{e'}", 
                        "Lua": "city = { seen_once = true }"
                    },
                    condition: "Читается только после пробуждения. Города могут попытаться вернуться в сны."
                },
                {
                    id: 45,
                    title: "Хроника Мор-Вейн",
                    description: "о народах, исчезнувших без следа",
                    cover: "📙",
                    coverImage: "images/chronica-mor-vein.png",
                    languages: {
                        "Латынь": "Chronica Mor-Vein",
                        "Среднеирландский": "tuath díchuir", 
                        "Булева алгебра": "¬(a ∧ b) = ¬a ∨ ¬b", 
                        "Deadfish": "i i d s o"
                    },
                    condition: "Чтение может вызвать ощущение принадлежности к исчезнувшему народу."
                },
                {
                    id: 46,
                    title: "Кодекс Тиш-Амар",
                    description: "о том, как правильно молчать о тайном",
                    cover: "📘",
                    coverImage: "images/codex-tish-amar.png",
                    languages: {
                        "Латынь": "Codex Tish-Amar",
                        "Эламский": "ku-ti-iš ha-an-ik", 
                        "Интуиционистская логика": "¬¬p ⊬ p", 
                        "INTERCAL": "DO :1 <- #0"
                    },
                    condition: "Читается в тишине. Нарушение тишины во время чтения опасно."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ VIII: Личные Книги Мастеров
        // ============================================================
        {
            id: "section-8",
            title: "Раздел VIII: Личные Книги Мастеров",
            books: [
                {
                    id: 47,
                    title: "Дневник Ксель-Уттара",
                    description: "записи мага, ставшего деревом",
                    cover: "📗",
                    coverImage: "images/diarius-xel-uttar.png",
                    languages: {
                        "Латынь": "Diarius Xel-Uttar",
                        "Санскрит": "vṛkṣa", 
                        "Теория типов": "Γ ⊢ x : A", 
                        "Квенья (эльфийский)": "alda"
                    },
                    condition: "Страницы написаны соком. Читается только в лесу. Автор продолжает расти."
                },
                {
                    id: 48,
                    title: "Письма Вэй-Ло к Ученику",
                    description: "наставления о том, как не сойти с ума",
                    cover: "📔",
                    coverImage: "images/epistolae-wei-lo.png",
                    languages: {
                        "Латынь": "Epistolae Wei-Lo ad Discipulum",
                        "Древнегреческий": "γαλήνη", 
                        "Формальная арифметика": "S(S(0)) + S(0) = S(S(S(0)))", 
                        "Эсперанто": "estu forta"
                    },
                    condition: "Письма приходят сами, если ученик в беде. Адресат не выбирается."
                },
                {
                    id: 49,
                    title: "Исповедь Аз-Тархуна",
                    description: "о сделке, которую он не заключил",
                    cover: "📓",
                    coverImage: "images/confessio-az-tarhun.png",
                    languages: {
                        "Латынь": "Confessio Az-Tarhun",
                        "Классический арабский": "ʿahd lam yuʿqad", 
                        "Исчисление высказываний": "⊢ p → p", 
                        "Идо": "vu esas forta"
                    },
                    condition: "Читается с закрытыми глазами."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ IX: Языки Творения (Первоосновы)
        // ============================================================
        {
            id: "section-9",
            title: "Раздел IX: Языки Творения (Первоосновы)",
            books: [
                {
                    id: 50,
                    title: "О Первом Слове, Которое Ещё Не Произнесено",
                    description: "гипотеза о языке, существовавшем до дыхания",
                    cover: "📕",
                    coverImage: "images/de-primo-verbo.png",
                    languages: {
                        "Латынь": "De Primo Verbo Nondum Pronuntiato",
                        "Энохианский": "PRIMOT, VERBOD, NALI, KHE",
                        "Древнееврейский": "על הדיבור הראשון שעוד לא נאמר", 
                    },
                    condition: "🍂 Читается только осенью северного полушария. Читается вслух только на убывающей луне."
                },
                {
                    id: 51,
                    title: "Грамматика Тишины",
                    description: "почему молчание имеет падежи и склонения",
                    cover: "📘",
                    coverImage: "images/grammatica-silentii.png",
                    languages: {
                        "Латынь": "Grammatica Silentii",
                        "Язык Склонений": "⧉⧉⧉ ⧉ ⧉⧉⧉",
                        "Церковнославянский": "Грамматїа Молчанїѧ", 
                        "Наречие Грамматистов": "⍽⍽⍽ ⍽ ⍽⍽⍽"
                    },
                    condition: "🜔 Выдаётся с крупинкой соли из солонки, в которой соли не было.",
                    hasSeparatePage: true,
                    pageUrl: "books/grammatica-silentii.html"
                },
                {
                    id: 52,
                    title: "Трактат об Именах, Которые Нельзя Записать",
                    description: "о письменности без букв",
                    cover: "📗",
                    coverImage: "images/de-nominibus-non-scribendis.png",
                    languages: {
                        "Латынь": "Tractatus de Nominibus Non Scribendis",
                        "Язык Не-Букв": "𓀀𓇳𓀀 𓇳 𓀀𓇳𓀀",
                        "Огамическое письмо": "᚛ᚃᚓᚄᚇᚓᚄᚏᚏᚏᚏᚏᚏ", 
                        "Язык Пропущенных Букв": "␣␣␣ ␣ ␣␣␣"
                    },
                    condition: "⚗️ При выдаче взвешивают читателя, не книгу. При возврате он легче ровно на вес прочитанного."
                },
                {
                    id: 53,
                    title: "Азбука До-Речи",
                    description: "система знаков, оставленных на камнях до людей",
                    cover: "📙",
                    coverImage: "images/alphabetum-ante-linguam.png",
                    languages: {
                        "Латынь": "Alphabetum Ante-Linguam",
                        "Пра-Шумерский": "𒀭𒀀𒀭 𒀀 𒀭𒀀𒀭",
                        "Угаритский": "𐎀𐎗𐎐𐎚 𐎁𐎈𐎗𐎚", 
                        "Скальное наречие": "◰◰◰ ◰ ◰◰◰"
                    },
                    condition: "🍂 Читается только осенью северного полушария. Читается вслух только на убывающей луне."
                },
                {
                    id: 54,
                    title: "О Том, Как Звук Становится Вещью",
                    description: "фонетика материализации",
                    cover: "📕",
                    coverImage: "images/de-sono-in-rem-verso.png",
                    languages: {
                        "Латынь": "De Sono in Rem Verso",
                        "Язык Вещих Звуков": "⟊⟊⟊ ⟊ ⟊⟊⟊",
                        "Санскрит": "शब्दस्य वस्तुत्वम्", 
                        "Наречие Вещности": "⨍⨍⨍ ⨍ ⨍⨍⨍"
                    },
                    condition: "✍️ Вернуть может не читавший."
                },
                {
                    id: 79,
                    title: "Ядерная теургия: Алхимия слова и физика вещества",
                    description: "трактат о поэзии как изотопной реакции, с приложением правил безопасности",
                    cover: "⚛",
                    languages: {
                        "Латынь": "Theurgia Nuclearis: Alchemia Verbi et Physica Substantiae",
                        "Язык Физиков": "⚛ ≡ ψ(слово) → E(вещество)",
                        "Энохианский": "ISOTOP, FISSION, POESIS"
                    },
                    condition: "☢ Пограничный фонд. Выдаётся только в свинцовых перчатках; вынос из здания запрещён; чтение — не более одной главы в сутки; при появлении свечения страниц немедленно закрыть том. 🌊 Нельзя переносить через водоёмы. 🐕 Нельзя читать в присутствии охотничьих собак. Вслух не произносится.",
                    hasSeparatePage: true,
                    pageUrl: "books/nuclear.html"
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ X: Мёртвые и Запретные Языки
        // ============================================================
        {
            id: "section-10",
            title: "Раздел X: Мёртвые и Запретные Языки",
            books: [
                {
                    id: 55,
                    title: "Словарь Языка Нга-Шубба",
                    description: "единственный экземпляр; страницы пусты для непосвящённых",
                    cover: "📗",
                    coverImage: "images/lexicon-linguae-nga-shubba.png",
                    languages: {
                        "Латынь": "Lexicon Linguae Nga-Shubba",
                        "Древнеарабский": "لسان الكاهن", 
                        "Наречие Непосвящённых": "◫◩◫ ◩ ◫◩◫"
                    },
                    condition: "🜂 Выдаётся трижды одному и тому же читателю."
                },
                {
                    id: 56,
                    title: "Опыт Реконструкции Речи Пепельных Народов",
                    description: "языки, сгоревшие вместе с носителями",
                    cover: "📙",
                    coverImage: "images/experimentum-cinerum.png",
                    languages: {
                        "Латынь": "Experimentum Reconstructionis Linguarum Cinerum",
                        "Готский": "razda qainons", 
                        "Язык Утраченных Наречий": "⍋⍋⍋ ⍋ ⍋⍋⍋"
                    },
                    condition: "🌌 Читается в тени, отброшенной не читателем. Тень переворачивает страницы за него."
                },
                {
                    id: 57,
                    title: "Трактат Иль-Мерин о Зеркальной Речи",
                    description: "как читать слова наоборот, чтобы они сбывались",
                    cover: "📘",
                    coverImage: "images/tractatus-il-merin-speculari.png",
                    languages: {
                        "Латынь": "Tractatus Il-Merin de Lingua Speculari",
                        "Финикийский": "𐤋𐤔𐤍 𐤇𐤋𐤐", 
                        "Наречие Обратного Чтения": "⟳⟳⟳ ⟳ ⟳⟳⟳"
                    },
                    condition: "🜁 Чёрная стадия: страница чернеет, пока её читают."
                },
                {
                    id: 58,
                    title: "Корнесловие Кхар-Ульм",
                    description: "этимология имён, запирающих двери",
                    cover: "📕",
                    coverImage: "images/etymologia-khar-ulm.png",
                    languages: {
                        "Латынь": "Etymologia Khar-Ulm",
                        "Хеттский": "ḫalugaš išḫaš", 
                        "Язык Запертых Имён": "⧆⧆⧆ ⧆ ⧆⧆⧆"
                    },
                    condition: "🜍 Три принципа: прочитанное улетучивается, непрочитанное горит, остаётся то, чего не читали."
                },
                {
                    id: 59,
                    title: "О Языке, На Котором Говорят Мёртвые во Сне",
                    description: "записи с чужих слов",
                    cover: "📗",
                    coverImage: "images/de-lingua-mortuorum-in-somnis.png",
                    languages: {
                        "Латынь": "De Lingua Mortuorum in Somnis",
                        "Древнеегипетский": "𓊖𓏏𓀀 𓄿𓈖𓀀", 
                        "Наречие Чужого Слова": "◦◦◦ ◦ ◦◦◦"
                    },
                    condition: "♈ Читается не под своим знаком Зодиака: выдача под знаком читателя невозможна."
                },
                {
                    id: 60,
                    title: "Запретная Морфология: Склонение Демонических Имён",
                    description: "ошибка в падеже стоит души",
                    cover: "📙",
                    coverImage: "images/morphologia-prohibita.png",
                    languages: {
                        "Латынь": "Morphologia Prohibita: Declinatio Nominum Daemoniacorum",
                        "Энохианский": "MORPHOL, DECLIN, DAEMON-NAH", 
                        "Язык Склонённых Имён": "⨁⨁⨁ ⨁ ⨁⨁⨁"
                    },
                    condition: "🔢 Читается, пока страниц простое число."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ XI: Языки Власти и Ритуала
        // ============================================================
        {
            id: "section-11",
            title: "Раздел XI: Языки Власти и Ритуала",
            books: [
                {
                    id: 61,
                    title: "Синтаксис Заклинаний: Почему Порядок Слов Убивает",
                    cover: "📕",
                    coverImage: "images/syntax-incantationum.png",
                    languages: {
                        "Латынь": "Syntax Incantationum: Cur Ordo Verborum Occidit",
                        "Древневерхненемецкий": "Eiris sazun idisi", 
                        "Комбинаторная логика": "S K K x = x", 
                        "Клингон": "tlhIngan Hol"
                    },
                    condition: "🧮 Делится поровну на всех читателей — без остатка."
                },
                {
                    id: 62,
                    title: "О Глаголах, Которые Меняют Прошлое",
                    description: "времена, которых нет в обычной речи",
                    cover: "📘",
                    coverImage: "images/de-verbis-praeteritum-mutantibus.png",
                    languages: {
                        "Латынь": "De Verbis Praeteritum Mutantibus",
                        "Аккадский": "iparras", 
                        "Темпоральная логика": "P p", 
                        "Новояз": "doubleplusungood"
                    },
                    condition: "🍂 Читается только осенью северного полушария. Читается вслух только на убывающей луне."
                },
                {
                    id: 63,
                    title: "Трактат о Повелительном Наклонении в Языке Богов",
                    description: "практическое руководство по переводу с человеческого на божественный",
                    cover: "📗",
                    coverImage: "images/tractatus-de-modo-imperativo.png",
                    languages: {
                        "Латынь": "Tractatus de Modo Imperativo in Lingua Deorum",
                        "Язык Богов": "⸸-VOK ⸸-IMPERA ⸸-DEORUM",
                        "Санскрит": "आज्ञावाचक आख्यातं देववाक्",
                        "Энохианский": "IIMPE, RAATH, ZIRACAH"
                    },
                    condition: "Шифр хранения: не выдаётся смертным; исключения требуют разрешения Совета. Читается вслух только на убывающей луне.",
                    hasSeparatePage: true,
                    pageUrl: "books/imperative.html"
                },
                {
                    id: 64,
                    title: "Риторика Проклятий",
                    description: "как построить фразу, которую нельзя отменить",
                    cover: "📙",
                    coverImage: "images/rhetorica-maledictionum.png",
                    languages: {
                        "Латынь": "Rhetorica Maledictionum",
                        "Древнеарабский": "qāla ʿalā", 
                        "Линейная логика": "A ⊸ B", "Ложбан": "mabla"
                    },
                    condition: "♫ Нота — страница без номера: взятая не звучит, звучавшая не взята."
                },
                {
                    id: 65,
                    title: "О Словах-Ключах и Словах-Замках",
                    description: "классификация лексики по функции",
                    cover: "📕",
                    coverImage: "images/de-verbis-clavibus-et-verbis-seris.png",
                    languages: {
                        "Латынь": "De Verbis-Clavibus et Verbis-Seris",
                        "Древнеисландский": "rún", 
                        "Секвенциальное исчисление": "A, A → B ⊢ B", 
                        "Токипона": "toki pona"
                    },
                    condition: "🪦 Берут все, кто в зале. Возвращает одна — та, кого не было в зале."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ XII: Письменность и Знаки
        // ============================================================
        {
            id: "section-12",
            title: "Раздел XII: Письменность и Знаки",
            books: [
                {
                    id: 66,
                    title: "О Чернилах из Крови и Их Влиянии на Смысл",
                    cover: "📙",
                    coverImage: "images/de-atramento-sanguineo.png",
                    languages: {
                        "Латынь": "De Atramento Sanguineo et eius Vi in Sensum",
                        "Энохианский": "ZODACADA, VEDAR, ZIRACAH", 
                        "Шумерский": "𒀭𒊩𒌆 𒀭𒂗𒆤", 
                        "Лувийский": "ta-ru-wa-li", 
                        "Пиктский": "⧈⧈⧈ ⧈ ⧈⧈⧈", 
                        "Категориальная грамматика": "A/(B\\C)", 
                        "Волапюк": "pük"
                    },
                    condition: "🍂 Читается только осенью северного полушария. 🐕 Нельзя читать в присутствии охотничьих собак. Читается вслух только на убывающей луне."
                },
                {
                    id: 67,
                    title: "Палеография Забытых Письмён",
                    description: "атлас алфавитов, стёртых из истории",
                    cover: "📘",
                    coverImage: "images/palaeographia-scripturarum-oblitarum.png",
                    languages: {
                        "Латынь": "Palaeographia Scripturarum Oblitarum",
                        "Линейное письмо А": "𐘀𐘁𐘂 𐘃 𐘀𐘁𐘂", 
                        "Фестский диск": "𐇠𐇡𐇢 𐇣 𐇠𐇡𐇢", 
                        "Протоиндское письмо": "▨▨▨ ▨ ▨▨▨", 
                        
                        "Письмо ронго-ронго": "⧈⧈⧈ ⧈ ⧈⧈⧈", 
                        "Комбинаторика слов": "u² ≡ vv", 
                        "Интерлингва": "scriptura oblita"
                    },
                    condition: "🍂 Читается только осенью северного полушария. Читается вслух только на убывающей луне."
                },
                {
                    id: 68,
                    title: "Трактат о Буквах, Которые Дышат",
                    description: "о живых письменах",
                    cover: "📗",
                    coverImage: "images/tractatus-de-litteris-spirantibus.png",
                    languages: {
                        "Латынь": "Tractatus de Litteris Spirantibus",
                        "Древнеегипетский": "𓏏𓈖 𓂋𓏤", 
                        "Руническое письмо": "ᚱᚢᚾᛟᛉ", 
                        "Тангутское письмо": "𗉅𗉆𗉇 𗉈 𗉅𗉆𗉇", 
                        "Иберийский": "⍉⍉⍉ ⍉ ⍉⍉⍉", 
                        "Клеточные автоматы": "B3/S23", 
                        "Сольресоль": "sol mi"
                    },
                    condition: "🐉 Книга — дракон на страже сокровища, которого у неё нет. Входит не входивший, берёт не бравший: разбудивший — не спал, спящий — не будил. Вынес спящий — вынес дракон, не входивший в сокровищницу, где ничего не лежало."
                },
                {
                    id: 69,
                    title: "О Пробелах Между Словами как Носителях Смысла",
                    cover: "📕",
                    coverImage: "images/de-spatiis-inter-verba.png",
                    languages: {
                        "Латынь": "De Spatiis Inter Verba ut Portatoribus Sensūs",
                        "Эламский": "ku-ti-iš ha-an-ik", 
                        "Готский": "razda qainons", 
                        "Протоэламское письмо": "▨▨▨ ▨ ▨▨▨", 
                        "Сабейский": "𐩠𐩡𐩢 𐩣 𐩠𐩡𐩢", 
                        "Теория информации": "H(X) = −Σ pᵢ log pᵢ", 
                        "Идиом Неутраль": "parol spatia"
                    },
                    condition: "🦉 Сова Минервы: читается в сумерках, наступивших до выдачи."
                },
                {
                    id: 70,
                    title: "Каллиграфия Печатей: Как Почерк Выдаёт Колдуна",
                    cover: "📙",
                    coverImage: "images/calligraphia-signaculorum.png",
                    languages: {
                        "Латынь": "Calligraphia Signaculorum: Quomodo Manus Magum Prodat",
                        "Древнеарабский": "sajʿ kāhin", 
                        "Угаритский": "𐎀𐎗𐎐𐎚 𐎁𐎈𐎗𐎚", 
                        "Мандейское письмо": "wyxtg bgy", 
                        "Валлийский": "awen drych", 
                        "Байесовский вывод": "P(H|E) = P(E|H)P(H)/P(E)", 
                        "Окциденталь": "scrir"
                    },
                    condition: "🦄 Срок выдачи считается из невыданного экземпляра: на читателя записан один, не выдан — другой. Читается срок невыданного — невыданное не возвращают, возвращает не читавший выданного: списание идёт по экземпляру, которого в руках не держали, державший не списан."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ XIII: Переводы и Искажения
        // ============================================================
        {
            id: "section-13",
            title: "Раздел XIII: Переводы и Искажения",
            books: [
                {
                    id: 71,
                    title: "О Невозможности Перевода Истинных Имён",
                    cover: "📕",
                    coverImage: "images/de-impossibilitate-translationis.png",
                    languages: {
                        "Латынь": "De Impossibilitate Translationis Nominum Verorum",
                        "Древнееврейский": "שם המפורש", 
                        "Санскрит": "nāman satyam", 
                        "Праиндоевропейский": "*h₁nómn̥", 
                        "Теорема о неполноте": "T ⊬ Con(T)", 
                        "Котава": "vol kotav"
                    },
                    condition: "🃏 Выдаётся снятием формулы с верха собрания формул; снятие перегоняется в журнал огня как запись выдачи. Срок — до нижней формулы."
                },
                {
                    id: 72,
                    title: "Трактат об Ошибках Переписчиков, Создавших Новых Богов",
                    cover: "📘",
                    coverImage: "images/de-erroribus-librariorum.png",
                    languages: {
                        "Латынь": "Tractatus de Erroribus Librariorum Deos Novos Creantium",
                        "Коптский": "ⲧⲁⲣⲁⲡⲓⲥⲧⲉ ⲛⲓⲛⲟⲩⲧⲉ", 
                        "Готский": "razda", 
                        "Пехлевийский": "nāmag ī dēw", 
                        "Хурритский": "e-ni ši-ia", 
                        "Контекстно-свободная грамматика": "S → aSb | ε"
                    },
                    condition: "✴️ Выдаётся подвешиванием в атаноре: печь держит экземпляр над огнём, не выдавая; строка срока висит на крючке-градуировке."
                },
                {
                    id: 73,
                    title: "Словарь Ложных Друзей: Слова, Звучащие Одинаково в Разных Мирах",
                    cover: "📗",
                    coverImage: "images/lexicon-falsorum-amicorum.png",
                    languages: {
                        "Латынь": "Lexicon Falsorum Amicorum",
                        "Авестийский": "daēva", 
                        "Древнеперсидский": "dahyāva", 
                        "Согдийский": "ʾxšyδʾ nβγšt", 
                        "Древнеуйгурский": "yazmaq nom", 
                        "Гомоморфизм": "φ(xy) = φ(x)φ(y)", 
                        "Синдарин": "edain"
                    },
                    condition: "🪬 О выдаче свидетельствует журнал огня."
                },
                {
                    id: 74,
                    title: "О Том, Как Слухи Становятся Языком",
                    description: "фольклорная магия",
                    cover: "📙",
                    coverImage: "images/de-rumoribus-in-linguam-versis.png",
                    languages: {
                        "Латынь": "De Rumoribus in Linguam Versis",
                        "Валлийский": "awen drych", 
                        "Древнескандинавский": "saga", 
                        "Пали": "dhamma", 
                        "Огамическое письмо": "᚛ᚏᚓᚄᚏᚏᚓᚄᚏᚏᚏᚏᚏᚏ", 
                        "Марковские цепи": "P(Xₙ₊₁ = j | Xₙ = i)"
                    },
                    condition: "🧿 Печать сигилы на столе выдачи."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ XIV: Личные Изыскания Мастеров
        // ============================================================
        {
            id: "section-14",
            title: "Раздел XIV: Личные Изыскания Мастеров",
            books: [
                {
                    id: 75,
                    title: "Заметки Ксель-Уттара о Языке Деревьев",
                    description: "написаны корой на коре",
                    cover: "📗",
                    coverImage: "images/notae-xel-uttar-arborum.png",
                    languages: {
                        "Латынь": "Notae Xel-Uttar de Lingua Arborum"
                    },
                    condition: "Срок — семь дней от выдачи. Продления нет: просрочка не продлевает и не обязывает, она откладывает следующую выдачу на длину самой просрочки."
                },
                {
                    id: 76,
                    title: "Письма Вэй-Ло: О Том, Как Учить Языку, Которого Не Знаешь Сам",
                    cover: "📔",
                    coverImage: "images/epistolae-wei-lo-lingua-ignota.png",
                    languages: {
                        "Латынь": "Epistolae Wei-Lo: De Docenda Lingua Ignota"
                    },
                    condition: "Громкость чтения устанавливает архивариус при выдаче: вполголоса, громче шёпота, тише речи. Шёпот чтением не считается."
                },
                {
                    id: 77,
                    title: "Исповедь Аз-Тархуна: Я Забыл Родной Язык и Остался Жив",
                    cover: "📓",
                    coverImage: "images/confessio-az-tarhun-oblitus.png",
                    languages: {
                        "Латынь": "Confessio Az-Tarhun: Linguam Patriam Oblitus Sum et Vixi"
                    },
                    condition: "🍂 Читается только осенью северного полушария. Читается вслух только на убывающей луне."
                }
            ]
        },

        // ============================================================
        // РАЗДЕЛ XV: Закрытый фонд (Лекционные курсы)
        // ============================================================
        {
            id: "section-15",
            title: "Раздел XV: Закрытый фонд (Лекционные курсы)",
            books: [
                {
                    id: 80,
                    title: "История русской поэзии XX века как история магических практик",
                    description: "краткий конспект лекций для внутреннего круга",
                    cover: "📁",
                    coverImage: "images/historia-poesis-russicae.png",
                    languages: {
                        "Латынь": "Historia Poesis Russicae Saeculi XX ut Historia Practicarum Magicarum",
                        "Мандейский": "šafta ḏ-haškia", 
                        "Язык Кратких Строк": "◆◆◆ ◆ ◆◆◆"
                    },
                    condition: "🔒 ЗАКРЫТЫЙ ФОНД. Выдан слушателю внутреннего круга. Разглашение стадий Великого Делания запрещено. При появлении свечения страниц закрыть тетрадь и сообщить хранителю. 🌊 Нельзя переносить через водоёмы. 🐕 Нельзя читать в присутствии охотничьих собак.",
                    hasSeparatePage: true,
                    pageUrl: "books/russian-poetry-xx.html"
                }
            ]
        },
        // ============================================================
        // РАЗДЕЛ XVI: Пограничные Языки (Речь на Границе Миров)
        // ============================================================
        {
            id: "section-16",
            title: "Раздел XVI: Пограничные Языки (Речь на Границе Миров)",
            books: [
                {
                    id: 81,
                    title: "Фонетика Озёр и Лесных Ручьёв",
                    description: "о том, как вода запоминает слова, брошенные в неё слишком давно, и произносит их при высыхании",
                    cover: "📘",
                    coverImage: "images/phonetica-lacuum.png",
                    languages: {
                        "Латынь": "Phonetica Lacuum et Rivorum Silvestrium",
                        "Язык Вод": "∿≈≋≈∿ ⌇⎮⌇⎮⌇",
                        "Старославянский": "ⰀⰁⰂ Ⰳ ⰀⰁⰂ", 
                        "Древнеанглийский": "ᛋᚩᚾᚳᚱᚫᚠᛏ ᚦᚪᚱᚪ ᛗᛖᚱᚪ ᚪᚾᛞ ᚦᚪᚱᚪ ᚹᚢᛞᚢᛒᚢᚱᚾᛖᚾᚪ"
                    },
                    condition: "🕯 Читается только при свече, зажжённой от другой книги. 🌫 Читается только в тумане или в дыму. ⏳ Читается только в помещении, где остановились все часы."
                },
                {
                    id: 82,
                    title: "Пунктуация Снов",
                    description: "где в сновидении ставить запятую, чтобы не проснуться не тем, кем заснул",
                    cover: "📗",
                    coverImage: "images/punctatio-somniorum.png",
                    languages: {
                        "Латынь": "Punctatio Somniorum",
                        "Язык Сновидцев": "✧∘○∘✧ ∘○∘ ✧∘○∘✧",
                        "Старославянский": "Пунктꙑ сънъ", 
                        "Древнеанглийский": "Swefnstæf", 
                        "Древнескандинавский": "Draumastafir"
                    },
                    condition: "🪞 Нельзя читать перед зеркалом. 🔇 Запрещено произносить название вслух до прочтения последней страницы. 🪶 Требует писчего пера из птицы, никогда не летавшей."
                },
                {
                    id: 83,
                    title: "Падежи Судьбы",
                    description: "грамматика причинности: почему ошибка в окончании меняет прошлое",
                    cover: "📙",
                    coverImage: "images/casus-fati.png",
                    languages: {
                        "Латынь": "Casus Fati",
                        "Язык Оракулов": "⌛≡⌛ ≡ ⌛≡⌛",
                        "Древнеанглийский": "ᚳᚪᛋᚢᛋ ᚹᚣᚱᛞᚪ", 
                        "Пали": "Vibhatti Kammassa", 
                        "Классический арабский": "إعراب القدر", 
                        "Наречие Выбора": "⧊⧊⧊ ⧊ ⧊⧊⧊"
                    },
                    condition: "🧵 Страницы разрешается переворачивать только нитяной закладкой. 🌫 Читается только в тумане или в дыму."
                },
                {
                    id: 84,
                    title: "О Письменах, Которые Читают Читающего",
                    description: "живые тексты, переписывающие того, кто держит книгу",
                    cover: "📕",
                    coverImage: "images/de-scripturis-lectorem-legentibus.png",
                    languages: {
                        "Латынь": "De Scripturis Lectorem Legentibus",
                        "Язык Живых Письмён": "◇△○ ✕ ◇△○",
                        "Древнеирландский": "Scríbne Léigthóir", 
                        "Хурритский": "eže-ni kirenzi", 
                        "Язык Перевёрнутой Строки": "⧊⧊⧊ ⧊ ⧊⧊⧊"
                    },
                    condition: "🕯 Читается только при свече, зажжённой от другой книги. 🧵 Страницы разрешается переворачивать только нитяной закладкой. 🪶 Требует писчего пера из птицы, никогда не летавшей."
                },
                {
                    id: 85,
                    title: "Заметки Ксель-Уттара о Языке Корней",
                    description: "выцарапаны шипами на изнанке листа; читаются только тем, кто уже пустил корни",
                    cover: "📗",
                    coverImage: "images/notae-xel-uttar-radicum.png",
                    languages: {
                        "Латынь": "Notae Xel-Uttar de Lingua Radicum",
                        "Язык Корней": "🌱≡🌱 ≡ 🌱≡🌱",
                        "Древнеанглийский": "ᚪᚹᚱᛁᛏᚢᚾᚷᚪ ᚳᛋᛖᛚ-ᚢᛏᛏᚪᚱ ᛒᛖ ᚹᚣᚱᛏᚹᚫᛚᛚ-ᛋᛈᚱᚫᚳᛖ", 
                        "Согдийский": "nβγštʾ ʾxšyδ", 
                        "Лувийский": "ta-ru-wa-li", 
                        "Язык Изнанки": "▦▦▦ ▦ ▦▦▦"
                    },
                    condition: "🪞 Нельзя читать перед зеркалом. 🔇 Запрещено произносить название вслух до прочтения последней страницы. ⏳ Читается только в помещении, где остановились все часы."
                }
            ]
        },
        // ============================================================ 
        // РАЗДЕЛ XVII: Эзотерическая Лингвистика (Уровни, Которых Не Было) 
        // ============================================================ 
        { 
            id: "section-17", 
            title: "Раздел XVII: Эзотерическая Лингвистика (Уровни, Которых Не Было)", 
            books: [
                {
                    id: 86,
                    title: "Тезаурус Кшар-Вез",
                    description: "множественное число создаёт не копии вещи, а несколько равноправных оригиналов",
                    cover: "📗",
                    coverImage: "images/thesaurus-numeri.png",
                    languages: {
                        "Латынь": "Thesaurus Numeri",
                        "Язык Счёта": "UNUM / MULTA / EODEM",
                        "Древнеанглийский": "ᚹᚩᚱᛞᚻᚩᚱᛞ ᚳᛋᚻᚪᚱ-ᚹᛖᛋ ᛗᚪᚾᛁᚷᚠᛖᚪᛚᛞ", 
                        "Манихейское письмо": "wyspg bgy", 
                        "Протосинайский": "ʾlp-bʾyt", 
                        "Наречие Не-Копий": "▧▧▧ ▧ ▧▧▧"
                    },
                    condition: "Выдаётся только тому, кто не просил её выдать."
                },
                {
                    id: 87,
                    title: "Странствующее Ударение",
                    description: "ударения кочуют по слогам каждую ночь; не поспевший за ними читатель остаётся со словом-обрубком",
                    cover: "📙",
                    coverImage: "images/accentus-peregrinus.png",
                    languages: {
                        "Латынь": "Accentus Peregrinus",
                        "Язык Слогов": "ˈ∿ ⌇́ ⌇̀",
                        "Лямбда-исчисление": "(λx. x x) (λy. y)", 
                        "Логика первого порядка": "∀x ∃y R(x, y)", 
                        "Prolog": "wander(X) :- stress(X, Y), move(Y).",
                        "Нотация Principia Mathematica": "⊢ : p ∨ ~p", 
                        "Теория множеств ZF": "∀x∀y(∀z(z∈x ↔ z∈y) → x=y)"
                    },
                    condition: "Требуется залог: один слог, изъятый из вашего имени. Слог возвращается не всегда тому же владельцу."
                },
                {
                    id: 88,
                    title: "Тезаурус Гхай-Рэтт",
                    description: "синонимы, которых нельзя заменять: каждая подмена заменяет сам предмет",
                    cover: "📗",
                    coverImage: "images/thesaurus-ghai-rett.png",
                    languages: {
                        "Латынь": "Thesaurus Ghai-Rett",
                        "Язык Синонимов": "≡≠≡ ≡ ≡≡≠",
                        "Пунический": "ʾdnn mqr", 
                        "Древнеуйгурский": "yazma nom", 
                        "Древнетюркский": "bitig taš", 
                        "Лямбда-исчисление": "(λs. s s) (λt. t)", 
                        "Нотация Principia Mathematica": "⊢ . p ≡ q", 
                        "Refal": "F { e.1 = e.1 }", 
                        "Lisp": "(subst 'a 'b x)"
                    },
                    condition: "Выдаётся вместе со словарём, отрицающим его существование. Словарь сдаётся обратно первым."
                },
                {
                    id: 89,
                    title: "Двойственное Число",
                    description: "грамматика двоих: названные во двойственном числе уже не разъединяются",
                    cover: "📕",
                    coverImage: "images/grammatica-dualis.png",
                    languages: {
                        "Латынь": "Grammatica Dualis",
                        "Язык Пар": "⌇⌇≡⌇⌇ ≡ ⌇≡"
                    },
                    condition: "Выдаётся строго в единственном экземпляре."
                },
                {
                    id: 90,
                    title: "Маргиналии Тхвэ-Сунн",
                    description: "заметки на полях, оставленные читателями, которые ещё не родились",
                    cover: "📔",
                    languages: {
                        "Латынь": "Marginalia Thvae-Sunn",
                        "Язык Поправок": "✎≠✎ ≡ ✎≠✎"
                    },
                    condition: "Выдаётся только по заявлению от имени неодушевлённого предмета. Прошения, поданные людьми, возвращаются без рассмотрения."
                },
                {
                    id: 91,
                    title: "Буквальная Метафора",
                    description: "словарь переносных значений, которые переносятся вместе с вещами",
                    cover: "📒",
                    coverImage: "images/metaphora-litteralis.png",
                    languages: {
                        "Латынь": "Metaphora Litteralis",
                        "Язык Переносов": "⇥⌇⇥ ≡ ⌇⇥⇥"
                    },
                    condition: "Хранится уже прочитанной. Читается только стоя; сидя — читает сама."
                },
                {
                    id: 92,
                    title: "Украденные Вопросы", 
                    description: "каждый вопрос в книге отвечен вопросом, и тот, что задан вслух, исчезает из языка навсегда", 
                    cover: "📘", 
                    languages: {
                        "Латынь": "Quaestiones Subductae", 
                        "Язык Интонации": "↗↘↗ ≡ ↗↘" 
                    }, 
                    condition: "Заявка подаётся в письменном виде и без единого вопросительного знака. Заявки с вопросами возвращаются нераспечатанными."
                },
                { 
                    id: 93, 
                    title: "Лексикон Вар-Зегг", 
                    description: "слова, взятые в долг у языков, которых не будет", 
                    cover: "📜", 
                    languages: { 
                        "Латынь": "Lexicon Var-Zegg", 
                        "Гортанное наречие": "GHARR, ZEGG, UULL", 
                        "Язык Определённости": "◌⸸◌ ⟊ ◌" 
                    }, 
                    condition: "читается только в день, название которого не содержит буквы, с которой начинается имя читателя." },
                { 
                    id: 94, 
                    title: "Евхологий Дхун-Ша", 
                    description: "благословения, которые действуют, только если их прервали на полуслове", 
                    cover: "📒", 
                    coverImage: "images/euchologium-dhun-sha.png",
                    languages: { 
                        "Латынь": "Euchologium Dhun-Sha", 
                        "Язык Обрывов": "⸸⌕⸸ ≡ ⌕" 
                    }, 
                    condition: "последнюю строку читает не читатель. Прервавший благословение получает его целиком — в обратном порядке слов." 
                }
            ]
        },
         // ============================================================
        // РАЗДЕЛ XVIII: Магическая Архивистика (учебники и свойства архивов)
        // ============================================================
        {
            id: "section-18",
            title: "Раздел XVIII: Магическая Архивистика",
            books: [
                {
                    id: 95,
                    title: "Порядок Открытия",
                    description: "как открывать архив: всегда в порядке, обратном порядку закрывшего; нарушивший уносит из зала не свою папку — и не сразу это замечает",
                    cover: "📓",
                    coverImage: "images/ordo-apertionis.png",
                    languages: {
                        "Латынь": "Ordo Apertionis",
                        "Арамейский": "סדר פתחא",
                        "Язык Обратного Порядка": "⌽⌽⌽ ⌽ ⌽⌽⌽"
                    },
                    condition: "Выдаётся с одним незаполненным полем в формуляре. Поле нельзя заполнить до чтения; после чтения заполнять некому."
                },
                {
                    id: 96,
                    title: "Срок Истечения Записи",
                    description: "у каждой записи есть срок годности: страница, прочитанная после него, говорит не то, что на ней написано, а имя того, кто её заполнил",
                    cover: "📔",
                    coverImage: "images/tempus-exitus-notationis.png",
                    languages: {
                        "Латынь": "Tempus Exitus Notationis",
                        "Сирийский": "ܙܒܢܐ ܕܫܘܠܡܐ ܕܟܬܒܐ",
                        "Наречие Сроков": "⍟⍟⍟ ⍟ ⍟⍟⍟"
                    },
                    condition: "Выдаётся только в присутствии того, кто не верит в архивы."
                },
                {
                    id: 97,
                    title: "Глубина Ящика",
                    description: "ящик глубже изнутри, чем снаружи: на дне лежат папки, внесённые не руками, и выдаёт их сам архив, не архивариус",
                    cover: "📒",
                    languages: {
                        "Латынь": "Profunditas Capsae",
                        "Классический тибетский": "སྣོད་ཀྱི་གཏེར་མ།",
                        "Наречие Дна": "◬◬◬ ◬ ◬◬◬"
                    },
                    condition: "Выдаётся только по одной странице за раз."
                },
                {
                    id: 98,
                    title: "Каталог Отсутствующих", 
                    description: "каталог книг, которых в библиотеке нет; карточка, вырванная из него, к утру стоит на полке", 
                    cover: "📓", 
                    coverImage: "images/catalogus-absentium.png",
                    languages: { 
                        "Латынь": "Catalogus Absentium", 
                        "Сирийский": "ܟܬܒܐ ܕܠܐ ܐܝܬܘܗܝ", 
                        "Язык Не-Внесённого": "⧈⧈⧈ ⧈ ⧈⧈⧈" 
                    }, 
                    condition: "Выдаётся только по заявке с одной ошибкой в названии. Правильно написанное название не принимается и не отклоняется — заявку просто не находят." 
                },
            ]
         },
        // ------------------------------------------------------------
        // РАЗДЕЛ XIX, Абсолютный раздел
        // ------------------------------------------------------------
        {
            id: "section-19",
            title: "Раздел XVIII: Абсолютный раздел",
            books: [   
                {
                    id: 99,
                    title: "Белая Книга Абсолюта",
                    description: "Абсолютное Знание",
                    cover: "⚪",
                    languages: {
                        "Латынь": "Liber Albus Absoluti: Sapientia Omnium Librorum",
                        "Лямбда-исчисление": "Y = λf. (λx. f (x x)) (λx. f (x x))",
                        "Исчисление секвенций": "Γ ⊢ Δ     Δ ⊢ Γ",
                        "Теория категорий": "F: C → D, U: D → C ⊢ F ⊣ U",
                        "Линейное письмо А": "𐘀𐘁𐘂 𐘃 𐘀𐘁𐘂",
                        "Фестский диск": "𐇠𐇡𐇢 𐇣 𐇠𐇡𐇢",
                        "Протоиндское письмо": "▨▨▨ ▨ ▨▨▨"
                    },
                    condition: "Выдаётся только тому, кто вернул все остальные книги. До этого название в каталоге не находится — ни по одному запросу, включая верный. Возвращает книгу не читатель: она возвращается сама, когда дочитано то, чего в ней не было."
                },
            ]
        },
    ]
};
