function getEmolienty(){
  emolienty = [
//Skwalan, Bio-węglowodory i lekkie roślinne *silikony*
"squalane",
"squalene",
"c11-13 isoalkanes",
"c13-16 isoalkane",
"c9-12 alkanes",
"c13-15 alkane",
"c15-19 alkane",
"c15-19 alkanes",
"coconut alkanes",
"undecane",
"tridecane",
"dodecane",
//Sterole roślinne
"phytosterol", 
"phytosterols", 
"sterols", 
"beta-sitosterol", 
"glycine soja sterols",
"glycine soja (soybean) sterols",
"unsaponifiables",
"olea europaea oil unsaponifiables",
"olea europaea (olive) oil unsaponifiables",
"hydrogenated olive oil unsaponifiables",
"hydrogenated olive oil decyl esters",
"phytosteryl macadamiate",
//Kwas linolowy, linolenowy, oleinowy i inne związki tłuszczowe
//Nowoczesne estry z zielonej chemii
"coco-caprylate/caprate", 
"coco-caprylate",
"caprylic/capric triglyceride",
"caprylyl caprylate/caprate", 
"ethyl macadamiate",
"decyl cocoate",
"decyl oleate",
"dicaprylyl carbonate",
"dicaprylyl ether",
"diheptyl succinate",
"caprylic/capric/succinic triglyceride",
"capryloyl glycerin/sebacic acid copolymer",
"dilinoleic acid/propanediol copolymer",
"ethyl oleate",
"isoamyl cocoate",
"isoamyl laurate",
"lauryl lactate",
"myristyl lactate",
"oleyl alcohol",
"olive glycerides",
"tricaprylin",
"tripelargonin",
// kwasy tluszczowe
"arachidic acid",
"isostearic acid",
"linoleic acid",
"linolenic acid",
"oleic acid",
//Lecytyna
"lecithin", "phospholipids",
//Witamina E
"tocopherol", "tocotrienols",
//estry olejow
"apricot kernel oil polyglyceryl-4 esters",
"jojoba oil/macadamia seed oil esters",
"jojoba esters / helianthus annuus seed wax / acacia decurrens flower wax / polyglycerin-3",
"moringa oil/hydrogenated moringa oil esters",
"shea butter ethyl esters",
"silybum marianum ethyl ester",
"silybum marianum ethyl esters",
"sunflower seed oil polyglyceryl-4 esters",
"hydrogenated sunflower seed oil glyceryl esters",
"hydrogenated sunflower seed oil polyglyceryl-3 esters",
"argan oil polyglyceryl-6 esters",
"olive oil decyl esters",
"olive oil polyglyceryl-4 esters",
"polyglyceryl-4 pelargonate",
"polyglyceryl-6 oleate",
"polyglyceryl-2 tetraisostearate",
"polyglyceryl-2 triisostearate",
"polyglyceryl-3 diisostearate",
"hydroxystearic/linolenic/oleic polyglycerides",
"glyceryl arachidonate",
"glyceryl caprylate/caprate",
"glyceryl dioleate",
"glyceryl laurate",
"glyceryl monostearate",
"glyceryl stearates",
"glyceryl stearate", 
"glyceryl undecylenate", 
"sorbitan isostearate",
"sorbitan stearate", 
"sorbityl laurate", 
"brassica campestris/aleurites fordi oil copolymer",
"hydrogenated farnesene",
"heptyl undecylenate",
"octyldodecyl myristate",
"octyldodecyl oleate",
"triheptanoin"
];
  return emolienty;
}

function getEmolienty2(){
  emolienty2 = [
//inne
"raspberry seed oil/tocopheryl succinate aminopropanediol esters",
"tocopheryl acetate",
"diisopropyl sebacate",
"dipentaerythrityl hexacaprylate/hexacaprate",
"ethyl linoleate",
"ethylhexyl cocoate",
"ethylhexyl hydroxystearate",
"ethylhexyl pelargoniate",
"ethylhexyl pelargonate",
"hydrogenated ethylhexyl olivate",
"hydrolyzed silk",
"pentaerythrityl tetraethylhexanoate",
"phenoxyethyl caprylate",
"propylheptyl caprylate",
"tridecyl trimellitate",
"cetearyl ethylhexanoate",
"cetyl ethylhexanoate",
"ethylhexyl palmitate",
"ethylhexyl stearate", 
"neopentyl glycol dicaprylate/dicaprate",
"glycol stearate",
//Cholesterol
"cholesterol",
"c10-30 cholesterol/lanosterol esters",
//Lanolina (INCI: 
"lanolin",
];
  return emolienty2;
}

/* ----- okluzja ----- */

function getOkluzja(){
  okluzja = [
//Masło shea 
"vitellaria paradoxa", 
"butyrospermum parkii",
"butyrospermum parkii (shea) butter",
"butyrospermum parkii (shea) butter unsaponifiables",
"butyrospermum parkii butter unsaponifiables",
"butyrospermum parkii butter",
"butyrospermum parkii (shea butter)",
"butyrospermum parkii butter / shea butter",
//kakaowe 
"theobroma cacao",
"theobroma cacao (cocoa) seed butter",
"theobroma cacao seed butter",
//cupuacu 
"Theobroma Grandiflorum",
"theobroma grandiflorum seed butter",
//oraz inne, gęste i twarde masła roślinne
"astrocaryum murumuru seed butter",
"garcinia indica (kokum) seed butter",
"mangifera incisa seed butter",
"mangifera indica (mango) seed butter",
"mangifera indica seed butter",
"platonia insignis (bacuri) seed butter",
"platonia insignis seed butter",
"shorea stenoptera seed butter",
//Wosk pszczeli (INCI: 
"cera alba (beeswax)",
"cera alba",
//Woski roślinne (INCI: 
"acacia decurrens flower wax",
"euphorbia cerifera wax", 
"citrus aurantium dulcis (orange) peel wax",
"copernicia cerifera (carnauba) wax",
"copernicia cerifera cera",
"copernicia cerifera wax",
"euphorbia cerifera (candelilla) cera",
"euphorbia cerifera (candelilla) wax",
"candelilla cera",
"euphorbia cerifera cera",
"helianthus annuus (sunflower) seed wax",
"helianthus annuus seed wax",
"helianthus annuus seed oil unsaponifiables/sunflower seed oil unsaponifiables",
"rhus verniciflua peel cera",
"simmondsia chinensis (jojoba) oil",
"simmondsia chinensis (jojoba) seed oil",
"simmondsia chinensis seed oil",
"hydrogenated jojoba oil",
"simmondsia chinensis seed oil / jojoba seed oil",
"crambe abyssinica seed oil",
//alkohole tluszczowe
"cetearyl alcohol",
"cetyl alcohol",
"c12-16 alcohols", 
"c14-22 alcohols",
//trojglicerydy
"c10-18 triglycerides",
"cocoglycerides",
"diisostearyl malate",
//
"hydrogenated avocado oil",
"hydrogenated coco-glycerides",
"hydrogenated olive oil",
"hydrogenated olive oil stearyl esters",
"hydrogenated castor oil",
"hydrogenated castor oil behenyl esters",
"hydrogenated castor oil/sebacic acid copolymer",
"hydrogenated palm oil",
"hydrogenated rapeseed oil",
"hydrogenated soy vegetable oil",
"hydrogenated soybean oil",
"hydrogenated vegetable oil",
"trihydroxystearin",
//inne
"cetyl esters",
"cetyl palmitate",
"cetyl ricinoleate",
"diisostearoyl polyglyceryl-3 dimer dilinoleate",
"glyceryl behenate",
"glyceryl caprylate",
"glyceryl oleate",
"stearic acid",
"lauryl laurate",
"oryza sativa (rice) bran wax",
"rhus verniciflua peel wax",
"glyceryl rosinate",
"polyglyceryl-2 isostearate/dimer dilinoleate copolymer",
"bis-behenyl/isostearyl/phytosteryl dimer dilinoleyl dimer dilinoleate",
"sclerocarya birrea seed butter",
"caprylic/capric/myristic/stearic triglyceride",
"dimer dilinoleyl dimer dilinoleate",
"castor isostearate succinate",
"myristyl alcohol",
"hydrogenated coconut acid"
];
  return okluzja;
}

// ------   --------   --------   -------




/*
1. Oleje eteryczne i aromatyczne (Alert alergenowy / zapachowy)
Składniki lotne, silnie skoncentrowane — w kosmetykach odpowiadają za zapach, działanie antyseptyczne lub pobudzające mikrokrążenie, ale niosą najwyższe ryzyko podrażnień i alergii kontaktowej (wymagają niskich stężeń).
*/

let oleje1 = [
"aniba rosodora (rosewood) wood oil",
"anthemis nobilis flower oil",
"anthemis nobilis (chamomile) flower oil",
"artemisia vulgaris oil",
"backhousia citriodora leaf oil",
"boswellia carterii oil",
"boswellia carteri (frankincense) gum oil",
"cananga odorata flower oil",
"cananga odorata (ylang) flower oil",
"cananga odorata (ylang ylang) flower oil",
"carum petroselinum seed oil",
"cinnamomum zeylanicum bark oil",
"cinnamomum zeylanicum leaf oil",
"cistus ladaniferus oil",
"citrus aurantifolia (lime) oil",
"citrus aurantifolia peel oil",
"citrus aurantium amara (bitter orange) peel oil",
"citrus aurantium amara (bitter orange) leaf oil",
"citrus aurantium bergamia (bergamot) fruit oil",
"citrus auranitum bergamia fruit oil",
"citrus aurantium bergamia (bergamot) peel oil",
"citrus aurantium bergamia fruit oil",
"citrus aurantium bergamia peel oil",
"citrus aurantium dulcis oil",
"citrus aurantium dulcis (orange) oil",
"citrus aurantium dulcis (orange) peel oil",
"citrus aurantium dulcis (orange) peel oil expressed",
"citrus aurantium peel oil",
"citrus grandis (grapefruit) peel oil",
"citrus junos peel oil",
"citrus limon (lemon) peel oil",
"citrus limon peel oil",
"citrus medica limonum (lemon) fruit oil",
"citrus nobilis (mandarin orange) peel oil",
"citrus nobilis (mandarin orange) oil",
"citrus nobilis peel oil expressed",
"citrus tangerina (tangerine) peel oil",
"cupressus sempervirens leaf/nut/stem oil",
"cymbopogon citratus leaf oil",
"cymbopogon martini oil",
"cymbopogon nardus (citronella) oil",
"dalbergia sissoo wood oil",
"damask rose flower oil",
"eucalyptus globulus leaf oil",
"eucalyptus globulus (eucalyptus) leaf oil",
"eucalyptus globulus oil",
"helichrysum gymnocephalum oil",
"illicum verum oil",
"jasminum officinale oil",
"juniperus communis (juniper) fruit oil",
"juniperus oxycedrus wood oil",
"juniperus virginiana oil",
"lavandula angustifolia (lavender) flower oil",
"lavandula angustifolia (lavender) oil",
"lavandula angustifolia oil",
"lavandula hybrida oil",
"leptospermum scoparium branch/leaf oil",
"litsea cubeba fruit oil",
"melaleuca alternifolia (tea tree) leaf oil",
"melaleuca alternifolia leaf oil",
"melaleuca leucadendron cajuputi (cajuput) oil",
"mentha arvensis leaf oil",
"mentha piperita (peppermint) leaf oil",
"mentha piperita (peppermint) oil",
"mentha piperita oil",
"pelargonium graveolens (geranium) flower oil",
"pelargonium graveolens (geranium) oil",
"pelargonium graveolens flower oil",
"petroselinum crispum (parsley) leaf oil",
"pinus sylvestris (pine) leaf oil",
"pogostemon cablin (patchouli) oil",
"pogostemon cablin oil",
"rosa damascena flower oil",
"rosa damascena oil",
"rose flower oil",
"rose oil",
"rosmarinus officinalis oil",
"rosmarinus officinalis (rosemary) leaf oil",
"salvia officinalis (sage) oil",
"santalum album (sandalwood) oil",
"santalum album oil",
"vanilla planifolia fruit oil"
];

/*
2. Oleje lekkie i schnące (Cera tłusta, mieszana, trądzikowa / Włosy niskoporowate)
Bogate w wielonienasycone kwasy tłuszczowe (linolowy, alfa- i gamma-linolenowy). Szybko się wchłaniają, regulują sebum, nie zapychają porów i nie obciążają cienkich włosów.
*/

let oleje2 = [
"aleurites moluccana seed oil",
"aleurites moluccanus (kukui) seed oil",
"aleurites moluccanus seed oil",
"amaranthus cruentus seed oil",
"amaranthus caudatus seed oil",
"borago officinalis seed oil",
"borago officinalis (borage) seed oil",
"brassica oleracea italica seed oil",
"brassica oleracea italica (broccoli) seed oil",
"cannabis sativa (hemp) seed oil",
"cannabis sativa oil",
"cannabis sativa seed oil",
"carthamus tinctorius seed oil",
"carthamus tinctorius (safflower) seed oil",
"citrullus lanatus seed oil",
"citrullus lanatus (aquamelon) seed oil",
"corylus avellana (hazel) seed oil",
"corylus avellana (hazelnut) seed oil",
"echium plantagineum seed oil",
"ficus carica seed oil",
"fragaria ananassa seed oil",
"fragaria ananassa (strawberry) seed oil",
"gossypium herbaceum (cotton) seed oil",
"gossypium herbaceum seed oil",
"hylocereus undatus (dragonfruit) seed oil",
"juglans regia seed oil",
"luffa cylindrica seed oil",
"nigella sativa seed oil (black cumin seed oil)",
"nigella sativa (black cumin) seed oil",
"nigella sativa seed oil",
"oenothera biennis (evening primrose) seed oil",
"oenothera biennis oil",
"oenothera biennis seed oil",
"oeonthera biennis seed oil",
"oenothera biennis (evening primrose) oil",
"opuntia ficus-indica seed oil",
"opuntia ficus-indica (prickly pear) seed oil",
"passiflora edulis seed oil",
"passiflora edulis (passion flower) seed oil",
"passiflora edulis (passion fruit) seed oil",
"passiflora incarnata seed oil",
"perilla ocymoides seed oil",
"plukenetia volubilis seed oil",
"plukenetia volubilis (sacha inchi) seed oil",
"punica granatum (pomegranate) seed oil",
"pyrus malus (apple) seed oil",
"ribes nigrum (black currant) seed oil",
"ribes nigrum (blackcurrant) seed oil",
"ribes nigrum seed oil",
"rosa canina (fruit) oil",
"rosa canina (rosa canina) fruit oil",
"rosa canina fruit oil",
"rosa canina (rosehip) fruit oil",
"rosa canina seed oil",
"rosa moschata seed oil",
"rosa mosqueta (rosehip) oil",
"rosa rubiginosa (rosehip) seed oil",
"rubus fruticosus seed oil",
"rubus idaeus (raspberry) seed oil",
"rubus idaeus seed oil",
"salvia hispanica seed oil",
"salvia hispanica (chia) seed oil",
"silybum marianum seed oil",
"sisymbrium irio seed oil",
"solanum lycopersicum (tomato) seed oil",
"vaccinium corymbosum (blueberry) seed oil",
"vaccinium macrocarpon seed oil",
"vaccinium macrocarpon (cranberry) seed oil",
"vitis vinifera (grape) seed oil",
"vitis vinifera seed oil"
];

/*3. Oleje średnie i bazowe (Uniwersalne / Cera normalna i mieszana / Włosy średnioporowate)
Zbalansowane oleje bogate w kwas oleinowy i linolowy, fitosterole oraz tokoferole. Stanowią stabilną bazę formulacji, zmiękczają i wygładzają bez skrajnego efektu okluzji.*/

let oleje3 = [
"adansonia digitata seed oil",
"adansonia digitata (baobab) oil",
"apricot kernel oil",
"arachis hypogaea oil",
"argania spinosa kernel oil",
"argania spinosa seed oil",
"argania spinosa oil",
"avena sativa (oat) kernel oil",
"avena sativa kernel oil",
"avena sativa kernel (oat) oil",
"brassica alba oil",
"brassica campestris seed oil",
"brassica campestris (rapeseed) seed oil",
"camellia japonica seed oil",
"camellia oleifera seed oil",
"camellia seed oil",
"camellia oleifera (camellia) seed oil",
"camellia oleifera (green tea) seed oil",
"camellia sinensis seed oil",
"canola (canola) oil",
"canola oil",
"caryodendron orinocense (kahai) seed oil",
"caryodendron orinocense seed oil",
"chaenomeles japonica seed oil",
"coffea arabica seed oil",
"coffea arabica (coffee) seed oil",
"cucurbita pepo seed oil",
"cucurbita pepo (pumpkin) seed oil",
"drumstick seed oil",
"glycine soja (soybean) oil",
"glycine soja oil",
"helianthus annuus (sunflower) seed oil",
"helianthus annuus (sunflower) oil",
"helianthus annuus (sunflower) hybrid oil",
"helianthus annuus seed oil",
"helianthus annuus hybrid oil",
"heliantus annus (sunflower) seed oil",
"limnanthes alba seed oil",
"limnanthes alba (meadowfoam) seed oil",
"lupinus albus seed oil",
"moringa oleifera seed oil",
"olus (vegetable) oil",
"olus oil",
"oryza sativa (rice) bran oil",
"oryza sativa bran oil",
"oryza sativa seed oil",
"prunus amygdalus dulcis (sweet almond) oil",
"prunus amygdalus dulcis oil",
"prunus armeniaca (apricot) kernel oil",
"prunus armeniaca kernel oil",
"prunus avium seed oil",
"prunus cerasus (sour cherry) kernel oil",
"prunus cerasus (bitter cherry) seed oil",
"prunus domestica seed oil",
"prunus persica (peach) kernel oil",
"prunus persica kernel oil",
"sesamum indicum seed oil",
"sesamum indicum (sesame) seed oil",
"vegetable oil"
];

/*4. Oleje odżywcze, okluzyjne i masła (Cera sucha, dojrzała / Włosy wysokoporowate, zniszczone)
Bogate w nasycone kwasy tłuszczowe (laurynowy, palmitynowy, stearynowy), kwas oleinowy lub rycynolowy. Tworzą silną barierę ochronną zapobiegającą ucieczce wody (TEWL), natłuszczają i wygładzają.*/

let oleje4 = [
"astrocaryum vulgare kernel oil",
"bertholletia excels seed oil",
"bertholletia excelsa (brazil nut) seed oil",
"bertholletia excelsa (brazil) nut oil",
"castor oil",
"cocos nucifera (coconut) oil",
"cocos nucifera oil",
"elaeis guineensis oil",
"elaeis guineensis (palm) oil",
"elaeis guineensis (palm) kernel oil",
"linum usitatissimum seed oil",
"linum usitatissimum (linseed) seed oil",
"macadamia integrifolia seed oil",
"macadamia ternifolia seed oil",
"olea europaea (olive) fruit oil",
"olea europaea fruit oil",
"olea europaea husk oil",
"olea europaea (olive) husk oil",
"olea europea (olive) fruit oil",
"orbignya oleifera (babassu) seed oil",
"orbignya oleifera seed oil",
"persea gratissima (avocado) oil",
"persea gratissima oil",
"ricinus communis (castor) seed oil",
"ricinus communis seed oil",
"sclerocarya birrea (marula) seed oil",
"sclerocarya birrea seed oil",
"triticum vulgare germ oil"
];

/*
5. Oleje specjalistyczne i aktywne (Antyoksydacyjne, regenerujące, bio-retinol)
Oleje stosowane w niższych stężeniach jako składniki aktywne — bogate w karotenoidy (nadają pomarańczowy kolor), polifenole, bakuchiol, kwas kalofillowy czy związki o działaniu przeciwzapalnym i łagodzącym.
*/

let oleje5 = [
"bixa orellana seed oil", // Annatto - karotenoidy, ochrona UV/antyoksydant
"calophyllum inophyllum seed oil", // Tamanu - silna regeneracja, blizny, trądzik
"carapa guaianensis seed oil (andiroba oil)", // Andiroba - kojący, przeciwzapalny
"carapa guaianensis seed oil",
"daucus carota sativa (carrot) seed oil", // Nasiona marchwi - beta-karoten, regeneracja
"daucus carota sativa seed oil",
"euterpe oleracea fruit oil (açai fruit oil)", // Acai - silne polifenole
"hippophae rhamnoides (sea buckthorn) fruit oil", // Rokitnik - kwas palmitooleinowy (omega-7) i karotenoidy
"hippophae rhamnoides fruit oil",
"hippophae rhamnoides fruit oil (seabuckthorn oil)",
"hippophae rhamnoides fruit (seabuckthorn) oil",
"hippophae rhamnoides oil",
"hippophae rhamnoides (sea buckthorn) oil",
"hippophae rhamnoides seed oil",
"hippophae rhamnoides (sea buckthorn) fruit/seed oil",
"mauritia flexuosa fruit oil", // Buriti - bogate źródło beta-karotenu
"mauritia flexuosa (buriti) fruit oil",
"pongamia glabra seed oil", // Karanja - naturalny booster ochrony UV i antyoksydant
"psoralea corylifolia (bakuchi) seed oil", // Bakuchi - roślinna alternatywa retinolu
"symphytum officinale leaf oil", // Żywokost - łagodzenie i regeneracja
"oxidized corn oil", //Aktywny lipid łagodzący (nie olej do włosów na długość). Działanie: Silnie kojące, przeciwświądowe, odbudowujące barierę.
"ozonized olive oil" //Aktywny lipid antyseptyczny / trychologiczny. Typowe uzycie: Skóra głowy z łupieżem, ŁZS, stany zapalne, trądzik
];



function getOils(){
let oils = [...oleje1, ...oleje2, ...oleje3, ...oleje4, ...oleje5];
return oils;
}

function getOleje1(){
  return oleje1;
}      

function getOleje2(){
  return oleje2;
}       

function getOleje3(){
  return oleje3;
}     

function getOleje4(){
  return oleje4;
}       

function getOleje5(){
  return oleje5;
}       

function getOilsAzs(){
let oils = [
];
return oils;
}      

let oleje = [
["Olej z nasion arnoty właściwej (annato)", "bixa orellana seed oil", "Naturalny olej roślinny bogaty w karotenoidy; działa jak silny antyoksydant, chroni skórę przed stresem oksydacyjnym i fotostarzeniem, koi podrażnienia, wspiera barierę naskórkową oraz nadaje cerze ciepły, promienny koloryt."],
["Olej z nasion tamanu", "calophyllum inophyllum seed oil", "Cenny olej bogaty w kwasy tłuszczowe i polifenole; intensywnie wspiera regenerację naskórka, działa przeciwzapalnie i łagodząco na skórę problematyczną oraz trądzikową, pomaga zmniejszać widoczność blizn i przebarwień oraz chroni przed utratą wilgoci."],
["Olej z nasion andiroby", "carapa guaianensis seed oil, carapa guaianensis seed oil (andiroba oil)", "Naturalny olej roślinny bogaty w kwasy tłuszczowe; wykazuje silne właściwości łagodzące i przeciwzapalne, wspomaga regenerację podrażnionej skóry, zmiękcza naskórek oraz pomaga utrzymać prawidłowy poziom nawilżenia."],
["Olej z nasion marchwi zwyczajnej", "daucus carota sativa seed oil, daucus carota sativa (carrot) seed oil", "Aromatyczny olej roślinny bogaty w karotenoidy i tokoferole; chroni skórę przed działaniem wolnych rodników i czynników środowiskowych, wspiera odnowę naskórka, poprawia elastyczność i nadaje cerze świeży, zdrowy wygląd."],
["Olej z owoców acai", "euterpe oleracea fruit oil, euterpe oleracea fruit oil (açai fruit oil)", "Lekki olej owocowy bogaty w polifenole, antocyjany i nienasycone kwasy tłuszczowe (omega-6 i omega-9); działa silnie antyoksydacyjnie, chroni przed przedwczesnym starzeniem, zmiękcza skórę, poprawia jej gładkość oraz wspiera naturalną barierę ochronną."],
["Olej z owoców rokitnika zwyczajnego", "hippophae rhamnoides fruit oil, hippophae rhamnoides (sea buckthorn) fruit oil, hippophae rhamnoides fruit oil (seabuckthorn oil), hippophae rhamnoides fruit (seabuckthorn) oil", "Intensywnie pomarańczowy olej bogaty w karotenoidy, witaminę C i rzadki kwas palmoleinowy (omega-7); silnie wspiera regenerację i odbudowę naskórka, łagodzi podrażnienia i zaczerwienienia, chroni przed stresem oksydacyjnym oraz poprawia elastyczność i miękkość skóry."],
["Olej z rokitnika zwyczajnego", "hippophae rhamnoides oil, hippophae rhamnoides (sea buckthorn) oil, hippophae rhamnoides (sea buckthorn) fruit/seed oil", "Naturalny olej pozyskiwany z rokitnika, bogaty w karotenoidy, tokoferole i kwasy tłuszczowe; działa odżywczo, regenerująco i antyoksydacyjnie, koi skórę narażoną na czynniki zewnętrzne, wygładza naskórek oraz wspiera jego barierę ochronną."],
["Olej z nasion rokitnika zwyczajnego", "hippophae rhamnoides seed oil", "Lekki olej tłoczony z nasion rokitnika o wysokim udziale wielonienasyconych kwasów tłuszczowych (omega-3 i omega-6) oraz witaminy E; wspomaga regenerację bariery naskórkowej, działa antyoksydacyjnie, zmiękcza skórę i pomaga utrzymać jej prawidłowe nawilżenie."],
["Olej z owoców buriti", "mauritia flexuosa fruit oil, mauritia flexuosa (buriti) fruit oil", "Naturalny olej bogaty w prowitaminę A (beta-karoten) i kwasy tłuszczowe; zapewnia silną ochronę antyoksydacyjną przed fotostarzeniem, intensywnie odżywia i wygładza suchą skórę, wspiera jej elastyczność oraz dodaje zdrowego, promiennego blasku."],
["Olej z nasion pongamii (karanji)", "pongamia glabra seed oil", "Roślinny olej bogaty w kwasy tłuszczowe oraz flawonoidy (m.in. pongamol i karanjinę); wykazuje działanie antyoksydacyjne i łagodzące, wspiera ochronę skóry przed stresem oksydacyjnym, zmiękcza naskórek oraz pomaga utrzymać jego komfort i gładkość."],
["Olej z nasion babchi (bakuchi)", "psoralea corylifolia seed oil, psoralea corylifolia (bakuchi) seed oil", "Naturalny olej roślinny ceniony jako roślinna alternatywa dla retinolu (źródło bakuchiolu i nienasyconych kwasów tłuszczowych); wygładza strukturę skóry, poprawia jej jędrność i elastyczność, pomaga wyrównywać koloryt oraz działa antyoksydacyjnie bez typowego dla klasycznych retinoidów podrażnienia."],
["Olej z liści żywokostu lekarskiego", "symphytum officinale leaf oil", "Macerat lub olej z liści żywokostu bogaty w alantoinę i związki łagodzące; koi podrażnienia i zaczerwienienia, wspiera regenerację i wygładzenie suchego lub szorstkiego naskórka oraz poprawia komfort skóry."],
["Utleniony olej kukurydziany", "oxidized corn oil", "Pomaga ograniczać przeznaskórkową utratę wody (TEWL). Wykazuje silnie działanie kojące, przeciwświądowe, odbudowujące barierę."],
["Ozonowana oliwa z oliwek", "ozonized olive oil", "Wykazuje silne działanie oczyszczające, odświeżające i wspierające pielęgnację skóry problematycznej lub wymagającej intensywnej regeneracji. Typowe uzycie: Skóra głowy z łupieżem, ŁZS, stany zapalne, trądzik."]
];

function getOleje(){
  return oleje;
}          
