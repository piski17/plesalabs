// Typy zmlúv: vzor textu a rady. Fakty sú zámerne opatrné, používateľ si ich má overiť v zmluve.
const TYP = {
  tel: {n:'Mobil, internet, TV', e:'📱',
    zm:'zmluvy o poskytovaní verejných elektronických komunikačných služieb', za:'zmluvu o poskytovaní verejných elektronických komunikačných služieb',
    id:'Číslo zmluvy alebo zákaznícke číslo', id2:'Telefónne číslo (ak ide o mobil)',
    tip:['Pri zmluve na dobu neurčitú býva výpovedná lehota najviac 30 dní.','Ak máš viazanosť, za predčasné ukončenie môžeš doplatiť zľavu alebo poplatok. Termín viazanosti nájdeš na faktúre alebo v samoobsluhe.','Ak chceš číslo preniesť k inému operátorovi, výpoveď neposielaj. Prenos vybaví nový operátor.']},
  ene: {n:'Elektrina a plyn', e:'⚡',
    zm:'zmluvy o združenej dodávke', za:'zmluvu o združenej dodávke',
    id:'Číslo zmluvy alebo zákaznícke číslo', id2:'EIC kód odberného miesta (nájdeš na faktúre)',
    tip:['Ak len meníš dodávateľa, výpoveď väčšinou vybaví nový dodávateľ za teba. Pošli ju sám, iba ak sa sťahuješ alebo odber úplne rušíš.','Pri sťahovaní uveď v poznámke stav elektromera alebo plynomera a dátum odovzdania.']},
  poi: {n:'Poistenie', e:'🛡️',
    zm:'poistnej zmluvy', za:'poistnú zmluvu',
    id:'Číslo poistnej zmluvy', id2:'',
    tip:['Poistku na dobu neurčitú môžeš vypovedať ku koncu poistného obdobia (výročiu). Výpoveď musí poisťovni prísť aspoň 6 týždňov vopred.','Do 2 mesiacov od uzavretia môžeš zmluvu vypovedať s 8-dňovou lehotou.','Pri PZP pri predaji auta výpoveď netreba, zmluva zaniká zmenou vlastníka. Poisťovni to len oznám.']},
  fit: {n:'Fitko, kluby, predplatné', e:'🏋️',
    zm:'zmluvy o členstve', za:'zmluvu o členstve',
    id:'Číslo zmluvy alebo členskej karty', id2:'',
    tip:['Výpovednú lehotu nájdeš v zmluve alebo vo všeobecných podmienkach. Býva 1 až 3 mesiace.','Pri ročnom členstve sa dá často vypovedať iba k jeho koncu.']},
  ina: {n:'Iná zmluva', e:'📄',
    zm:'zmluvy', za:'zmluvu',
    id:'Číslo zmluvy', id2:'',
    tip:['Pozri do zmluvy, akú má výpovednú lehotu a či musí byť výpoveď poslaná doporučene.']}
};

// Firmy: sídla spoločností. Adresa je predvyplnená, používateľ ju môže upraviť.
const FIRMY = [
  {n:'Orange Slovensko, a.s.', k:'orange', t:'tel', a:'Metodova 8\n821 08 Bratislava'},
  {n:'Slovak Telekom, a.s.', k:'telekom magenta', t:'tel', a:'Bajkalská 28\n817 62 Bratislava'},
  {n:'O2 Slovakia, s.r.o.', k:'o2', t:'tel', a:'Einsteinova 24\n851 01 Bratislava'},
  {n:'SWAN, a.s. (4ka)', k:'4ka swan', t:'tel', a:'Landererova 12\n811 09 Bratislava'},
  {n:'UPC / Vodafone? (iný operátor)', k:'', t:'tel', a:'', skip:true},
  {n:'Slovanet, a.s.', k:'slovanet', t:'tel', a:'Záhradnícka 151\n821 08 Bratislava'},
  {n:'Antik Telecom, s.r.o.', k:'antik', t:'tel', a:'Čárskeho 10\n040 01 Košice'},
  {n:'ZSE Energia, a.s.', k:'zse', t:'ene', a:'Čulenova 6\n816 47 Bratislava'},
  {n:'Slovenský plynárenský priemysel, a.s. (SPP)', k:'spp plyn', t:'ene', a:'Mlynské nivy 44/a\n825 11 Bratislava'},
  {n:'Stredoslovenská energetika, a.s. (SSE)', k:'sse', t:'ene', a:'Pri Rajčianke 8591/4B\n010 47 Žilina'},
  {n:'Východoslovenská energetika a.s. (VSE)', k:'vse', t:'ene', a:'Mlynská 31\n042 91 Košice'},
  {n:'Allianz – Slovenská poisťovňa, a.s.', k:'allianz', t:'poi', a:'Dostojevského rad 4\n815 74 Bratislava'},
  {n:'Generali Poisťovňa, a. s.', k:'generali', t:'poi', a:'Lamačská cesta 3/A\n841 04 Bratislava'},
  {n:'KOOPERATIVA poisťovňa, a.s.', k:'kooperativa', t:'poi', a:'Štefanovičova 4\n816 23 Bratislava'},
  {n:'UNIQA pojišťovna, a.s., pobočka poisťovne z iného členského štátu', k:'uniqa', t:'poi', a:'Krasovského 15\n851 01 Bratislava'},
  {n:'ČSOB Poisťovňa, a.s.', k:'csob', t:'poi', a:'Žižkova 11\n811 02 Bratislava'},
  {n:'Union poisťovňa, a.s.', k:'union', t:'poi', a:'Karadžičova 10\n813 60 Bratislava'},
  {n:'Wüstenrot poisťovňa, a.s.', k:'wustenrot', t:'poi', a:'Karadžičova 17\n825 22 Bratislava'},
  {n:'NN Životná poisťovňa, a.s.', k:'nn', t:'poi', a:'Jesenského 4/C\n811 02 Bratislava'}
].filter(f => !f.skip);
