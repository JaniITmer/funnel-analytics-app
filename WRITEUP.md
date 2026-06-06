Rövid összefoglaló


A probléma értelmezése

A feladat alapján a fő probléma az, hogy a marketingesek látják ugyan egy popup kampány végső konverziós arányát, de ebből nem derül ki, hogy a folyamaton belül pontosan hol veszítik el a legtöbb felhasználót.
Én ezt úgy értelmeztem, hogy az alkalmazásnak abban kell segítenie, hogy egy marketinges gyorsan átlássa a kampány lépéseit, és könnyen észrevegye, melyik lépésnél van a legnagyobb visszaesés.


V1 scope

Az első verzióban egy egyszerű, átlátható felületet készítettem. A felhasználó először kampánykártyákat lát, amelyeken megjelennek az alap adatok, például a kampány neve, eszköztípusa és összesített konverziós aránya.
Egy kampány kiválasztása után az alkalmazás megjeleníti az adott kampány részletes funnel nézetét. Itt lépésenként látható, hány felhasználó jutott el az adott pontra, hányan mentek tovább, mekkora volt a konverziós arány, illetve mekkora volt a drop-off és az elveszett felhasználók száma.
Külön kiemeltem azt a lépést, ahol a legnagyobb a drop-off, hogy a problémás pont gyorsan észrevehető legyen. Ehhez egy egyszerű ajánlás is tartozik, amely segíthet eldönteni, milyen irányban lenne érdemes optimalizálni a kampányt.
Az alkalmazást úgy alakítottam ki, hogy kisebb képernyőn is használható maradjon.
Tudatosan kihagytam az autentikációt, az adatbázist, a backend API-t, a routingot és a bonyolult grafikonokat. Ezek szerintem nem szükségesek ahhoz, hogy az első verzió megoldja a feladat fő problémáját.


A megoldás rövid leírása

Az alkalmazást Vue 3-mal, Vite-tal, JavaScripttel és sima CSS-sel készítettem. Az adatokat statikusan, egy külön JavaScript fájlban tároltam, mert ehhez a feladathoz nem volt szükség külön backend rendszerre.

A főbb fájlok és komponensek:

-App.vue: Ez a fő komponens, itt dől el, melyik kampány van épp kijelölve.
-CampaignCard.vue: A kampányok összefoglaló kártyája.
-FunnelDetails.vue: A részletes, lépésenkénti tölcsér nézet.
-campaigns.js: A minta kampányadatokat tartalmazza.
-funnelMetrics.js: Ide szerveztem ki az összes számítási logikát (konverziók, drop-off, legnagyobb visszaesés keresése).

A CSS-t több kisebb fájlra bontottam, hogy könnyebb legyen átlátni és később módosítani.
Fontos szempont volt, hogy a számítási logika ne keveredjen össze a megjelenítéssel. Ezért kerültek a funnel számítások külön funnelMetrics.js fájlba.

AI használat

AI-t segítségként használtam a feladat során. Főleg a scope átgondolásában, a komponensfelépítés ellenőrzésében és a metrikák számításának átnézésében segített.
Nem építettem be külön AI API-t az alkalmazásba, mert a feladat fő része egyszerű, szabályalapú funnel logikával is jól megoldható. Így a projekt könnyebben futtatható, érthetőbb és karbantarthatóbb marad.
A végső döntéseknél arra törekedtem, hogy az alkalmazás kicsi és praktikus legyen: kampánykártyákat használok, a kiválasztott kampány részletei a kártyák alatt jelennek meg, a százalékos drop-off pirossal, az elveszett felhasználók száma pedig narancssárgával van kiemelve.

V2 fejlesztési lehetőségek

Ha több időm lenne, először olyan funkciókat adnék hozzá, amelyek segítik a kampányok gyorsabb összehasonlítását. Például hasznos lenne szűrni eszköztípus vagy kampánytípus alapján, illetve rendezni a kampányokat összesített konverzió vagy legnagyobb drop-off szerint.
A következő lépésben egyszerű grafikonokat is hozzáadnék, hogy a funnel teljesítmény vizuálisan is könnyebben összehasonlítható legyen. Emellett a statikus adatforrást később backend API-ra cserélném, hogy valós kampányadatokat lehessen betölteni.
Technikai oldalról unit teszteket írnék a metrikaszámításokhoz, mert ezek adják az alkalmazás logikájának alapját. Emellett részletesebb ajánlási szabályokat, valamint üres vagy hibás adatok kezelését is hozzáadnám.