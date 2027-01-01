// Catálogo didáctico. Criterio: 193 miembros ONU + 2 Estados observadores.
// Regiones M49, con América unificada y Antártida como sexto continente.
export const SOURCES = {
 un:'https://www.un.org/es/about-us/member-states',
 obs:'https://www.un.org/es/about-us/non-member-states',
 m49:'https://unstats.un.org/unsd/methodology/m49/',
 capitals:'https://unstats.un.org/unsd/geoinfo/geonames/About.htm',
 mae:'https://exteriores.gob.es/es/Comunicacion/Paginas/Ficha.aspx',
 ign:'https://www.ign.es/web/catalogo-cartoteca/resources/html/031459.html',
 curriculum:'https://www.boe.es/eli/es/rd/2022/04/05/243',
 guinea:'https://www.guineaecuatorialpress.com/noticias/decreto_ley_por_el_que_se_declara_la_ciudad_de_la_paz_djibloho_capital_de_la_republica_de_guinea_ecuatorial',
 indonesia:'https://www.exteriores.gob.es/Documents/FichasPais/Indonesia_FICHA%20PAIS.pdf',
 map:'https://www.naturalearthdata.com/'
};
export const CONTINENTS = ['África','América','Asia','Europa','Oceanía','Antártida'];
const groups = {
'África':`
AO|Angola|Luanda
DZ|Argelia|Argel
BJ|Benín|Porto Novo|Capital oficial; Cotonú es sede del gobierno.
BW|Botsuana|Gaborone
BF|Burkina Faso|Uagadugú
BI|Burundi|Gitega|Capital política; Buyumbura es capital económica.
CV|Cabo Verde|Praia
CM|Camerún|Yaundé
TD|Chad|Yamena
KM|Comoras|Moroni
CG|República del Congo|Brazzaville
CD|República Democrática del Congo|Kinsasa
CI|Costa de Marfil|Yamusukro|Capital oficial; Abiyán alberga numerosas instituciones.
DJ|Yibuti|Yibuti
EG|Egipto|El Cairo|El país se extiende también por Asia (Sinaí); se clasifica en África.
ER|Eritrea|Asmara
SZ|Esuatini|Mbabane y Lobamba|Mbabane es sede administrativa; Lobamba, sede real y legislativa.
ET|Etiopía|Adís Abeba
GA|Gabón|Libreville
GM|Gambia|Banjul
GH|Ghana|Acra
GN|Guinea|Conakri
GW|Guinea-Bisáu|Bisáu
GQ|Guinea Ecuatorial|Ciudad de la Paz|Declarada capital por Decreto Ley 1/2026, de 2 de enero; sustituye a Malabo.
KE|Kenia|Nairobi
LS|Lesoto|Maseru
LR|Liberia|Monrovia
LY|Libia|Trípoli
MG|Madagascar|Antananarivo
MW|Malaui|Lilongüe
ML|Malí|Bamako
MA|Marruecos|Rabat
MU|Mauricio|Port Louis
MR|Mauritania|Nuakchot
MZ|Mozambique|Maputo
NA|Namibia|Windhoek
NE|Níger|Niamey
NG|Nigeria|Abuya
CF|República Centroafricana|Bangui
RW|Ruanda|Kigali
ST|Santo Tomé y Príncipe|Santo Tomé
SN|Senegal|Dakar
SC|Seychelles|Victoria
SL|Sierra Leona|Freetown
SO|Somalia|Mogadiscio
ZA|Sudáfrica|Pretoria, Ciudad del Cabo y Bloemfontein|Ejecutiva, legislativa y judicial tradicional, respectivamente.
SD|Sudán|Jartum
SS|Sudán del Sur|Yuba
TZ|Tanzania|Dodoma
TG|Togo|Lomé
TN|Túnez|Túnez
UG|Uganda|Kampala
ZM|Zambia|Lusaka
ZW|Zimbabue|Harare`,
'América':`
AG|Antigua y Barbuda|Saint John's
AR|Argentina|Buenos Aires
BS|Bahamas|Nasáu
BB|Barbados|Bridgetown
BZ|Belice|Belmopán
BO|Bolivia|Sucre|Capital constitucional; La Paz es sede del gobierno.
BR|Brasil|Brasilia
CA|Canadá|Ottawa
CL|Chile|Santiago
CO|Colombia|Bogotá
CR|Costa Rica|San José
CU|Cuba|La Habana
DM|Dominica|Roseau
EC|Ecuador|Quito
SV|El Salvador|San Salvador
US|Estados Unidos|Washington D. C.
GD|Granada|Saint George's
GT|Guatemala|Ciudad de Guatemala
GY|Guyana|Georgetown
HT|Haití|Puerto Príncipe
HN|Honduras|Tegucigalpa
JM|Jamaica|Kingston
MX|México|Ciudad de México
NI|Nicaragua|Managua
PA|Panamá|Ciudad de Panamá
PY|Paraguay|Asunción
PE|Perú|Lima
DO|República Dominicana|Santo Domingo
KN|San Cristóbal y Nieves|Basseterre
LC|Santa Lucía|Castries
VC|San Vicente y las Granadinas|Kingstown
SR|Surinam|Paramaribo
TT|Trinidad y Tobago|Puerto España
UY|Uruguay|Montevideo
VE|Venezuela|Caracas`,
'Asia':`
AF|Afganistán|Kabul
SA|Arabia Saudí|Riad
AM|Armenia|Ereván|Clasificada en Asia occidental según M49.
AZ|Azerbaiyán|Bakú|Clasificado en Asia occidental según M49.
BH|Baréin|Manama
BD|Bangladés|Daca
BT|Bután|Timbu
BN|Brunéi|Bandar Seri Begawan
KH|Camboya|Nom Pen
QA|Catar|Doha
CN|China|Pekín
CY|Chipre|Nicosia|Geográficamente Asia occidental según M49; pertenece a la Unión Europea.
KP|Corea del Norte|Pionyang
KR|Corea del Sur|Seúl
AE|Emiratos Árabes Unidos|Abu Dabi
PH|Filipinas|Manila
GE|Georgia|Tiflis|Clasificada en Asia occidental según M49.
IN|India|Nueva Delhi
ID|Indonesia|Yakarta|Traslado a Nusantara en desarrollo; la ficha española de 2026 sigue indicando Yakarta.
IR|Irán|Teherán
IQ|Irak|Bagdad
IL|Israel|Jerusalén|Capital declarada por Israel; el estatuto de Jerusalén está disputado.
JP|Japón|Tokio
JO|Jordania|Amán
KZ|Kazajistán|Astaná|Transcontinental; M49 lo sitúa en Asia central.
KG|Kirguistán|Biskek
KW|Kuwait|Ciudad de Kuwait
LA|Laos|Vientián
LB|Líbano|Beirut
MY|Malasia|Kuala Lumpur|Putrajaya es el centro administrativo federal.
MV|Maldivas|Malé
MN|Mongolia|Ulán Bator
MM|Myanmar (Birmania)|Naipyidó
NP|Nepal|Katmandú
OM|Omán|Mascate
PK|Pakistán|Islamabad
PS|Palestina|Jerusalén Este|Capital reivindicada; Ramala es sede administrativa. Estado observador no miembro de la ONU.
SG|Singapur|Singapur
SY|Siria|Damasco
LK|Sri Lanka|Sri Jayawardenepura Kotte|Capital legislativa; Colombo sigue siendo sede de importantes instituciones.
TH|Tailandia|Bangkok
TJ|Tayikistán|Dusambé
TL|Timor Oriental|Dili
TM|Turkmenistán|Asjabad
TR|Turquía|Ankara|Transcontinental; clasificada en Asia occidental según M49.
UZ|Uzbekistán|Taskent
VN|Vietnam|Hanói
YE|Yemen|Saná|Capital constitucional; Adén ha servido como sede provisional del gobierno.`,
'Europa':`
AL|Albania|Tirana
DE|Alemania|Berlín
AD|Andorra|Andorra la Vieja
AT|Austria|Viena
BE|Bélgica|Bruselas
BY|Bielorrusia|Minsk
BA|Bosnia y Herzegovina|Sarajevo
BG|Bulgaria|Sofía
CZ|Chequia|Praga
HR|Croacia|Zagreb
DK|Dinamarca|Copenhague
SK|Eslovaquia|Bratislava
SI|Eslovenia|Liubliana
ES|España|Madrid
EE|Estonia|Tallin
FI|Finlandia|Helsinki
FR|Francia|París
GR|Grecia|Atenas
HU|Hungría|Budapest
IE|Irlanda|Dublín
IS|Islandia|Reikiavik
IT|Italia|Roma
LV|Letonia|Riga
LI|Liechtenstein|Vaduz
LT|Lituania|Vilna
LU|Luxemburgo|Luxemburgo
MT|Malta|La Valeta
MD|Moldavia|Chisináu
MC|Mónaco|Mónaco
ME|Montenegro|Podgorica
NO|Noruega|Oslo
NL|Países Bajos|Ámsterdam|La Haya es sede del gobierno.
PL|Polonia|Varsovia
PT|Portugal|Lisboa
GB|Reino Unido|Londres
MK|Macedonia del Norte|Skopie
RO|Rumanía|Bucarest
RU|Rusia|Moscú|Transcontinental; M49 la clasifica en Europa oriental.
SM|San Marino|San Marino
RS|Serbia|Belgrado
SE|Suecia|Estocolmo
CH|Suiza|Berna|Ciudad federal, sede del gobierno; no hay capital de iure expresamente designada.
UA|Ucrania|Kiev (Kyiv)
VA|Ciudad del Vaticano|Ciudad del Vaticano|La Santa Sede tiene condición de Estado observador no miembro de la ONU.`,
'Oceanía':`
AU|Australia|Canberra
FJ|Fiyi|Suva
MH|Islas Marshall|Majuro
SB|Islas Salomón|Honiara
KI|Kiribati|Tarawa Sur
FM|Micronesia|Palikir
NR|Nauru|Yaren (sede de gobierno)|No tiene capital oficialmente designada.
NZ|Nueva Zelanda|Wellington
PW|Palaos|Ngerulmud
PG|Papúa Nueva Guinea|Puerto Moresby
WS|Samoa|Apia
TO|Tonga|Nukualofa
TV|Tuvalu|Funafuti
VU|Vanuatu|Port Vila`,
'Antártida':''
};
export const countries=Object.entries(groups).flatMap(([continent,raw])=>raw.trim().split('\n').filter(Boolean).map(line=>{
 const [code,name,capital,note='']=line.trim().split('|');
 return {code,name,capital,note,continent,flag:String.fromCodePoint(...[...code].map(c=>127397+c.charCodeAt(0))),source:code==='GQ'?SOURCES.guinea:code==='ID'?SOURCES.indonesia:SOURCES.capitals};
}));
export const lookup=Object.fromEntries(countries.map(c=>[c.code,c]));
export const counts=Object.fromEntries(CONTINENTS.map(c=>[c,countries.filter(x=>x.continent===c).length]));
export const SPECIAL_CASES=[
 {name:'Antártida',text:'No contiene Estados soberanos ni capitales nacionales. Las estaciones científicas no son capitales.'},
 {name:'Taiwán',text:'Taipéi es su sede de gobierno. No es Estado miembro ni observador de la ONU; se muestra como caso territorial separado.'},
 {name:'Kosovo',text:'Pristina. Reconocimiento internacional parcial; no forma parte del conjunto de 195 Estados utilizado en los exámenes.'},
 {name:'Sáhara Occidental',text:'Territorio no autónomo según Naciones Unidas, con estatuto pendiente de resolución; no se incluye como Estado del catálogo.'}
];
