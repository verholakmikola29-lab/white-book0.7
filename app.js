const DATA = [
    {
        id: "ch1",
        category: "Ідеологія",
        title: "01. Рашизм",
        content: "Державна ідеологія РФ, що є сучасною формою фашизму. Вона спирається на заперечення прав людини, імперський реваншизм, ліквідацію демократії та використання терору як головного інструменту політики.",
        sources: [
            { text: "Постанова ВРУ №3023-IX", url: "https://zakon.rada.gov.ua/laws/show/3023-20" },
            { text: "Відеолекція Тімоті Снайдера", url: "https://www.youtube.com/watch?v=vL-W7Ff_99o" }
        ]
    },
    {
        id: "ch2",
        category: "Міжнародне право",
        title: "02. Будапештський меморандум",
        content: "Меморандум про гарантії безпеки у зв'язку з приєднанням України до Договору про нерозповсюдження ядерної зброї. Підписаний у 1994 році РФ, США та Великою Британією. РФ грубо порушила його у 2014 та 2022 роках.",
        sources: [{ text: "Текст меморандуму (ЗУ)", url: "https://zakon.rada.gov.ua/laws/show/998_158" }]
    },
    {
        id: "ch3",
        category: "Історія",
        title: "03. Голодомор 1932-1933",
        content: "Геноцид українського народу, організований керівництвом ВКП(б) та урядом СРСР шляхом створення штучного масового голоду. Визнаний геноцидом у понад 30 країнах світу.",
        sources: [{ text: "Музей Голодомору", url: "https://holodomormuseum.org.ua/" }]
    },
    {
        id: "ch4",
        category: "Боротьба",
        title: "04. УПА",
        content: "Українська повстанська армія — військово-політична формація, що діяла в Україні протягом 1942–1960 років, борючись за незалежність проти німецьких окупантів та радянського режиму.",
        sources: [{ text: "Енциклопедія історії України", url: "http://resource.history.org.ua/" }]
    },
    {
        id: "ch5",
        category: "Катастрофи",
        title: "05. Чорнобильська катастрофа",
        content: "Техногенна екологічно-гуманітарна катастрофа, спричинена вибухом на четвертому енергоблоці ЧАЕС 26 квітня 1986 року. СРСР намагався приховати масштаби трагедії від світу.",
        sources: [{ text: "Архів СБУ", url: "https://ssu.gov.ua/" }]
    },
    {
        id: "ch6",
        category: "Події",
        title: "06. Революція Гідності",
        content: "Політичні та суспільні зміни в Україні з листопада 2013 до лютого 2014 року, викликані відходом керівництва країни від євроінтеграційного курсу.",
        sources: [{ text: "Музей Майдану", url: "https://www.maidanmuseum.org/" }]
    },
    {
        id: "ch7",
        category: "Окупація",
        title: "07. Анексія Криму",
        content: "Збройна агресія РФ у лютому-березні 2014 року, що призвела до тимчасової окупації півострова та порушення територіальної цілісності України.",
        sources: [{ text: "Резолюція ООН 68/262", url: "https://undocs.org/ru/A/RES/68/262" }]
    },
    {
        id: "ch8",
        category: "Війна",
        title: "08. АТО / ООС",
        content: "Антитерористична операція на сході України, розпочата у 2014 році для протидії російським гібридним військам на Донбасі.",
        sources: [{ text: "Офіційний сайт МОУ", url: "https://www.mil.gov.ua/" }]
    },
    {
        id: "ch9",
        category: "Геноцид",
        title: "09. Трагедія в Бучі",
        content: "Масові вбивства та катування цивільного населення в Бучі під час російської окупації у березні 2022 року. Визнано геноцидом.",
        sources: [{ text: "Звіт Human Rights Watch", url: "https://www.hrw.org/" }]
    },
    {
        id: "ch10",
        category: "Право",
        title: "10. Ордер МКС",
        content: "Міжнародний кримінальний суд у Гаазі видав ордер на арешт Путіна через незаконну депортацію українських дітей до РФ.",
        sources: [{ text: " ICC Release", url: "https://www.icc-cpi.int/" }]
    },
    {
        id: "ch11",
        category: "Озброєння",
        title: "11. Ядерний статус",
        content: "Україна добровільно відмовилася від третього за розміром ядерного арсеналу у світі в обмін на гарантії безпеки за Будапештським меморандумом.",
        sources: []
    },
    {
        id: "ch12",
        category: "Суверенітет",
        title: "12. Акт проголошення незалежності",
        content: "Документ, прийнятий 24 серпня 1991 року, яким Україна була проголошена незалежною демократичною державою.",
        sources: [{ text: "Текст Акту", url: "https://zakon.rada.gov.ua/laws/show/1427-12" }]
    },
    {
        id: "ch13",
        category: "Символіка",
        title: "13. Державний Прапор",
        content: "Синьо-жовтий стяг, затверджений як державний символ. Синій колір символізує небо, жовтий — пшеничні ниви.",
        sources: []
    },
    {
        id: "ch14",
        category: "Символіка",
        title: "14. Державний Герб",
        content: "Тризуб — давній символ князівської держави Володимира Великого. Затверджений як Малий герб України у 1992 році.",
        sources: []
    },
    {
        id: "ch15",
        category: "Символіка",
        title: "15. Державний Гімн",
        content: "Пісня «Ще не вмерла України і слава, і воля» на музику М. Вербицького та вірші П. Чубинського.",
        sources: []
    }
        {
        id: "ch16",
        category: "Культура",
        title: "16. Тарас Шевченко",
        content: "Український поет, художник та мислитель, духовний лідер української нації. Автор збірки «Кобзар».",
        sources: []
    },
    {
        id: "ch17",
        category: "Культура",
        title: "17. Леся Українка",
        content: "Видатна поетеса, драматургиня та громадська діячка. Одна з центральних постатей української літератури.",
        sources: []
    },
    {
        id: "ch18",
        category: "Культура",
        title: "18. Іван Франко",
        content: "Український письменник, поет, публіцист та перекладач. Один із найвидатніших геніїв української думки.",
        sources: []
    },
    {
        id: "ch19",
        category: "Культура",
        title: "19. Розстріляне відродження",
        content: "Духовна-культурна та літературно-мистецька генерація 20-х — 30-х рр. XX ст. в Україні, яка була знищена тоталітарним сталінським режимом.",
        sources: []
    },
    {
        id: "ch20",
        category: "Геополітика",
        title: "20. НАТО",
        content: "Північноатлантичний альянс — міжнародна організація. Україна офіційно закріпила в Конституції курс на членство в НАТО.",
        sources: [{ text: "НАТО-Україна", url: "https://www.nato.int/" }]
    },
    {
        id: "ch21",
        category: "Геополітика",
        title: "21. Європейський Союз",
        content: "Економічний та політичний союз 27 держав. Україна отримала статус кандидата на вступ до ЄС у червні 2022 року.",
        sources: [{ text: "Представництво ЄС", url: "https://www.eeas.europa.eu/" }]
    },
    {
        id: "ch22",
        category: "Війна",
        title: "22. Кіборги (Донецький аеропорт)",
        content: "Захисники Донецького аеропорту, які тримали оборону 242 дні (2014-2015). Символ незламності українського духу.",
        sources: []
    },
    {
        id: "ch23",
        category: "Війна",
        title: "23. Битва за Київ (2022)",
        content: "Успішна оборонна операція ЗСУ на початку повномасштабного вторгнення, що змусила російські війська відступити.",
        sources: []
    },
    {
        id: "ch24",
        category: "Злочини РФ",
        title: "24. Депортація дітей",
        content: "Незаконне вивезення українських дітей на територію РФ, що має ознаки геноциду згідно з міжнародним правом.",
        sources: [{ text: "Діти війни", url: "https://childrenofwar.gov.ua/" }]
    },
    {
        id: "ch25",
        category: "Спротив",
        title: "25. Азовсталь",
        content: "Остання фортеця Маріуполя весною 2022 року. Оборона заводу тривала понад 80 днів у повній облозі.",
        sources: []
    },
    {
        id: "ch26",
        category: "Дипломатія",
        title: "26. Кримська платформа",
        content: "Міжнародний координаційний механізм для повернення питання Криму до порядку денного та деокупації півострова.",
        sources: [{ text: "Офіційний сайт", url: "https://crimea-platform.org/" }]
    },
    {
        id: "ch27",
        category: "Релігія",
        title: "27. Томос про автокефалію",
        content: "Документ, виданий Вселенським патріархом у 2019 році, що надав ПЦУ статус незалежної церкви.",
        sources: []
    },
    {
        id: "ch28",
        category: "Історія",
        title: "28. Запорізька Січ",
        content: "Військово-політична організація українського козацтва. Осередок демократії та боротьби за волю України.",
        sources: []
    },
    {
        id: "ch29",
        category: "Історія",
        title: "29. Українська Центральна Рада",
        content: "Вищий державний орган УНР у 1917-1918 роках. Очолював Михайло Грушевський.",
        sources: []
    },
    {
        id: "ch30",
        category: "Історія",
        title: "30. Четвертий Універсал",
        content: "Документ УЦР, яким 22 січня 1918 року було проголошено повну незалежність УНР.",
        sources: []
    },
    {
        id: "ch31",
        category: "Культура",
        title: "31. Василь Стус",
        content: "Український поет-дисидент, політв'язень, символ нескореності української культури в умовах радянських репресій.",
        sources: []
    },
    {
        id: "ch32",
        category: "Війна",
        title: "32. Збройні Сили України",
        content: "Військове формування, на яке покладається оборона України та захист її територіальної цілісності.",
        sources: [{ text: "Сайт ЗСУ", url: "https://www.zsu.gov.ua/" }]
    },
    {
        id: "ch33",
        category: "Дипломатія",
        title: "33. Формула миру Зеленського",
        content: "План з 10 пунктів для припинення війни та відновлення справедливого миру.",
        sources: []
    },
    {
        id: "ch34",
        category: "Злочини РФ",
        title: "34. Ракетний терор",
        content: "Систематичні атаки РФ на енергетичну та цивільну інфраструктуру України з метою створення катастрофи.",
        sources: []
    },
    {
        id: "ch35",
        category: "Культура",
        title: "35. Щедрик (Carol of the Bells)",
        content: "Всесвітньо відомий твір Миколи Леонтовича. Символ українського культурного впливу на світ.",
        sources: []
    },
    {
        id: "ch36",
        category: "Технології",
        title: "36. Літак «Мрія» Ан-225",
        content: "Найбільший та найпотужніший транспортний літак у світі, знищений російськими окупантами у 2022 році.",
        sources: []
    },
    {
        id: "ch37",
        category: "Суспільство",
        title: "37. Волонтерський рух",
        content: "Унікальне явище, коли мільйони людей об'єдналися для забезпечення армії та допомоги постраждалим.",
        sources: []
    },
    {
        id: "ch38",
        category: "Спротив",
        title: "38. Маріуполь",
        content: "Місто-герой, яке стало символом стійкості захисників України проти російської агресії.",
        sources: []
    }
];
class App {
    constructor() {
        this.data = DATA;
        this.filteredData = [...this.data];
        this.init();
    }

    init() {
        this.renderCategories();
        this.renderContent();
        this.setupEventListeners();
        this.loadTheme();
    }

    renderCategories() {
        const select = document.getElementById('categoryFilter');
        if (!select) return;
        const categories = ['all', ...new Set(this.data.map(item => item.category))];
        select.innerHTML = categories.map(c => 
            `<option value="${c}">${c === 'all' ? 'Всі категорії' : c}</option>`
        ).join('');
    }

    renderContent(query = '') {
        const container = document.getElementById('content-grid');
        const sidebar = document.getElementById('sidebar');
        if (!container || !sidebar) return;
        
        container.innerHTML = '';
        sidebar.innerHTML = '';

        this.filteredData.forEach(item => {
            const section = this.createSectionElement(item, query);
            container.appendChild(section);

            const navLink = document.createElement('a');
            navLink.href = `#${item.id}`;
            navLink.textContent = item.title;
            navLink.onclick = () => {
                document.getElementById('sidebar').classList.remove('active');
                document.getElementById('overlay').classList.remove('active');
            };
            sidebar.appendChild(navLink);
        });
    }

    createSectionElement(item, highlight = '') {
        const el = document.createElement('section');
        el.id = item.id;
        
        let contentHtml = item.content;
        if (highlight) {
            const regex = new RegExp(`(${highlight})`, 'gi');
            contentHtml = contentHtml.replace(regex, `<mark class="highlight">$1</mark>`);
        }

        const sHtml = item.sources && item.sources.length > 0 
            ? `<div class="sources-box" style="margin-top:15px; border-top:1px solid rgba(255,255,255,0.1); padding-top:10px;">
                <strong>Джерела:</strong> ${item.sources.map(s => `<a href="${s.url}" target="_blank" style="color:var(--accent); margin-left:10px;">${s.text}</a>`).join('')}
               </div>`
            : '';

        el.innerHTML = `
            <div class="category" style="color:var(--accent); font-weight:bold; font-size:0.8em;">${item.category.toUpperCase()}</div>
            <h2>${item.title}</h2>
            <p>${contentHtml}</p>
            ${sHtml}
            <div class="footer-tools">
                <button onclick="window.copyToClipboard('${item.id}')" class="copy-btn">📋 Копіювати</button>
            </div>
        `;
        return el;
    }

    handleSearch(query, category) {
        this.filteredData = this.data.filter(item => {
            const matchesCategory = category === 'all' || item.category === category;
            const matchesText = item.title.toLowerCase().includes(query) || 
                                item.content.toLowerCase().includes(query);
            return matchesCategory && matchesText;
        });
        this.renderContent(query);
    }

    setupEventListeners() {
        document.getElementById('searchInput')?.addEventListener('input', (e) => {
            this.handleSearch(e.target.value.toLowerCase(), document.getElementById('categoryFilter').value);
        });

        document.getElementById('categoryFilter')?.addEventListener('change', (e) => {
            this.handleSearch(document.getElementById('searchInput').value.toLowerCase(), e.target.value);
        });

        document.getElementById('themeToggle')?.addEventListener('click', () => {
            const newTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });

        const trigger = document.querySelector('.menu-trigger');
        if (trigger) {
            trigger.onclick = () => {
                document.getElementById('sidebar').classList.toggle('active');
                document.getElementById('overlay').classList.toggle('active');
            };
        }
    }

    loadTheme() {
        const saved = localStorage.getItem('theme') || 'dark';
        document.documentElement.setAttribute('data-theme', saved);
    }
}

window.copyToClipboard = (id) => {
    const el = document.getElementById(id);
    const title = el.querySelector('h2').innerText;
    const body = el.querySelector('p').innerText;
    navigator.clipboard.writeText(`${title}\n\n${body}`).then(() => alert('Текст скопійовано!'));
};

document.addEventListener('DOMContentLoaded', () => new App());
