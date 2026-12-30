/* Vybavio – kroky pre životné situácie. d = do koľkých dní od začiatku (0 = hneď), w = kde, b = čo si zobrať, p = poplatok, l = odkaz na overenie */
const SIT=[
{id:'stah',ic:'🏠',n:'Sťahovanie',s:'Nové bývanie, trvalý pobyt, adresy všade',start:'Dátum sťahovania',steps:[
 {g:'Pred sťahovaním',d:-14,t:'Nahlás odpočet a prepis energií',x:'Dohodni s dodávateľom elektriny a plynu odpočet meračov v starom byte a prepis odberného miesta v novom. Odfoť si stavy meračov v deň odovzdania.',w:'Dodávateľ energií (online alebo zákaznícka linka)',b:'Číslo odberného miesta, stavy meračov',tip:'Pri prepise je dobrá chvíľa porovnať ceny dodávateľov.'},
 {g:'Pred sťahovaním',d:-7,t:'Presťahuj alebo zruš internet a TV',x:'Operátor potrebuje čas na pripojenie na novej adrese. Pri zrušení si pozri výpovednú lehotu a viazanosť.',w:'Operátor'},
 {g:'Pred sťahovaním',d:-7,t:'Objednaj dosielanie pošty',x:'Slovenská pošta ponúka platené dosielanie zásielok na novú adresu na zvolené obdobie.',w:'Pošta alebo posta.sk',l:'https://www.posta.sk'},
 {g:'Po sťahovaní',d:5,t:'Prihlás sa na trvalý pobyt',x:'Na ohlasovni obce alebo mestskej časti, kde je nové bývanie. Z pôvodného pobytu ťa odhlásia automaticky. S občianskym preukazom s čipom sa to dá aj elektronicky cez slovensko.sk.',w:'Obecný alebo mestský úrad (ohlasovňa pobytu)',b:'Občiansky preukaz; ak nie si vlastník, súhlas vlastníka bytu s overeným podpisom',p:'Správny poplatok (niekoľko eur)',l:'https://www.slovensko.sk/sk/zivotne-situacie'},
 {g:'Po sťahovaní',d:8,t:'Oznám novú adresu zdravotnej poisťovni',x:'Zmeny údajov treba poisťovni oznámiť do 8 dní. Väčšinou stačí formulár na webe alebo v appke poisťovne.',w:'Tvoja zdravotná poisťovňa'},
 {g:'Po sťahovaní',d:30,t:'Vymeň občiansky preukaz, ak máš na ňom adresu',x:'Ak je adresa vytlačená na občianskom preukaze, požiadaj o nový. Pri zmene trvalého pobytu sa za nový preukaz neplatí. Pri novších preukazoch je adresa iba v čipe a zmení sa elektronicky.',w:'Oddelenie dokladov polície',b:'Starý občiansky preukaz',p:'Pri zmene pobytu zvyčajne bez poplatku'},
 {g:'Po sťahovaní',d:30,t:'Prihlás sa na poplatok za odpad',x:'Novej obci treba oznámiť vznik povinnosti platiť miestny poplatok za komunálny odpad. Ak máš psa, prihlás ho aj na daň za psa.',w:'Obecný alebo mestský úrad'},
 {g:'Po sťahovaní',d:30,t:'Zmeň adresu v banke, u zamestnávateľa a v poistkách',x:'Banka, zamestnávateľ, poistenie domácnosti a auta, lekár, škola detí, e-shopy a predplatné. Poistku domácnosti často treba presunúť na novú adresu.',w:'Online alebo osobne'},
 {g:'Po sťahovaní',d:30,t:'Over adresu v evidencii vozidiel',x:'Ak máš auto, over na dopravnom inšpektoráte, či treba pri zmene adresy aktualizovať osvedčenie o evidencii.',w:'Dopravný inšpektorát'},
 {g:'Neskôr',d:'31.1.',t:'Podaj priznanie k dani z nehnuteľností',x:'Ak nový byt alebo dom vlastníš, priznanie podávaš obci do 31. januára nasledujúceho roka.',w:'Obecný alebo mestský úrad, aj elektronicky'}
]},
{id:'auto',ic:'🚗',n:'Kúpa ojazdeného auta',s:'Kontrola, zmluva, poistenie, prepis',start:'Dátum kúpy',steps:[
 {g:'Pred kúpou',d:-3,t:'Skontroluj históriu auta',x:'Porovnaj VIN v dokladoch a na aute, pozri históriu technických kontrol a stav kilometrov a servisnú knižku. Pri pochybnostiach daj auto prehliadnuť mechanikovi.',w:'Online a v servise',b:'VIN, osvedčenie o evidencii (časť I a II)'},
 {g:'Pri kúpe',d:0,t:'Spíšte kúpnu zmluvu',x:'Údaje predávajúceho a kupujúceho, VIN, EČV, cena, stav kilometrov, známe vady a dátum. Každý si nechá jeden podpísaný výtlačok.',w:'S predávajúcim',b:'Občianske preukazy oboch, doklady od auta, kľúče'},
 {g:'Pri kúpe',d:0,t:'Uzavri vlastné PZP',x:'Povinné zmluvné poistenie predávajúceho sa prevodom auta končí. Bez platného PZP nesmieš auto ani odviezť.',w:'Poisťovňa alebo online',b:'Údaje o aute a dátum kúpy',tip:'Porovnaj ceny PZP viacerých poisťovní, rozdiely bývajú veľké.'},
 {g:'Po kúpe',d:10,t:'Prepíš auto na dopravnom inšpektoráte',x:'Zmenu držiteľa treba vybaviť bez zbytočného odkladu, zákon na to dáva krátku lehotu. Ísť môžete spolu, alebo stačí splnomocnenie s overeným podpisom.',w:'Ktorýkoľvek dopravný inšpektorát',b:'Občiansky preukaz, kúpna zmluva, osvedčenie o evidencii časť I a II, doklad o PZP, platná technická a emisná kontrola',p:'Poplatok podľa výkonu motora a veku auta'},
 {g:'Po kúpe',d:10,t:'Skontroluj diaľničnú známku',x:'Elektronická známka je viazaná na evidenčné číslo. Ak sa EČV mení, kúp novú známku.',w:'eznamka.sk',l:'https://eznamka.sk'},
 {g:'Neskôr',d:30,t:'Zapíš si termíny STK a emisnej kontroly',x:'Pozri v osvedčení o evidencii, dokedy platí technická a emisná kontrola, a zvaž havarijné poistenie.',w:'Doklady od auta'}
]},
{id:'pred',ic:'🔑',n:'Predaj auta',s:'Zmluva, prepis, zrušenie poistky',start:'Dátum predaja',steps:[
 {g:'Pri predaji',d:0,t:'Spíšte kúpnu zmluvu',x:'Uveď stav kilometrov, známe vady a presný dátum a čas odovzdania, aby bolo jasné, odkedy za auto zodpovedá kupujúci.',w:'S kupujúcim'},
 {g:'Po predaji',d:10,t:'Vybavte prepis',x:'Kým auto nie je prepísané, v evidencii si stále ty. Najistejšie je ísť na dopravný inšpektorát spolu s kupujúcim.',w:'Dopravný inšpektorát',b:'Občiansky preukaz, zmluva, osvedčenie o evidencii časť I a II'},
 {g:'Po predaji',d:10,t:'Oznám predaj poisťovni a zruš PZP',x:'Poisťovni pošli kópiu zmluvy alebo doklad o prepise. Nevyčerpané poistné by ti mali vrátiť.',w:'Tvoja poisťovňa'},
 {g:'Po predaji',d:10,t:'Zruš havarijné poistenie a známku',x:'Ak máš havarijné poistenie, zruš ho tiež. Diaľničná známka ostáva na EČV.',w:'Poisťovňa'}
]},
{id:'dieta',ic:'👶',n:'Narodenie dieťaťa',s:'Rodný list, poistenie, príspevky',start:'Dátum narodenia',steps:[
 {g:'Pred pôrodom',d:-42,t:'Požiadaj o materské',x:'Žiadosť o materské potvrdzuje gynekológ, zvyčajne 6 až 8 týždňov pred termínom pôrodu. Potom ju podáš Sociálnej poisťovni.',w:'Gynekológ a Sociálna poisťovňa',l:'https://www.socpoist.sk'},
 {g:'Pred pôrodom',d:-30,t:'Vyber pediatra',x:'Dohodni sa s detským lekárom vopred, mnohí majú plné kapacity. Po pôrode ho budeš potrebovať do pár dní.',w:'Detský lekár v okolí'},
 {g:'Po pôrode',d:3,t:'Vyzdvihni rodný list',x:'Pôrodnica hlási narodenie matrike. Prvý rodný list je zadarmo a vydá ho matrika podľa miesta narodenia. Trvalý pobyt sa dieťaťu zapíše automaticky.',w:'Matrika podľa miesta narodenia',b:'Občianske preukazy rodičov; ak nie sú manželia, aj určenie otcovstva'},
 {g:'Po pôrode',d:8,t:'Prihlás dieťa do zdravotnej poisťovne',x:'Dieťa je poistené od narodenia, ale treba ho do poisťovne prihlásiť. Veľa poisťovní to umožňuje online alebo priamo v pôrodnici.',w:'Zdravotná poisťovňa',b:'Rodný list'},
 {g:'Po pôrode',d:30,t:'Požiadaj o príspevok pri narodení dieťaťa',x:'Jednorazový príspevok od štátu. Žiadosť sa podáva na úrade práce, sociálnych vecí a rodiny, lehota je niekoľko mesiacov.',w:'Úrad práce, sociálnych vecí a rodiny (aj elektronicky)',b:'Rodný list dieťaťa',l:'https://www.upsvr.gov.sk'},
 {g:'Po pôrode',d:30,t:'Vybav prídavok na dieťa a daňový bonus',x:'Prídavok na dieťa vypláca úrad práce. Daňový bonus si uplatníš u zamestnávateľa novým vyhlásením na zdaňovanie.',w:'Úrad práce a zamestnávateľ'},
 {g:'Po pôrode',d:30,t:'Otcovská dovolenka a materské pre otca',x:'Otec môže poberať materské (otcovské) v prvých týždňoch po pôrode. Žiadosť podáva Sociálnej poisťovni.',w:'Sociálna poisťovňa',l:'https://www.socpoist.sk'},
 {g:'Neskôr',d:180,t:'Naplánuj rodičovský príspevok',x:'Keď sa skončí materské, požiadaj o rodičovský príspevok na úrade práce.',w:'Úrad práce, sociálnych vecí a rodiny'}
]}
];
