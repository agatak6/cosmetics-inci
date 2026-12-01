// --------- kompleksy -------
let ekstrakty_complex = [
["Melavoid", "boerhavia diffusa root extract, propanediol, aqua", ""],
["Kerascalp", "propanediol, glycerin, phyllanthus emblica (amla) fruit extract", "KERASCALP™, pozyskiwany z Amli, naturalnego adaptogenu, który stymuluje skórę głowy oraz wpływa na wzrost włosów, zwiększając ich ilość o 49% w 150 dni*. Chroni komórki mieszka włosowego odpowiadające za siłę i kolor włosa, przez co redukuje i zapobiega przedwczesnemu siwieniu włosów. Dzięki niemu włosy stają się grubsze, gęstsze, mocniejsze i błyszczące."],
["Kerascalp", "propanediol, glycerin, phyllanthus emblica fruit extract", "KERASCALP™, pozyskiwany z Amli, naturalnego adaptogenu, który stymuluje skórę głowy oraz wpływa na wzrost włosów, zwiększając ich ilość o 49% w 150 dni*. Chroni komórki mieszka włosowego odpowiadające za siłę i kolor włosa, przez co redukuje i zapobiega przedwczesnemu siwieniu włosów. Dzięki niemu włosy stają się grubsze, gęstsze, mocniejsze i błyszczące."],
["Sebuless™ ", "maltodextrin, syringa vulgaris (lilac) extract", ""],
["Sebuless™ ", "maltodextrin, syringa vulgaris extract", ""],
["Revivyl™", "propanediol, orobanche rapum extract", ""],
["Délice Extrême", "aqua, glycerin, carya illinoinensis (pecan) shell extract, acer saccharum (sugar maple) extract", ""],
["Délice Extrême", "aqua, glycerin, carya illinoinensis shell extract, acer saccharum extract", ""],
["Gatuline® Expression AF", "propanediol, aqua, acmella oleracea extract", "Jest to idealny składnik produktów przeciwstarzeniowych i przeciwzmarszczkowych: serum lub kremów do twarzy, kremów pod oczy i zabiegów na kontur ust."],
["Natural HG", "saccharomyces/viscum album (mistletoe) ferment extract, lactobacillus/soybean ferment extract, saccharomyces/imperata cylindrica root ferment extract", ""],
["Natural HG", "saccharomyces/viscum album ferment extract, lactobacillus/soybean ferment extract, saccharomyces/imperata cylindrica root ferment extract", ""],
["Jeju Houttuynia Cordata Fermented Extract (GCS) ", "houttuynia cordata extract, lactobacillus ferment, glycerin, citric acid, sodium benzoate", ""],
["Hocox", "aqua, butylene glycol, houttuynia cordata extract", ""],
["Selastin", "aqua, butylene glycol, ecklonia cava extract, hizikia fusiforme extract, codium tomentosum extract, gelidium cartilagineum extract, phenoxyethanol", ""],
["Baicapil™", " propanediol, aqua, arginine, lactic acid, glycine soja (soybean) germ extract, triticum vulgare (wheat) germ extract, scutellaria baicalensis root extract", "Baicapil™ to synergistyczne połączenie ekstraktu z tarczycy bajkalskiej, soi i kiełków pszenicy. Stymuluje wzrost włosów, zwiększa ich gęstość, zmniejsza wypadanie i pozwala odzyskać młodszy i zdrowszy wygląd. Produkt ten jest polecany do stosowania w produktach przeciw wypadaniu włosów, produktach do pielęgnacji włosów, takich jak toniki, serum, odżywki, maski i szampony; stymulatorach wzrostu włosów oraz liniach produktów przeciwstarzeniowych."],
["Baicapil™", " propanediol, aqua, arginine, lactic acid, glycine soja germ extract, triticum vulgare germ extract, scutellaria baicalensis root extract, sodium benzoate, gluconolactone, calcium gluconate", "Baicapil™ to synergistyczne połączenie ekstraktu z tarczycy bajkalskiej, soi i kiełków pszenicy. Stymuluje wzrost włosów, zwiększa ich gęstość, zmniejsza wypadanie i pozwala odzyskać młodszy i zdrowszy wygląd. Produkt ten jest polecany do stosowania w produktach przeciw wypadaniu włosów, produktach do pielęgnacji włosów, takich jak toniki, serum, odżywki, maski i szampony; stymulatorach wzrostu włosów oraz liniach produktów przeciwstarzeniowych."],
["Keracyn", "propanediol, aqua, glycerin, cynara scolymus leaf extract", "Standaryzowany wyciąg z liści karczocha. Chroni osłonkę włosów. Zapobiega degradacji składników włosa. Zwiększa odporność włosów na czynniki zewnętrzne (promieniowanie UV, wolne rodniki). Zwiększa połysk włosów. Skuteczność potwierdzona badaniami."],
["Keracyn", "propanediol, aqua, glycerin, cynara scolymus (artichoke) leaf extract", "Standaryzowany wyciąg z liści karczocha. Chroni osłonkę włosów. Zapobiega degradacji składników włosa. Zwiększa odporność włosów na czynniki zewnętrzne (promieniowanie UV, wolne rodniki). Zwiększa połysk włosów. Skuteczność potwierdzona badaniami."],
["Senseryn™", "propanediol, glycerin, humulus lupulus (hops) extract, citric acid", "Zapobiega błędnemu kołu zapalenia skóry, optymalizuje mikrobiotę sprzyjającą zapaleniu skóry, minimalizuje i zapobiega objawom AZS: swędzeniu, pieczeniu, zaczerwienieniu i ściągnięciu. Ekstrakt z chmielu działa łagodząco, przeciwstarzeniowo i tonizująco na skórę."],
["Senseryn™", "propanediol, glycerin, humulus lupulus extract, citric acid", "Zapobiega błędnemu kołu zapalenia skóry, optymalizuje mikrobiotę sprzyjającą zapaleniu skóry, minimalizuje i zapobiega objawom AZS: swędzeniu, pieczeniu, zaczerwienieniu i ściągnięciu. Ekstrakt z chmielu działa łagodząco, przeciwstarzeniowo i tonizująco na skórę."],
//-----------
["Polyplant Hair GNBN", "aqua, glycerin, rosmarinus officinalis (rosemary) leaf extract, chamomilla recutita (matricaria) flower extract, arnica montana flower extract, lamium album extract, salvia officinalis (sage) leaf extract, pinus sylvestris bud extract, nasturtium officinale extract, arctium majus root extract, citrus limon (lemon) peel extract, hedera helix (ivy) leaf extract,  calendula officinalis flower extract, tropaeolum majus flower extract, sodium benzoate, potassium sorbate", ""],
["Polyplant Hair GNBN", "aqua, glycerin, rosmarinus officinalis leaf extract, chamomilla recutita flower extract, arnica montana flower extract, lamium album extract, salvia officinalis leaf extract, pinus sylvestris bud extract, nasturtium officinale extract, arctium majus root extract, citrus limon peel extract, hedera helix leaf extract, calendula officinalis flower extract, tropaeolum majus flower extract, sodium benzoate, potassium sorbate", "Zapobiega wypadaniu włosów. Przeciwłojotokowy. Do włosów tłustych. Przeciwłupieżowy."],
["Ama-oil", "helianthus annuus (sunflower) seed oil, amaranthus caudatus seed extract, diisostearyl malate, rosmarinus officinalis (rosemary) leaf extract", "Ama-oil to ekstrakt z nasion Amaranthus caudatus w oleju. Zawiera dużą ilość nienasyconych kwasów tłuszczowych, odpowiednich do zabiegów restrukturyzacyjnych włosów i jest bogaty w skwalen, składnik sebum. Ten produkt kontroluje nadmiar wilgoci, zapobiega puszeniu się i utrwala fryzurę. Jest również w stanie wiązać się z włóknem włosa i wypełniać brakujące lipidy, chroniąc strukturę keratyny."],
//vytrus
["Capilia Longa", "curcuma longa (turmeric) root extract, aqua, pentylene glycol, phytic acid", "Pobudza syntezę kolagenu, elastyny i kwasu hialuronowego, co poprawia kondycję skóry i zapobiega wypadaniu włosów. Wspomaga epigenetyczny reset cebulki włosa, ponownie uruchamiając aktywność komórek brodawki skórnej, dzięki czemu pomaga wzmocnić mieszki włosowe, stymuluje wzrost włosów oraz aż do 52% poprawia ich gęstość już w ciągu 150 dni."],
["Capilia Longa", "curcuma longa root extract, aqua, pentylene glycol, phytic acid", "Pobudza syntezę kolagenu, elastyny i kwasu hialuronowego, co poprawia kondycję skóry i zapobiega wypadaniu włosów. Wspomaga epigenetyczny reset cebulki włosa, ponownie uruchamiając aktywność komórek brodawki skórnej, dzięki czemu pomaga wzmocnić mieszki włosowe, stymuluje wzrost włosów oraz aż do 52% poprawia ich gęstość już w ciągu 150 dni."],
["Capilia Longa", "curcuma longa (turmeric) callus culture conditioned media, aqua, pentylene glycol, phytic acid", "Pobudza syntezę kolagenu, elastyny i kwasu hialuronowego, co poprawia kondycję skóry i zapobiega wypadaniu włosów. Wspomaga epigenetyczny reset cebulki włosa, ponownie uruchamiając aktywność komórek brodawki skórnej, dzięki czemu pomaga wzmocnić mieszki włosowe, stymuluje wzrost włosów oraz aż do 52% poprawia ich gęstość już w ciągu 150 dni."],
["Capilia Longa", "curcuma longa callus culture conditioned media, aqua, pentylene glycol, phytic acid", "Pobudza syntezę kolagenu, elastyny i kwasu hialuronowego, co poprawia kondycję skóry i zapobiega wypadaniu włosów. Wspomaga epigenetyczny reset cebulki włosa, ponownie uruchamiając aktywność komórek brodawki skórnej, dzięki czemu pomaga wzmocnić mieszki włosowe, stymuluje wzrost włosów oraz aż do 52% poprawia ich gęstość już w ciągu 150 dni."],
//
["OptimHyal™", "hydrolyzed yeast extract, cetyl hydroxyethylcellulose, polyglucuronic acid, lecithin", "Wygładza zmarszczki, nawilża skórę powierzchniowo i w głąb, a także zwiększa jej elastyczność i odporność. Zawiera hydrolizowany ekstrakt drożdżowy, który jest bogaty w witaminy z grupy B, aminokwasy, peptydy i polisacharydy. Działa odżywczo, rewitalizująco, wspomaga regenerację komórek skóry i wzmacnia jej odporność."],
["Beautifeye by Sederma", "albizia julibrissin bark extract, darutoside, glycerin", "Pielęgnuje i wspomaga delikatną skórę wokół oczu. Ujędrnia skórę, unosząc wiotczejącą górną powiekę oraz redukuje cienie pod oczami i kurze łapki. Dodatkowo niweluje objawy zmęczenia i zmniejsza opuchliznę."],
["Oxylance™", "glycerin, aqua, ligustrum lucidum seed extract", "Działa niczym sesja jogi dla naszej skóry, zwiększając ilość tlenu dostarczanego do cery. Zwalcza oznaki starzenia się skóry, zapewniając jej zdrowszy wygląd, a jednocześnie poprawia poziom jej natlenienia. Ekstrakt z ligustrum lucidum jest ceniony w medycynie chińskiej. W kosmetykach działa antyoksydacyjnie, przeciwzapalnie i odżywczo na skórę."], 
["PoreTect™", "caprylic/capric triglyceride, sorbitan trioleate, apium graveolens (celery) seed extract, linum usitatissimum (linseed) seed extract", "Przeciwdziała zjawisku rozszerzania się porów związanego z wiekiem. Nadaje skórze jędrność, napięcie i gęstość, wzmacniając struktury, które uszczelniają pory. Poprawia teksturę skóry i nadaje jej matowy, satynowy wygląd. Zawiera ekstrakt z nasion selera, który ma właściwości ściągające, tonizujące i reguluje wydzielanie sebum oraz ekstrakt z nasion lnu, który działa przeciwzapalnie, wzmacniając barierę skórną."],
["PoreTect™", "caprylic/capric triglyceride, sorbitan trioleate, apium graveolens seed extract, linum usitatissimum seed extract", "Przeciwdziała zjawisku rozszerzania się porów związanego z wiekiem. Nadaje skórze jędrność, napięcie i gęstość, wzmacniając struktury, które uszczelniają pory. Poprawia teksturę skóry i nadaje jej matowy, satynowy wygląd. Zawiera ekstrakt z nasion selera, który ma właściwości ściągające, tonizujące i reguluje wydzielanie sebum oraz ekstrakt z nasion lnu, który działa przeciwzapalnie, wzmacniając barierę skórną."],
["Volufiline", "hydrogenated polyisobutene, anemarrhena asphodeloides root extract", "W naturalny sposób zwiększa objętość komórek tłuszczowych, dzięki czemu widocznie wypełnia i modeluje skórę twarzy, nadając jej pełniejszy, bardziej harmonijny i lepiej zarysowany wygląd."]
];



let ekstrakty_kr_complex = [
//hyundai
["COMPAREX", "aqua, portulaca oleracea extract, rhodiola rosea root extract, artemisia princeps leaf extract, butylene glycol", ""],
["Selastin", "aqua, butylene glycol, ecklonia cava extract, hizikia fusiforme extract, codium tomentosum extract, gelidium cartilagineum extract, phenoxyethanol", ""],
//garden
["Algae Extract", "laminaria japonica extract, sargassum fusiforme extract", ""],
["BotaCair", "sophora flavescens root extract, scutellaria baicalensis root extract, coptis japonica root extract, morus alba bark extract", ""],
["Botaniceutical Plus-10", "paeonia lactiflora root extract, glycyrrhiza glabra (licorice) root extract, polygonum multiflorum root extract, phellinus linteus extract, morus alba bark extract, sophora flavescens root extract, cimicifuga racemosa root extract", ""],
["Botaniceutical Plus-10", "paeonia lactiflora root extract, glycyrrhiza glabra root extract, polygonum multiflorum root extract, phellinus linteus extract, morus alba bark extract, sophora flavescens root extract, cimicifuga racemosa root extract", ""],
["Brown Energy", "ascophyllum nodosum extract, pelvetia canaliculata extract, himanthalia elongata extract", ""],
["Clean Saver", "sophora flavescens root extract, psoralea corylifolia fruit extract, platycarya strobilacea extract", ""],
["GrainFerm Extract", "lactobacillus/soybean ferment extract, monascus/rice ferment, saccharomyces/coix lacryma-jobi ma-yuen seed ferment filtrate", ""],
["Greenth", "vitis vinifera (grape) fruit extract, pyrus malus (apple) fruit extract, prunus mume fruit extract, carica papaya (papaya) fruit extract", ""],
["Greenth", "vitis vinifera fruit extract, pyrus malus fruit extract, prunus mume fruit extract, carica papaya fruit extract", ""],
["Jujube Extract", "lactobacillus/licorice root extract/zizyphus jujuba fruit extract/wheat germ extract ferment filtrate", ""],
["MYFerm", "undaria pinnatifida extract, lactobacillus ferment", ""],
["Natural DO", "chamaecyparis obtusa leaf extract, eucalyptus globulus leaf extract, pinus densiflora leaf extract", ""],
["Natural HG", "saccharomyces/viscum album (mistletoe) ferment extract, lactobacillus/soybean ferment extract, saccharomyces/imperata cylindrica root ferment extract", ""],
["Natural SW", "lactobacillus/soybean ferment extract, lactobacillus/rice ferment, lactobacillus/panax ginseng root ferment filtrate, saccharomyces/coix lacryma-jobi ma-yuen seed ferment filtrate, saccharomyces/potato extract ferment filtrate", ""],
["NokduFerm", "lactobacillus/bean seed extract/sodium glutamate ferment filtrate", ""],
["Oriental Beauty Fruits Newplex", "punica granatum fruit extract, ficus carica (fig) fruit extract, morus alba fruit extract, ginkgo biloba nut extract", ""],
["Oriental Beauty Fruits Newplex", "punica granatum fruit extract, ficus carica fruit extract, morus alba fruit extract, ginkgo biloba nut extract", ""],
["Oriental Tea Complex", "diospyros kaki leaf extract, cinnamomum cassia bark extract, artemisia princeps leaf extract, chrysanthellum indicum extract, chaenomeles sinensis fruit extract, camellia sinensis leaf extract", ""],
["Phytogen", "cimicifuga racemosa root extract, dioscorea japonica root extract, lithospermum erythrorhizon root extract, papaver rhoeas petal extract, punica granatum fruit extract, trifolium pratense (clover) leaf extract, ziziphus jujuba fruit extract", ""],
["RealCalm®", "azadirachta indica leaf extract, chrysanthemum parthenium (feverfew) extract, chrysanthemum zawadskii extract, glycyrrhiza glabra (licorice) root extract, perilla frutescens leaf extract, sophora flavescens root extract", ""],
["Sangmodan", "angelica dahurica root extract, angelica gigas root extract, camellia sinensis leaf extract, capsicum annuum fruit extract, lithospermum erythrorhizon root extract, lycium chinense fruit extract, morus alba root extract, pinus palustris leaf extract, polygonum multiflorum root extract, rubus coreanus fruit extract, sophora flavescens root extract", ""],
["Soothing Plus", "sargassum fulvellum extract, gelidium cartilagineum extract, hizikia fusiforme extract", ""],
["Truecalm", "viola mandshurica flower extract, glycyrrhiza uralensis (licorice) root extract, camellia sinensis leaf extract, centella asiatica extract, polygonum cuspidatum root extract, scutellaria baicalensis root extract", ""]
];


function getEkstraktyComplex(){
  return ekstrakty_complex;
}

function getEkstraktyKrComplex(){
  return ekstrakty_kr_complex;
}