import { ING } from './data.js';

export const GROUPS = ['chicken', 'beef', 'fish', 'eggs', 'sweet'];

// @id|Gruppe|Minuten|mx (original mexikanisch)|Zutaten für 2 Portionen, dann Name und Schritte als de|es
const SRC = `
@tinga|chicken|30|mx|huhn 350,zwiebel 1,knoblauch 2,dosentomaten 400,chipotle 2,oregano 1,rapsoel 1,tortilla 6,avocado 0.5,salat 60,limette 1,lorbeer 1,essig 0.5,thymian 0.5,majoran 0.5,bruehe 400
Tinga de pollo|Tinga de pollo
Zwiebel in dünne Streifen schneiden, Knoblauch hacken. Hähnchenbrust waagerecht halbieren.|Corta la cebolla en tiras delgadas y pica el ajo. Abre las pechugas a lo largo.
Brühe mit Lorbeer aufkochen, Hähnchen einlegen und 12 Min. sanft köcheln, bis es durch ist.|Hierve el caldo con el laurel, agrega el pollo y cocina 12 min a fuego bajo, hasta que esté bien cocido.
Inzwischen Zwiebel im Öl bei mittlerer Hitze 8 Min. goldbraun braten, das gibt die typische Süße. Knoblauch, Oregano, Thymian und Majoran 1 Min. mitrösten.|Mientras tanto, sofríe la cebolla en el aceite a fuego medio 8 min, hasta que esté dorada y dulce. Agrega el ajo, el orégano, el tomillo y la mejorana y tuesta 1 min.
Tomaten und Chipotles pürieren, mit dem Essig in die Pfanne geben und 7 Min. dunkel einkochen.|Licúa el jitomate con los chipotles, agrega a la cebolla con el vinagre y cocina 7 min, hasta que la salsa oscurezca.
Hähnchen mit zwei Gabeln zerzupfen und mit 5 EL der Brühe in die Sauce geben. 2 Min. ziehen lassen.|Deshebra el pollo con dos tenedores y agrégalo a la salsa con 5 cdas del caldo. Cocina 2 min.
Tortillas in einer trockenen Pfanne je 1 Min. pro Seite erwärmen.|Calienta las tortillas en un comal o sartén seco, 1 min por lado.
Mit Salat, Avocado und Limette auf den Tortillas anrichten.|Sirve sobre las tortillas con lechuga, aguacate y limón.
@alambre|chicken|25|mx|huhn 350,paprika 2,zwiebel 1,mozzarella 60,rapsoel 1,oregano 1,limette 1,tortilla 6,knoblauch 2,rauchpaprika 1,kreuzkuemmel 0.5
Alambre de pollo mit Paprika und Käse|Alambre de pollo con pimiento y queso
Hähnchen, Paprika und Zwiebel in Streifen schneiden.|Corta el pollo, el pimiento y la cebolla en tiras.
Hähnchen mit Paprikapulver, Kreuzkümmel, Oregano, Salz und Pfeffer mischen. Knoblauch hacken.|Mezcla el pollo con pimentón, comino, orégano, sal y pimienta. Pica el ajo.
Hähnchen im Öl bei starker Hitze 6 Min. braten, bis es durch ist, und herausnehmen.|Fríe el pollo en el aceite a fuego alto 6 min, hasta que esté bien cocido, y retíralo.
Paprika und Zwiebel in derselben Pfanne 5 Min. kräftig anrösten, Knoblauch in der letzten Minute zugeben. Hähnchen untermischen.|Dora el pimiento y la cebolla 5 min en el mismo sartén y agrega el ajo en el último minuto. Regresa el pollo.
Mozzarella darüber verteilen und 2 Min. zugedeckt schmelzen.|Reparte el queso encima, tapa y deja fundir 2 min.
Auf warmen Tortillas mit Limette servieren.|Sirve en tortillas calientes con limón.
@ricebowl|chicken|25||huhn 350,reis 120,sbohnen 120,mais 80,tomate 2,rzwiebel 0.5,limette 1,koriander 2,rapsoel 1,rauchpaprika 1,kreuzkuemmel 1,oregano 1,knoblauch 1,chipotle 1
Hähnchen-Reis-Bowl mit Bohnen und Mais|Bowl de pollo, arroz, frijoles y elote
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Hähnchen würfeln, mit fein gehackter Chipotle, Paprikapulver, Kreuzkümmel, Oregano, Salz und Pfeffer mischen.|Corta el pollo en cubos y mezcla con el chipotle picado, pimentón, comino, orégano, sal y pimienta.
Hähnchen im Öl 8 Min. braten, bis es innen nicht mehr rosa ist. Gehackten Knoblauch in der letzten Minute mitrösten, mit halbem Limettensaft ablöschen.|Fríe el pollo en el aceite 8 min, hasta que ya no esté rosado por dentro. Agrega el ajo picado en el último minuto y termina con la mitad del jugo de limón.
Tomaten und Zwiebel fein würfeln, mit etwas Limettensaft, der Hälfte des Korianders und Salz mischen.|Pica el jitomate y la cebolla, mezcla con un poco de jugo de limón, la mitad del cilantro y sal.
Bohnen und Mais 2 Min. in der heißen Pfanne erwärmen.|Calienta los frijoles y el elote 2 min en el sartén.
Restlichen Limettensaft und Koriander unter den Reis mischen und alles auf zwei Schüsseln verteilen.|Mezcla el arroz con el resto del jugo de limón y del cilantro y reparte todo en dos tazones.
@caprese|chicken|25||huhn 350,mozzarella 100,kirschtomaten 250,basilikum 2,olivenoel 1,knoblauch 2,brot 2,balsamico 2,honig 1,rzwiebel 0.5,thymian 0.5
Caprese-Hähnchen mit Mozzarella|Pollo caprese con mozzarella
Hähnchenbrust waagerecht halbieren, salzen und pfeffern.|Abre las pechugas a lo largo y salpimenta.
Im Öl 4 Min. pro Seite goldbraun braten und herausnehmen.|Dóralas en el aceite 4 min por lado y retíralas.
Zwiebel würfeln und im Bratfett 3 Min. braten. Gehackten Knoblauch und Thymian 30 Sek. mitrösten, halbierte Tomaten zugeben und 4 Min. schmoren.|Pica la cebolla y sofríela 3 min en el mismo sartén. Agrega el ajo picado y el tomillo 30 s, luego los jitomates en mitades y cocina 4 min.
Balsamico und Honig einrühren und 2 Min. einkochen.|Agrega el balsámico y la miel y reduce 2 min.
Hähnchen auf die Tomaten legen, Mozzarella darauf verteilen und zugedeckt 3 Min. schmelzen, bis das Hähnchen durch ist.|Pon el pollo sobre los jitomates, cubre con el mozzarella, tapa y cocina 3 min, hasta que el pollo esté bien cocido.
Mit Basilikum bestreuen und mit Brot servieren.|Espolvorea albahaca y sirve con pan.
@greek|chicken|30||huhn 350,kartoffel 400,joghurt 200,gurke 0.5,knoblauch 2,zitrone 1,olivenoel 1,oregano 2,rauchpaprika 0.5,petersilie 2
Griechisches Hähnchen mit Kartoffeln und Tzatziki|Pollo griego con papas y tzatziki
Kartoffeln in 2-cm-Würfel schneiden und 12 Min. in Salzwasser kochen.|Corta las papas en cubos de 2 cm y cuécelas 12 min en agua con sal.
Hähnchen würfeln, mit Oregano, Paprikapulver, halbem Zitronensaft, Salz und Pfeffer mischen und ziehen lassen.|Corta el pollo en cubos y marina con orégano, pimentón, la mitad del jugo de limón, sal y pimienta.
Gurke raspeln, ausdrücken und mit Joghurt, der Hälfte des gepressten Knoblauchs, etwas Zitronensaft und Salz verrühren.|Ralla y exprime el pepino, mezcla con yogur, la mitad del ajo machacado, un poco de jugo de limón y sal.
Hähnchen im Öl 8 Min. braten, bis es durch ist. Restlichen Knoblauch in der letzten Minute mitrösten, dann alles herausnehmen.|Fríe el pollo en el aceite 8 min, hasta que esté bien cocido. Agrega el resto del ajo en el último minuto y retira todo.
Kartoffeln abgießen und in derselben Pfanne 4 Min. bräunen.|Escurre las papas y dóralas 4 min en el mismo sartén.
Mit Tzatziki, Petersilie und restlichem Zitronensaft anrichten.|Sirve con el tzatziki, perejil y el resto del jugo de limón.
@spinachpasta|chicken|25||huhn 300,nudeln 140,spinat 200,frischkaese 80,knoblauch 2,olivenoel 1,parmesan 30,trockentomaten 40,tomatenmark 1
Cremige Hähnchen-Spinat-Nudeln|Pasta cremosa con pollo y espinaca
Nudeln nach Packung kochen, 150 ml Kochwasser aufheben.|Cocina la pasta según el empaque y guarda 150 ml del agua.
Hähnchen in Streifen schneiden, salzen und im Öl 7 Min. braten, bis es durch ist.|Corta el pollo en tiras, sala y fríe 7 min en el aceite, hasta que esté bien cocido.
Knoblauch hacken, getrocknete Tomaten in Streifen schneiden und beides mit dem Tomatenmark 1 Min. mitrösten.|Agrega el ajo picado, los jitomates deshidratados en tiras y el puré de tomate, tuesta 1 min.
Spinat zugeben und zusammenfallen lassen.|Agrega la espinaca y deja que se reduzca.
Frischkäse, die Hälfte des Parmesans und das Kochwasser cremig einrühren.|Incorpora el queso crema, la mitad del parmesano y el agua de la pasta hasta que quede cremoso.
Nudeln unterheben und mit restlichem Parmesan bestreuen.|Mezcla con la pasta y espolvorea el resto del parmesano.
@turkeypan|chicken|25||pute 350,reis 120,brokkoli 250,paprika 1,moehre 1,sojasauce 2,rapsoel 1,ingwer 1,knoblauch 2,honig 1,staerke 1,sesamoel 0.5
Puten-Gemüse-Pfanne mit Reis|Pavo salteado con verduras y arroz
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Pute und Gemüse in kleine Stücke schneiden, Knoblauch hacken. Sojasauce, Honig, Stärke und 5 EL Wasser verrühren.|Corta el pavo y las verduras en trozos pequeños y pica el ajo. Mezcla la soya, la miel, la fécula y 5 cdas de agua.
Pute im Öl bei starker Hitze 6 Min. braten, dann herausnehmen.|Fríe el pavo en el aceite a fuego alto 6 min y retíralo.
Gemüse in derselben Pfanne 2 Min. anrösten, Knoblauch und Ingwer 1 Min. mitbraten. Mit 4 EL Wasser 4 Min. bissfest garen.|Dora las verduras 2 min en el mismo sartén, agrega el ajo y el jengibre y sofríe 1 min. Añade 4 cdas de agua y cocina 4 min.
Pute und Sauce zugeben, 1 Min. glänzend einkochen, mit Sesamöl abrunden und mit Reis servieren.|Regresa el pavo con la salsa, cocina 1 min hasta que brille, agrega el aceite de ajonjolí y sirve con arroz.
@tlalpeno|chicken|30|mx|huhn 350,kichererbsen 200,moehre 2,zucchini 1,zwiebel 0.5,knoblauch 3,chipotle 1,bruehe 800,avocado 0.5,limette 1,koriander 2,dosentomaten 200,oregano 1,rapsoel 1,lorbeer 1
Caldo tlalpeño|Caldo tlalpeño
Zwiebel, Knoblauch, Möhren und Zucchini klein schneiden.|Pica la cebolla, el ajo, las zanahorias y la calabacita.
Zwiebel in einem Topf im Öl 3 Min. goldgelb braten, Knoblauch und Oregano 1 Min. mitrösten.|Dora la cebolla 3 min en el aceite en una olla, agrega el ajo y el orégano y tuesta 1 min.
Tomaten und Chipotle zugeben, pürieren und 5 Min. einkochen. Brühe, Möhren und Lorbeer zugeben und aufkochen.|Agrega el jitomate y el chipotle, licúa y cocina 5 min. Añade el caldo, las zanahorias y el laurel y deja que hierva.
Hähnchenbrust waagerecht halbieren, einlegen und 12 Min. sanft köcheln, bis sie durch ist.|Abre las pechugas a lo largo, agrégalas y cocina 12 min a fuego bajo, hasta que estén bien cocidas.
Hähnchen herausnehmen und zerzupfen.|Saca el pollo y desmenúzalo.
Zucchini und Kichererbsen 5 Min. mitkochen.|Agrega la calabacita y los garbanzos y cocina 5 min.
Lorbeer entfernen, Hähnchen zurückgeben und mit Avocado, Koriander und Limette servieren.|Retira el laurel, regresa el pollo y sirve con aguacate, cilantro y limón.
@mangochicken|chicken|25||huhn 350,couscous 120,mango 200,rzwiebel 0.5,jalapeno 1,limette 2,koriander 2,rapsoel 1,knoblauch 1,kreuzkuemmel 1,rauchpaprika 1,honig 1,avocado 0.5
Limetten-Hähnchen mit Mango-Salsa|Pollo al limón con salsa de mango
Couscous nach Packung zubereiten.|Prepara el cuscús según el empaque.
Mango, Avocado, Zwiebel und Jalapeño fein würfeln.|Pica el mango, el aguacate, la cebolla y el jalapeño.
Mit dem Saft einer halben Limette, Koriander und Salz mischen.|Mezcla con el jugo de medio limón, cilantro y sal.
Hähnchenbrust waagerecht halbieren, mit Kreuzkümmel, Paprikapulver, Salz und Pfeffer einreiben.|Abre las pechugas a lo largo y úntalas con comino, pimentón, sal y pimienta.
Im Öl bei mittlerer Hitze 5 Min. pro Seite braten, bis sie innen nicht mehr rosa sind.|Fríe en el aceite a fuego medio 5 min por lado, hasta que ya no estén rosadas por dentro.
Gehackten Knoblauch 30 Sek. mitrösten, Honig und restlichen Limettensaft zugeben und das Hähnchen darin glasieren. Mit Salsa und Couscous servieren.|Agrega el ajo picado y dóralo 30 s, añade la miel y el resto del jugo de limón y glasea el pollo. Sirve con la salsa y el cuscús.
@peanut|chicken|20||huhn 350,weisskohl 300,moehre 2,lauchzwiebel 3,erdnussmus 2,sojasauce 2,limette 1,chili 0.5,ingwer 1,honig 1,knoblauch 1,sesamoel 0.5,koriander 2
Asia-Krautsalat mit Hähnchen und Erdnuss|Ensalada asiática de col con pollo y cacahuate
Hähnchen würfeln und in einer beschichteten Pfanne 8 Min. braten, bis es durch ist.|Corta el pollo en cubos y fríelo 8 min en un sartén antiadherente, hasta que esté bien cocido.
Kohl und Möhren fein hobeln, Frühlingszwiebeln in Ringe schneiden.|Ralla la col y las zanahorias, corta las cebollitas en rodajas.
Erdnussmus, Sojasauce, Limettensaft, Honig, Ingwer, gepressten Knoblauch, Sesamöl, Chili und 3 EL warmes Wasser glatt rühren.|Mezcla la crema de cacahuate, la soya, el jugo de limón, la miel, el jengibre, el ajo machacado, el aceite de ajonjolí, el chile y 3 cdas de agua tibia.
Gemüse mit dem Dressing vermengen und kurz durchkneten.|Mezcla las verduras con el aderezo y masajea un poco.
Hähnchen und Koriander darauf verteilen.|Sirve con el pollo y el cilantro encima.
@quinoachicken|chicken|25||huhn 300,quinoa 120,gurke 0.5,kirschtomaten 200,feta 60,petersilie 3,zitrone 1,olivenoel 1,knoblauch 1,oregano 1,rzwiebel 0.5,oliven 30
Quinoa-Salat mit Hähnchen und Feta|Ensalada de quinoa con pollo y feta
Quinoa heiß abspülen und nach Packung 15 Min. kochen.|Enjuaga la quinoa y cuécela 15 min según el empaque.
Hähnchen würfeln, mit Oregano, Salz und Pfeffer würzen und in der Hälfte des Öls 8 Min. braten, bis es durch ist.|Corta el pollo, sazona con orégano, sal y pimienta y fríelo 8 min en la mitad del aceite, hasta que esté bien cocido.
Gurke, Tomaten, Zwiebel und Oliven klein schneiden.|Pica el pepino, los jitomates, la cebolla y las aceitunas.
Zitronensaft, restliches Öl, gepressten Knoblauch, Salz und Pfeffer verrühren und mit Quinoa, Gemüse und Petersilie mischen.|Mezcla el jugo de limón, el resto del aceite, el ajo machacado, sal y pimienta, y revuelve con la quinoa, las verduras y el perejil.
Hähnchen und zerbröselten Feta darüber geben.|Agrega el pollo y el feta desmoronado.
@mustardchicken|chicken|25||huhn 350,gbohnen 300,kartoffel 350,joghurt 100,senf 3,honig 1,olivenoel 1,knoblauch 2,thymian 1,rauchpaprika 1,bruehe 100
Senf-Hähnchen mit grünen Bohnen|Pollo a la mostaza con ejotes
Kartoffeln in kleine Würfel schneiden und in Salzwasser 5 Min. kochen.|Corta las papas en cubos pequeños y cuécelas 5 min en agua con sal.
Bohnen zugeben und beides weitere 10 Min. garen.|Agrega los ejotes y cocina todo 10 min más.
Hähnchen würfeln, mit Paprikapulver, Thymian, Salz und Pfeffer würzen und im Öl 8 Min. goldbraun braten, bis es durch ist. Gehackten Knoblauch in der letzten Minute zugeben.|Corta el pollo en cubos, sazona con pimentón, tomillo, sal y pimienta y dóralo 8 min en el aceite, hasta que esté bien cocido. Agrega el ajo picado en el último minuto.
Mit der Brühe ablöschen, den Bratensatz lösen und 2 Min. einkochen. Vom Herd nehmen, Joghurt, Senf und Honig verrühren und unterheben.|Agrega el caldo, despega lo dorado del sartén y reduce 2 min. Retira del fuego, mezcla el yogur, la mostaza y la miel e incorpora.
Mit Kartoffeln und Bohnen servieren.|Sirve con las papas y los ejotes.
@chickensalad|chicken|15||huhn 350,salat 250,brot 2,parmesan 35,joghurt 120,senf 2,zitrone 0.5,knoblauch 1,olivenoel 1,worcester 2
Leichter Caesar Salad mit Hähnchen|Ensalada César ligera con pollo
Hähnchen in Streifen schneiden, würzen und im Öl 7 Min. braten, bis es durch ist.|Corta el pollo en tiras, sazona y fríe 7 min en el aceite, hasta que esté bien cocido.
Brot würfeln und in derselben Pfanne 3 Min. rösten.|Corta el pan en cubos y tuéstalo 3 min en el mismo sartén.
Joghurt, Senf, Zitronensaft, Worcestersauce, gepressten Knoblauch und die Hälfte des Parmesans verrühren.|Mezcla el yogur, la mostaza, el jugo de limón, la salsa inglesa, el ajo machacado y la mitad del parmesano.
Salat zerkleinern und mit dem Dressing mischen.|Corta la lechuga y mézclala con el aderezo.
Hähnchen, Brot und restlichen Parmesan darauf verteilen.|Agrega el pollo, el pan y el resto del parmesano.
@turkeychili|chicken|30||putenhack 300,kidney 200,dosentomaten 400,paprika 1,zwiebel 1,knoblauch 2,kreuzkuemmel 2,rauchpaprika 2,rapsoel 1,joghurt 60,oregano 1,chili 0.5,kakao 0.5,tomatenmark 1,lorbeer 1
Puten-Bohnen-Topf|Guiso de pavo con frijoles
Zwiebel, Knoblauch und Paprika würfeln.|Pica la cebolla, el ajo y el pimiento.
Putenhack im Öl 6 Min. krümelig braten, bis nichts mehr rosa ist.|Fríe el pavo molido en el aceite 6 min, hasta que no quede nada rosado.
Zwiebel und Paprika 4 Min. mitbraten. Knoblauch, Tomatenmark, Gewürze und Kakao 1 Min. mitrösten.|Agrega la cebolla y el pimiento, cocina 4 min. Añade el ajo, el puré de tomate, las especias y el cacao y tuesta 1 min.
Tomaten, Bohnen und Lorbeer zugeben und 12 Min. köcheln.|Agrega el jitomate, los frijoles y el laurel y cocina 12 min.
Lorbeer entfernen und mit einem Klecks Joghurt servieren.|Retira el laurel y sirve con una cucharada de yogur.
@sweetpotato|chicken|30||huhn 350,suesskartoffel 400,brokkoli 250,rapsoel 1,rauchpaprika 1,joghurt 100,limette 0.5,knoblauch 2,kreuzkuemmel 1,zwiebel 0.5,thymian 0.5
Paprika-Hähnchen mit Süßkartoffel und Brokkoli|Pollo al pimentón con camote y brócoli
Süßkartoffel in 1,5-cm-Würfel schneiden und 8 Min. in Salzwasser kochen.|Corta el camote en cubos de 1.5 cm y cuécelo 8 min en agua con sal.
Brokkoli in Röschen zugeben und 4 Min. mitkochen, dann abgießen.|Agrega el brócoli en ramitos, cocina 4 min y escurre.
Hähnchen würfeln, mit Paprikapulver, Kreuzkümmel, Thymian und Salz würzen. Zwiebel und Knoblauch hacken.|Corta el pollo en cubos y sazona con pimentón, comino, tomillo y sal. Pica la cebolla y el ajo.
Zwiebel im Öl 3 Min. goldgelb braten, Hähnchen zugeben und 8 Min. braten, bis es durch ist.|Dora la cebolla 3 min en el aceite, agrega el pollo y fríelo 8 min, hasta que esté bien cocido.
Gemüse zugeben und 3 Min. mitbraten, bis es leicht gebräunt ist. Knoblauch in der letzten Minute mitrösten.|Agrega las verduras y dóralas 3 min. Añade el ajo en el último minuto.
Joghurt mit Limettensaft verrühren und dazu reichen.|Mezcla el yogur con jugo de limón y sirve al lado.
@tacoslettuce|chicken|20||putenhack 350,salat 200,mais 100,tomate 2,avocado 0.5,rzwiebel 0.5,limette 1,kreuzkuemmel 1,rapsoel 1,knoblauch 2,rauchpaprika 1,oregano 1,chili 0.5,tomatenmark 1
Salat-Wraps mit Putenhack und Avocado|Tacos de lechuga con pavo molido y aguacate
Salatblätter ablösen, waschen und trocknen.|Separa, lava y seca las hojas de lechuga.
Zwiebel fein würfeln und im Öl 2 Min. anbraten.|Pica la cebolla y sofríela 2 min en el aceite.
Hack mit gehacktem Knoblauch, Gewürzen und Salz 7 Min. krümelig braten, bis nichts mehr rosa ist.|Agrega la carne con el ajo picado, las especias y sal, cocina 7 min hasta que no quede nada rosado.
Tomatenmark 1 Min. mitrösten, dann Mais und 5 EL Wasser zugeben und 2 Min. saftig einkochen.|Agrega el puré de tomate y tuesta 1 min, luego añade el elote y 5 cdas de agua y cocina 2 min.
Tomaten und Avocado würfeln und mit Limettensaft mischen.|Pica el jitomate y el aguacate, mezcla con jugo de limón.
Salatblätter mit allem füllen.|Rellena las hojas con todo.
@calabacitaschicken|chicken|25|mx|huhn 350,zucchini 2,mais 120,tomate 2,zwiebel 0.5,knoblauch 2,feta 40,rapsoel 1,tortilla 4,jalapeno 1,kreuzkuemmel 0.5,koriander 2,oregano 0.5
Calabacitas con pollo|Calabacitas con pollo
Hähnchen, Zucchini, Tomaten und Zwiebel würfeln.|Corta en cubos el pollo, la calabacita, el jitomate y la cebolla.
Hähnchen salzen und im Öl 6 Min. anbraten.|Sala el pollo y fríelo 6 min en el aceite.
Zwiebel und gehackte Jalapeño 3 Min. mitbraten, gehackten Knoblauch, Oregano und Kreuzkümmel 1 Min. mitrösten.|Agrega la cebolla y el jalapeño picado, cocina 3 min. Añade el ajo picado, el orégano y el comino y tuesta 1 min.
Zucchini, Mais und Tomaten zugeben und zugedeckt 8 Min. garen, bis das Hähnchen durch ist.|Agrega la calabacita, el elote y el jitomate, tapa y cocina 8 min hasta que el pollo esté bien cocido.
Feta und Koriander darüber geben und mit warmen Tortillas servieren.|Agrega el queso desmoronado y el cilantro y sirve con tortillas calientes.
@mushroomturkey|chicken|20||pute 350,champignons 300,frischkaese 60,zwiebel 1,rapsoel 1,petersilie 2,nudeln 120,knoblauch 1,thymian 1,senf 2,bruehe 150,parmesan 15
Putengeschnetzeltes mit Champignons|Tiras de pavo con champiñones
Nudeln nach Packung kochen.|Cocina la pasta según el empaque.
Pute in Streifen, Champignons in Scheiben schneiden, Zwiebel würfeln.|Corta el pavo en tiras, los champiñones en láminas y pica la cebolla.
Pute salzen und im Öl 5 Min. scharf anbraten, dann herausnehmen.|Sala el pavo, fríelo 5 min a fuego alto en el aceite y retíralo.
Champignons 4 Min. ohne Rühren kräftig bräunen, dann Zwiebel 3 Min. mitbraten. Gehackten Knoblauch und Thymian in der letzten Minute zugeben.|Dora los champiñones 4 min sin mover, agrega la cebolla y cocina 3 min. Añade el ajo picado y el tomillo en el último minuto.
Mit der Brühe ablöschen, Frischkäse, Parmesan und Senf einrühren, Pute zugeben und 3 Min. köcheln, bis sie durch ist.|Agrega el caldo y despega lo dorado, incorpora el queso crema, el parmesano y la mostaza, regresa el pavo y cocina 3 min hasta que esté bien cocido.
Mit Petersilie bestreuen und mit Nudeln servieren.|Espolvorea perejil y sirve con la pasta.
@curry|chicken|25||huhn 350,reis 120,spinat 150,dosentomaten 200,joghurt 120,zwiebel 1,ingwer 2,knoblauch 2,kreuzkuemmel 1,rapsoel 1,garam 2,kurkuma 0.5,chili 0.5,tomatenmark 1,koriander 2
Schnelles Joghurt-Curry mit Hähnchen|Curry rápido de pollo con yogur
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Zwiebel und Knoblauch hacken und mit Ingwer im Öl 4 Min. anbraten. Tomatenmark, Garam Masala, Kreuzkümmel, Kurkuma und Chili 1 Min. mitrösten.|Pica la cebolla y el ajo, sofríe 4 min con el jengibre. Agrega el puré de tomate, el garam masala, el comino, la cúrcuma y el chile, tuesta 1 min.
Hähnchen würfeln, salzen und 5 Min. mitbraten.|Agrega el pollo en cubos con sal y cocina 5 min.
Tomaten zugeben und 6 Min. köcheln, bis das Hähnchen durch ist.|Agrega el jitomate y cocina 6 min, hasta que el pollo esté bien cocido.
Spinat unterheben und zusammenfallen lassen.|Incorpora la espinaca y deja que se reduzca.
Vom Herd nehmen, Joghurt löffelweise einrühren und mit Koriander und Reis servieren.|Retira del fuego, agrega el yogur poco a poco y sirve con cilantro y arroz.
@picadillo|beef|30|mx|hack 300,kartoffel 250,moehre 1,dosentomaten 300,zwiebel 0.5,knoblauch 2,rosinen 1,oliven 30,kreuzkuemmel 1,lorbeer 1,zimt 0.5,worcester 2,bruehe 150
Picadillo|Picadillo
Kartoffeln und Möhre in kleine Würfel schneiden, Zwiebel und Knoblauch hacken.|Corta la papa y la zanahoria en cubos pequeños, pica la cebolla y el ajo.
Hack ohne Öl 6 Min. kräftig bräunen, bis nichts mehr rosa ist.|Dora la carne sin aceite 6 min, hasta que no quede nada rosado.
Zwiebel 3 Min. mitbraten, dann Knoblauch, Kreuzkümmel und Zimt 1 Min. mitrösten.|Agrega la cebolla y cocina 3 min, luego añade el ajo, el comino y la canela y tuesta 1 min.
Tomaten, Kartoffeln, Möhre, Lorbeer, Worcestersauce, Rosinen und Brühe zugeben.|Agrega el jitomate, la papa, la zanahoria, el laurel, la salsa inglesa, las pasas y el caldo.
Zugedeckt 15 Min. köcheln, bis die Kartoffeln weich sind.|Tapa y cocina 15 min, hasta que la papa esté suave.
Oliven einrühren, abschmecken und Lorbeer entfernen.|Agrega las aceitunas, ajusta la sal y retira el laurel.
@albondigas|beef|30|mx|hack 300,ei 1,hafer 25,dosentomaten 400,chipotle 2,zwiebel 0.5,knoblauch 4,rapsoel 1,reis 100,kreuzkuemmel 2,oregano 1,minze 1,bruehe 100
Albóndigas al chipotle|Albóndigas al chipotle
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Knoblauch hacken. Hack mit Ei, Haferflocken, Minze, der Hälfte von Knoblauch und Kreuzkümmel, Salz und Pfeffer nur kurz verkneten, sonst werden die Bällchen fest.|Pica el ajo. Mezcla la carne con el huevo, la avena, la hierbabuena, la mitad del ajo y del comino, sal y pimienta, solo lo necesario para que no queden duras.
12 kleine Bällchen formen.|Forma 12 albóndigas pequeñas.
Bällchen in der Hälfte des Öls 4 Min. rundum anbraten und herausnehmen.|Dora las albóndigas 4 min en la mitad del aceite y retíralas.
Zwiebel fein hacken und im restlichen Öl 5 Min. braten, bis die Ränder braun sind. Restlichen Knoblauch und Kreuzkümmel mit dem Oregano 1 Min. mitrösten.|Pica fina la cebolla y sofríela 5 min en el resto del aceite, hasta que se doren las orillas. Agrega el resto del ajo y del comino con el orégano y tuesta 1 min.
Chipotles fein hacken, mit Tomaten und Brühe zugeben und die Sauce aufkochen.|Pica finos los chipotles, agrégalos con el jitomate y el caldo y deja que hierva la salsa.
Bällchen einlegen und zugedeckt 12 Min. sanft garen, ohne zu rühren, bis sie innen nicht mehr rosa sind.|Agrega las albóndigas, tapa y cocina 12 min a fuego bajo sin mover, hasta que no estén rosadas por dentro.
Mit Reis servieren.|Sirve con arroz.
@burgerbowl|beef|25||hack 280,kartoffel 350,gouda 40,salat 150,tomate 2,rzwiebel 0.5,joghurt 100,senf 2,tomatenmark 1,rapsoel 0.5,gurkenglas 80,rauchpaprika 1,worcester 2
Burger-Bowl mit Gouda|Bowl de hamburguesa con gouda
Kartoffeln in kleine Würfel schneiden und 12 Min. in Salzwasser kochen.|Corta las papas en cubos pequeños y cuécelas 12 min en agua con sal.
Hack 7 Min. kräftig bräunen, bis nichts mehr rosa ist. Tomatenmark 1 Min. mitrösten und mit Worcestersauce, Salz und Pfeffer würzen.|Dora la carne 7 min, hasta que no quede nada rosado. Agrega el puré de tomate, tuesta 1 min y sazona con salsa inglesa, sal y pimienta.
Joghurt, Senf, Paprikapulver und 1 EL Gurkenwasser aus dem Glas zur Burgersauce verrühren.|Mezcla el yogur, la mostaza, el pimentón y 1 cda del líquido de los pepinillos para la salsa.
Salat, Tomaten, Zwiebel und Gewürzgurken klein schneiden.|Pica la lechuga, el jitomate, la cebolla y los pepinillos.
Kartoffeln abgießen und im Öl 4 Min. bräunen.|Escurre las papas y dóralas 4 min en el aceite.
Alles schichten, Gouda über das heiße Hack streuen und Sauce darüber geben.|Arma los tazones, pon el gouda sobre la carne caliente y agrega la salsa.
@pepperpan|beef|30||hack 300,paprika 3,dosentomaten 300,reis 100,zwiebel 1,gouda 40,rauchpaprika 1,knoblauch 2,oregano 1,worcester 2,bruehe 300,tomatenmark 1,petersilie 2
Paprika-Hack-Pfanne mit Käse|Sartén de carne con pimiento y queso
Paprika und Zwiebel würfeln, Knoblauch hacken.|Corta el pimiento y la cebolla en cubos y pica el ajo.
Hack 6 Min. krümelig braten, bis nichts mehr rosa ist.|Fríe la carne 6 min, hasta que no quede nada rosado.
Paprika und Zwiebel 4 Min. mitbraten, dann Knoblauch, Tomatenmark, Paprikapulver und Oregano 1 Min. mitrösten.|Agrega el pimiento y la cebolla, cocina 4 min. Añade el ajo, el puré de tomate, el pimentón y el orégano y tuesta 1 min.
Reis, Tomaten, Brühe und Worcestersauce zugeben.|Agrega el arroz, el jitomate, el caldo y la salsa inglesa.
Zugedeckt 14 Min. bei kleiner Hitze garen.|Tapa y cocina 14 min a fuego bajo.
Vom Herd nehmen, Gouda darüber streuen, zugedeckt 3 Min. ruhen lassen und mit Petersilie bestreuen.|Retira del fuego, espolvorea el gouda, tapa y deja reposar 3 min. Termina con perejil.
@zucchinipan|beef|25||hack 300,zucchini 2,kirschtomaten 200,feta 60,zwiebel 1,knoblauch 2,oregano 1,brot 2,tomatenmark 1,rauchpaprika 1
Zucchini-Hack-Pfanne mit Feta|Sartén de calabacita con carne y feta
Zucchini in Halbmonde schneiden, Zwiebel und Knoblauch hacken.|Corta la calabacita en medias lunas, pica la cebolla y el ajo.
Hack 6 Min. krümelig braten, bis nichts mehr rosa ist.|Fríe la carne 6 min, hasta que no quede nada rosado.
Zwiebel 3 Min. mitbraten, dann Knoblauch, Tomatenmark und Paprikapulver 1 Min. mitrösten.|Agrega la cebolla y cocina 3 min, luego añade el ajo, el puré de tomate y el pimentón y tuesta 1 min.
Zucchini zugeben und bei starker Hitze 4 Min. braten, damit sie bissfest bleibt und kein Wasser zieht.|Agrega la calabacita y saltea 4 min a fuego alto, para que quede firme y no suelte agua.
Tomaten halbieren, mit Oregano zugeben und 3 Min. schmoren.|Agrega los jitomates en mitades y el orégano, cocina 3 min.
Feta darüber bröseln und mit Brot servieren.|Desmorona el feta encima y sirve con pan.
@beefbroccoli|beef|25||rind 350,brokkoli 350,reis 120,sojasauce 3,ingwer 2,knoblauch 2,honig 1,rapsoel 1,staerke 2,sesamoel 0.5,bruehe 100
Rindfleisch mit Brokkoli und Reis|Res con brócoli y arroz
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Rindfleisch quer zur Faser in dünne Streifen schneiden.|Corta la carne en tiras delgadas, en contra de la fibra.
Fleisch mit 1 EL Sojasauce und der Hälfte der Stärke mischen, so bleibt es zart. Restliche Sojasauce und Stärke mit Honig und Brühe verrühren. Knoblauch hacken.|Mezcla la carne con 1 cda de soya y la mitad de la fécula para que quede suave. Aparte mezcla el resto de la soya y la fécula con la miel y el caldo. Pica el ajo.
Brokkoli mit 5 EL Wasser zugedeckt 5 Min. dämpfen und herausnehmen.|Cocina el brócoli tapado con 5 cdas de agua, 5 min, y retíralo.
Fleisch im heißen Öl verteilen und 1 Min. ohne Rühren bräunen. Knoblauch und Ingwer zugeben und 1 bis 2 Min. unter Rühren braten.|Extiende la carne en el aceite muy caliente y dórala 1 min sin mover. Agrega el ajo y el jengibre y saltea de 1 a 2 min.
Brokkoli und Sauce zugeben, 1 Min. sämig einkochen, mit Sesamöl abrunden und mit Reis servieren.|Agrega el brócoli y la salsa, cocina 1 min hasta que espese, añade el aceite de ajonjolí y sirve con arroz.
@bolognese|beef|30||hack 280,nudeln 130,dosentomaten 400,moehre 1,zwiebel 1,knoblauch 2,tomatenmark 1,parmesan 20,oregano 1,worcester 2,balsamico 1,bruehe 100,lorbeer 1,thymian 0.5
Schnelle Vollkorn-Bolognese|Boloñesa integral rápida
Zwiebel, Knoblauch und Möhre fein würfeln.|Pica finamente la cebolla, el ajo y la zanahoria.
Hack 6 Min. kräftig bräunen, bis nichts mehr rosa ist.|Dora la carne 6 min, hasta que no quede nada rosado.
Zwiebel und Möhre 4 Min. mitbraten, dann Knoblauch und Tomatenmark 1 Min. mitrösten.|Agrega la cebolla y la zanahoria, cocina 4 min. Añade el ajo y el puré de tomate y tuesta 1 min.
Tomaten, Brühe, Worcestersauce, Balsamico, Oregano, Thymian und Lorbeer zugeben und 14 Min. offen köcheln.|Agrega el jitomate, el caldo, la salsa inglesa, el balsámico, el orégano, el tomillo y el laurel, cocina 14 min sin tapar.
Inzwischen Nudeln 1 Min. kürzer als auf der Packung kochen und eine Tasse Kochwasser aufheben.|Mientras tanto, cuece la pasta 1 min menos de lo indicado y guarda una taza del agua.
Lorbeer entfernen, Nudeln mit einem Schuss Kochwasser 1 Min. in der Sauce schwenken, bis sie glänzen, und mit Parmesan servieren.|Retira el laurel, mezcla la pasta con la salsa y un chorrito del agua 1 min, hasta que brille, y sirve con parmesano.
@bisteces|beef|25|mx|rind 350,dosentomaten 300,zwiebel 1,jalapeno 1,knoblauch 2,koriander 2,rapsoel 1,sbohnen 160,tortilla 4,kreuzkuemmel 1,worcester 2
Bistec a la mexicana|Bistec a la mexicana
Rindfleisch in dünne Streifen schneiden, mit Kreuzkümmel, Salz und Pfeffer würzen.|Corta la carne en tiras delgadas y sazona con comino, sal y pimienta.
Zwiebel, Knoblauch und Jalapeño hacken.|Pica la cebolla, el ajo y el jalapeño.
Fleisch im Öl 3 Min. scharf anbraten und herausnehmen.|Fríe la carne 3 min a fuego alto en el aceite y retírala.
Zwiebel und Jalapeño 3 Min. braten, Knoblauch 1 Min. mitrösten.|Sofríe la cebolla y el jalapeño 3 min, agrega el ajo y tuesta 1 min.
Tomaten und Worcestersauce zugeben und 6 Min. einkochen.|Agrega el jitomate y la salsa inglesa y cocina 6 min.
Fleisch 2 Min. in der Sauce erwärmen und Koriander zugeben.|Regresa la carne 2 min a la salsa y agrega el cilantro.
Mit warmen Bohnen und Tortillas servieren.|Sirve con frijoles calientes y tortillas.
@steaksalad|beef|20||rind 350,salat 200,kirschtomaten 200,mais 100,avocado 0.5,limette 1,olivenoel 1,koriander 1,kreuzkuemmel 1,rauchpaprika 1,honig 1,knoblauch 1,chili 0.5,rzwiebel 0.5,kuerbiskerne 1
Steak-Salat mit Mais und Limette|Ensalada de bistec con elote y limón
Fleisch trocken tupfen und mit Kreuzkümmel, Paprikapulver, Chili, Salz und Pfeffer einreiben.|Seca la carne y úntala con comino, pimentón, chile, sal y pimienta.
In einer heißen Pfanne mit der Hälfte des Öls 3 Min. pro Seite braten.|Fríela en un sartén muy caliente con la mitad del aceite, 3 min por lado.
Fleisch 5 Min. ruhen lassen.|Deja reposar la carne 5 min.
Salat, Tomaten, Zwiebel und Avocado klein schneiden und mit Mais mischen.|Pica la lechuga, los jitomates, la cebolla y el aguacate y mezcla con el elote.
Limettensaft, restliches Öl, Honig, gepressten Knoblauch, Koriander und Salz verrühren und unterheben.|Mezcla jugo de limón, el resto del aceite, la miel, el ajo machacado, cilantro y sal, y agrega a la ensalada.
Fleisch quer zur Faser in dünne Scheiben schneiden, darauf legen und mit Kürbiskernen bestreuen.|Corta la carne en rebanadas delgadas contra la fibra, ponla encima y espolvorea las pepitas.
@cabbagebeef|beef|25||hack 320,weisskohl 500,moehre 2,sojasauce 2,ingwer 2,knoblauch 2,lauchzwiebel 3,reis 80,sesamoel 1,essig 1,chili 0.5,honig 1
Kohlpfanne mit Hack und Ingwer|Col salteada con carne y jengibre
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Kohl in feine Streifen schneiden, Möhren raspeln.|Corta la col en tiras finas y ralla las zanahorias.
Hack 6 Min. kräftig bräunen, bis nichts mehr rosa ist.|Dora la carne 6 min, hasta que no quede nada rosado.
Ingwer, gehackten Knoblauch und Chili 1 Min. mitbraten.|Agrega el jengibre, el ajo picado y el chile, cocina 1 min.
Kohl und Möhren zugeben und 8 Min. braten.|Agrega la col y las zanahorias, cocina 8 min.
Sojasauce, Essig, Honig und Sesamöl unterrühren und mit Frühlingszwiebeln und Reis servieren.|Incorpora la soya, el vinagre, la miel y el aceite de ajonjolí y sirve con cebollita y arroz.
@frikadellen|beef|30||hack 300,ei 1,hafer 30,zwiebel 0.5,senf 2,kartoffel 350,gurke 1,joghurt 100,rapsoel 1,majoran 1,rauchpaprika 1,milch 40,essig 1,knoblauch 1,tomatenmark 1
Leichte Frikadellen mit Gurkensalat|Tortitas de carne con ensalada de pepino
Kartoffeln in Stücke schneiden und 15 Min. in Salzwasser kochen.|Corta las papas en trozos y cuécelas 15 min en agua con sal.
Zwiebel und Knoblauch fein hacken und in etwas Öl 3 Min. glasig braten. Haferflocken in der Milch einweichen.|Pica finos la cebolla y el ajo y sofríelos 3 min en un poco del aceite. Remoja la avena en la leche.
Hack mit Ei, Haferflocken, Zwiebelmischung, Senf, Tomatenmark, Majoran, Paprikapulver, Salz und Pfeffer verkneten.|Mezcla la carne con el huevo, la avena, la cebolla con ajo, la mostaza, el puré de tomate, la mejorana, el pimentón, sal y pimienta.
6 flache Frikadellen formen.|Forma 6 tortitas planas.
Im restlichen Öl 5 Min. pro Seite braten, bis sie innen nicht mehr rosa sind.|Fríelas en el resto del aceite 5 min por lado, hasta que no estén rosadas por dentro.
Gurke hobeln und mit Joghurt, Essig, Salz und Pfeffer mischen.|Rebana el pepino y mézclalo con yogur, vinagre, sal y pimienta.
Alles zusammen anrichten.|Sirve todo junto.
@cauliflowerbeef|beef|30||hack 300,blumenkohl 500,dosentomaten 300,zwiebel 1,mozzarella 60,kreuzkuemmel 1,petersilie 2,knoblauch 2,rauchpaprika 1,tomatenmark 1,chili 0.5,oregano 0.5
Blumenkohl-Hack-Pfanne mit Mozzarella|Coliflor con carne y mozzarella
Blumenkohl in kleine Röschen teilen, Zwiebel und Knoblauch hacken.|Separa la coliflor en ramitos pequeños, pica la cebolla y el ajo.
Hack 6 Min. krümelig braten, bis nichts mehr rosa ist.|Fríe la carne 6 min, hasta que no quede nada rosado.
Zwiebel 3 Min. mitbraten, dann Knoblauch, Tomatenmark und Gewürze 1 Min. mitrösten.|Agrega la cebolla y cocina 3 min, luego añade el ajo, el puré de tomate y las especias y tuesta 1 min.
Blumenkohl und Tomaten zugeben und zugedeckt 10 Min. garen.|Agrega la coliflor y el jitomate, tapa y cocina 10 min.
Mozzarella darüber zupfen und 2 Min. schmelzen lassen.|Reparte la mozzarella y deja fundir 2 min.
Mit Petersilie bestreuen.|Espolvorea perejil.
@beefbeans|beef|30||hack 280,kidney 200,mais 80,dosentomaten 400,zwiebel 1,knoblauch 2,kakao 0.5,kreuzkuemmel 2,chili 0.5,rauchpaprika 1,oregano 1,tomatenmark 1,limette 0.5
Hack-Bohnen-Topf mit Kakao|Guiso de carne y frijoles con cacao
Zwiebel und Knoblauch hacken.|Pica la cebolla y el ajo.
Hack 6 Min. kräftig bräunen, bis nichts mehr rosa ist.|Dora la carne 6 min, hasta que no quede nada rosado.
Zwiebel 3 Min. mitbraten, dann Knoblauch, Tomatenmark und Gewürze 1 Min. mitrösten.|Agrega la cebolla y cocina 3 min, luego añade el ajo, el puré de tomate y las especias y tuesta 1 min.
Tomaten und Kakao einrühren und 10 Min. köcheln.|Agrega el jitomate y el cacao, cocina 10 min.
Bohnen und Mais zugeben, 3 Min. erwärmen und mit Limettensaft abschmecken.|Agrega los frijoles y el elote, calienta 3 min y termina con jugo de limón.
@kofta|beef|25||hack 300,couscous 100,joghurt 150,gurke 0.5,tomate 2,petersilie 4,kreuzkuemmel 1,knoblauch 2,zitrone 1,rauchpaprika 1,minze 2,zwiebel 0.5,zimt 0.5
Köfte mit Couscous und Joghurt|Kofta con cuscús y yogur
Couscous nach Packung zubereiten.|Prepara el cuscús según el empaque.
Zwiebel fein reiben. Hack mit Zwiebel, Kreuzkümmel, Paprikapulver, Zimt, der Hälfte von Knoblauch und Petersilie, Salz und Pfeffer verkneten.|Ralla fina la cebolla. Mezcla la carne con la cebolla, comino, pimentón, canela, la mitad del ajo y del perejil, sal y pimienta.
8 längliche Röllchen formen.|Forma 8 rollitos alargados.
In einer beschichteten Pfanne 10 Min. rundum braten, bis sie innen nicht mehr rosa sind.|Fríelos 10 min en un sartén antiadherente, hasta que no estén rosados por dentro.
Gurke, Tomaten und restliche Petersilie hacken und mit der Hälfte des Zitronensafts unter den Couscous mischen.|Pica el pepino, el jitomate y el resto del perejil, mezcla con el cuscús y la mitad del jugo de limón.
Joghurt mit Minze, restlichem Knoblauch, Zitronensaft und Salz verrühren und dazu servieren.|Mezcla el yogur con la hierbabuena, el resto del ajo y del jugo de limón y sal, y sirve al lado.
@papasconcarne|beef|30|mx|hack 320,kartoffel 350,jalapeno 1,zwiebel 1,tomate 2,koriander 2,sbohnen 120,knoblauch 2,kreuzkuemmel 1,oregano 1,tomatenmark 1,bruehe 150
Carne molida con papas|Carne molida con papas
Kartoffeln in 1-cm-Würfel schneiden, Zwiebel, Knoblauch, Tomaten und Jalapeño hacken.|Corta la papa en cubos de 1 cm, pica la cebolla, el ajo, el jitomate y el jalapeño.
Hack 6 Min. kräftig bräunen, bis nichts mehr rosa ist.|Dora la carne 6 min, hasta que no quede nada rosado.
Zwiebel und Jalapeño 3 Min. mitbraten, dann Knoblauch, Tomatenmark, Kreuzkümmel und Oregano 1 Min. mitrösten.|Agrega la cebolla y el jalapeño, cocina 3 min. Añade el ajo, el puré de tomate, el comino y el orégano y tuesta 1 min.
Tomaten, Kartoffeln und Brühe zugeben und zugedeckt 12 Min. garen.|Agrega el jitomate, la papa y el caldo, tapa y cocina 12 min.
Bohnen unterheben, erwärmen und mit Koriander servieren.|Agrega los frijoles, calienta y sirve con cilantro.
@stroganoff|beef|25||rind 350,champignons 300,zwiebel 1,joghurt 120,senf 2,nudeln 120,rapsoel 1,petersilie 1,knoblauch 1,rauchpaprika 1,worcester 2,staerke 1,bruehe 150,essig 0.5
Leichtes Bœuf Stroganoff|Stroganoff ligero de res
Nudeln nach Packung kochen.|Cocina la pasta según el empaque.
Fleisch in dünne Streifen, Champignons in Scheiben schneiden, Zwiebel würfeln.|Corta la carne en tiras delgadas, los champiñones en láminas y pica la cebolla.
Fleisch im heißen Öl 3 Min. anbraten und herausnehmen.|Fríe la carne 3 min en el aceite caliente y retírala.
Champignons 4 Min. kräftig bräunen, dann Zwiebel 3 Min. mitbraten. Gehackten Knoblauch und Paprikapulver in der letzten Minute zugeben.|Dora los champiñones 4 min, agrega la cebolla y cocina 3 min. Añade el ajo picado y el pimentón en el último minuto.
Mit dem Essig ablöschen. Stärke in der kalten Brühe glatt rühren, mit Worcestersauce zugeben und 2 Min. köcheln.|Agrega el vinagre y despega lo dorado del sartén. Disuelve la fécula en el caldo frío, añade con la salsa inglesa y cocina 2 min.
Vom Herd nehmen. Joghurt und Senf mit 3 EL heißer Sauce verrühren und unterheben, so gerinnt nichts.|Retira del fuego. Mezcla el yogur y la mostaza con 3 cdas de salsa caliente e incorpora, así no se corta.
Fleisch zugeben und mit Petersilie über die Nudeln geben.|Regresa la carne y sirve sobre la pasta con perejil.
@veracruz|fish|30|mx|kabeljau 400,tomate 4,zwiebel 1,knoblauch 2,oliven 60,kapern 1,jalapenoglas 1,oregano 1,lorbeer 1,olivenoel 1.5,reis 120
Pescado a la veracruzana|Pescado a la veracruzana
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Zwiebel in Streifen, Tomaten in Würfel schneiden, Knoblauch hacken.|Corta la cebolla en tiras, el jitomate en cubos y pica el ajo.
Zwiebel im Öl 4 Min. goldgelb braten, Knoblauch und Oregano 1 Min. mitrösten.|Dora la cebolla 4 min en el aceite, agrega el ajo y el orégano y tuesta 1 min.
Tomaten und Lorbeer zugeben und 8 Min. köcheln.|Agrega el jitomate y el laurel, cocina 8 min.
Oliven, Kapern und Jalapeños einrühren.|Agrega las aceitunas, las alcaparras y los jalapeños.
Fisch salzen, einlegen und zugedeckt 8 Min. garen, bis er leicht zerfällt.|Agrega el pescado con sal, tapa y cocina 8 min, hasta que se desmenuce fácil.
Lorbeer entfernen und mit Reis servieren.|Retira el laurel y sirve con arroz.
@camarones|fish|20|mx|garnelen 400,knoblauch 6,olivenoel 1,limette 1,chili 0.5,petersilie 2,reis 120,butter 1,rauchpaprika 1
Camarones al ajillo mit Reis|Camarones al ajillo con arroz
Reis nach Packung kochen.|Cocina el arroz según el empaque.
Garnelen trocken tupfen und salzen.|Seca los camarones y ponles sal.
Knoblauch in Scheiben mit Chiliflocken und Paprikapulver in Öl und Butter 2 Min. sanft anbraten, er darf nicht dunkel werden.|Dora el ajo en láminas con el chile y el pimentón en el aceite y la mantequilla, 2 min a fuego bajo, sin que se queme.
Garnelen zugeben und 2 Min. pro Seite braten, bis sie rosa und fest sind.|Agrega los camarones y cocina 2 min por lado, hasta que estén rosados y firmes.
Limettensaft und Petersilie zugeben und mit Reis servieren.|Agrega jugo de limón y perejil y sirve con arroz.
@salmon|fish|20||lachs 300,avocado 0.5,gurke 1,limette 1,honig 1,koriander 1,rapsoel 0.5,knoblauch 1,rauchpaprika 1,kreuzkuemmel 0.5,feta 30,chipotle 1,sojasauce 0.5
Lachs mit Chili-Limette und Avocado-Gurken-Salat|Salmón con chile y limón y ensalada de aguacate y pepino
Gurke und Avocado würfeln, mit halbem Limettensaft, Kreuzkümmel, Koriander, Feta und Salz mischen.|Corta el pepino y el aguacate, mezcla con la mitad del jugo de limón, comino, cilantro, feta y sal.
Restlichen Limettensaft mit Honig, Sojasauce und fein gehackter Chipotle verrühren, Knoblauch fein hacken.|Mezcla el resto del jugo de limón con miel, soya y el chipotle picado, y pica fino el ajo.
Lachs mit Paprikapulver und Salz würzen und im Öl 4 Min. pro Seite braten.|Sazona el salmón con pimentón y sal y fríelo en el aceite 4 min por lado.
Knoblauch neben dem Lachs 30 Sek. anrösten, Sauce zugeben und den Lachs 30 Sek. glasieren.|Dora el ajo 30 s junto al salmón, agrega la salsa y deja glasear 30 s.
Mit dem Salat anrichten.|Sirve con la ensalada.
@lentilpasta|fish|20||linsenpasta 140,thunfisch 150,dosentomaten 400,zwiebel 1,knoblauch 2,kapern 1,olivenoel 1,basilikum 2,oliven 40,chili 0.5,tomatenmark 1,zitrone 0.5
Rote-Linsen-Pasta mit Thunfisch|Pasta de lenteja roja con atún
Nudeln nach Packung kochen, eine Tasse Kochwasser aufheben.|Cuece la pasta según el paquete y guarda una taza del agua.
Zwiebel hacken und im Öl 4 Min. goldgelb braten. Gehackten Knoblauch, Chili und Tomatenmark 1 Min. mitrösten.|Pica la cebolla y dórala 4 min en el aceite. Agrega el ajo picado, el chile y el puré de tomate y tuesta 1 min.
Tomaten zugeben und 8 Min. köcheln.|Agrega el jitomate y cocina 8 min.
Thunfisch, Kapern und Oliven unterheben, erwärmen und mit Zitronensaft abschmecken.|Agrega el atún, las alcaparras y las aceitunas, calienta y termina con jugo de limón.
Nudeln mit einem Schuss Kochwasser in der Sauce schwenken und mit Basilikum servieren.|Mezcla la pasta con la salsa y un chorrito del agua y sirve con albahaca.
@tunabeans|fish|10||thunfisch 200,wbohnen 240,rzwiebel 0.5,tomate 2,petersilie 3,zitrone 1,olivenoel 1,senf 1,trockentomaten 30
Thunfisch-Bohnen-Salat|Ensalada de atún con alubias
Bohnen abspülen und abtropfen lassen.|Enjuaga y escurre las alubias.
Zwiebel in feine Ringe schneiden und im Zitronensaft mit etwas Salz ziehen lassen, das macht sie mild.|Corta la cebolla en aros finos y déjala reposar en el jugo de limón con un poco de sal para suavizarla.
Frische Tomaten würfeln, getrocknete in Streifen schneiden. Senf, Öl und Pfeffer unter die Zwiebel rühren.|Corta el jitomate en cubos y los deshidratados en tiras. Mezcla la mostaza, el aceite y pimienta con la cebolla.
Alles mit Thunfisch und Petersilie vermengen.|Mezcla todo con el atún y el perejil.
@tostadas|fish|15|mx|thunfisch 220,tortilla 6,joghurt 80,chipotle 1,avocado 0.5,rzwiebel 0.5,salat 60,limette 1,sojasauce 0.5,koriander 2,tomate 1,jalapenoglas 1
Tostadas de atún con chipotle|Tostadas de atún con chipotle
Backofen auf 200 °C vorheizen und die Tortillas darin 8 Min. knusprig backen.|Precalienta el horno a 200 °C y hornea las tortillas 8 min, hasta que estén crujientes.
Chipotle fein hacken und mit Joghurt, Sojasauce und halbem Limettensaft verrühren.|Pica el chipotle y mézclalo con yogur, soya y la mitad del jugo de limón.
Tomate entkernen und mit Zwiebel und Jalapeños fein hacken. Mit Thunfisch und Koriander unterheben.|Quita las semillas al jitomate y pícalo fino con la cebolla y los jalapeños. Incorpora con el atún y el cilantro.
Tostadas mit Salat, Thunfisch und Avocado belegen.|Cubre las tostadas con lechuga, atún y aguacate.
Mit restlicher Limette beträufeln und sofort essen, solange sie knusprig sind.|Rocía el resto del limón y come enseguida, mientras estén crujientes.
@fishtacos|fish|25|mx|seelachs 400,tortilla 6,weisskohl 200,joghurt 100,limette 1,jalapeno 1,koriander 2,rapsoel 1,rauchpaprika 1,knoblauch 1,kreuzkuemmel 1
Tacos de pescado, gebraten statt frittiert|Tacos de pescado a la plancha
Kohl fein hobeln, mit halbem Limettensaft und Salz kneten.|Ralla la col y masajéala con la mitad del jugo de limón y sal.
Joghurt mit gehackter Jalapeño, gepresstem Knoblauch, Koriander und Salz verrühren.|Mezcla el yogur con el jalapeño picado, ajo machacado, cilantro y sal.
Fisch trocken tupfen, in Stücke schneiden, mit Paprikapulver, Kreuzkümmel und Salz würzen.|Seca el pescado, córtalo en trozos y sazona con pimentón, comino y sal.
Im Öl 3 Min. pro Seite braten, bis er leicht zerfällt.|Fríelo en el aceite 3 min por lado, hasta que se desmenuce fácil.
Tortillas in einer trockenen Pfanne je 1 Min. pro Seite erwärmen.|Calienta las tortillas en un comal o sartén seco, 1 min por lado.
Mit Kohl, Fisch, Sauce und restlicher Limette füllen.|Rellena con col, pescado, salsa y el resto del limón.
@codpotato|fish|30||kabeljau 400,kartoffel 400,spinat 250,knoblauch 2,joghurt 100,senf 2,olivenoel 1,zitrone 0.5,honig 1,petersilie 2
Kabeljau mit Spinat und Senf-Joghurt|Bacalao con espinaca y salsa de mostaza
Kartoffeln in Stücke schneiden und 15 Min. in Salzwasser kochen.|Corta las papas en trozos y cuécelas 15 min en agua con sal.
Joghurt mit Senf, Honig, etwas Zitronensaft, Petersilie, Salz und Pfeffer verrühren.|Mezcla el yogur con la mostaza, la miel, un poco de jugo de limón, perejil, sal y pimienta.
Fisch trocken tupfen, salzen und im halben Öl 4 Min. pro Seite braten, bis er leicht zerfällt. Mit restlichem Zitronensaft beträufeln.|Seca el pescado, sálalo y fríelo en la mitad del aceite 4 min por lado, hasta que se desmenuce fácil. Rocía el resto del jugo de limón.
Gehackten Knoblauch im restlichen Öl 30 Sek. anrösten, dann den Spinat 3 Min. dünsten.|Dora el ajo picado 30 s en el resto del aceite y saltea la espinaca 3 min.
Alles mit der Senfsauce servieren.|Sirve todo con la salsa de mostaza.
@shrimpquinoa|fish|25||garnelen 350,quinoa 120,paprika 1,mais 80,limette 1,avocado 0.5,koriander 2,olivenoel 0.5,knoblauch 1,kreuzkuemmel 1,rauchpaprika 1,chili 0.5,honig 1,rzwiebel 0.5
Garnelen-Quinoa-Bowl|Bowl de camarón y quinoa
Quinoa heiß abspülen, 2 Min. trocken im Topf rösten und nach Packung 15 Min. kochen.|Enjuaga la quinoa con agua caliente, tuéstala 2 min en la olla sin aceite y cuécela 15 min según el paquete.
Paprika und Avocado würfeln, Zwiebel fein hacken.|Corta el pimiento y el aguacate en cubos y pica fina la cebolla.
Garnelen mit gepresstem Knoblauch, Gewürzen und Salz mischen und im Öl 2 Min. pro Seite braten, bis sie rosa und fest sind.|Mezcla los camarones con ajo machacado, las especias y sal, fríelos en el aceite 2 min por lado, hasta que estén rosados y firmes.
Limettensaft, Honig, Koriander und Salz verrühren und mit Quinoa, Paprika, Zwiebel und Mais mischen.|Mezcla jugo de limón, miel, cilantro y sal, y revuelve con la quinoa, el pimiento, la cebolla y el elote.
Garnelen und Avocado darauf geben.|Agrega los camarones y el aguacate encima.
@salmonlentils|fish|30||lachs 250,linsen 120,spinat 150,moehre 1,zwiebel 0.5,zitrone 0.5,bruehe 350,senf 2,knoblauch 1,thymian 1,olivenoel 0.5
Lachs auf roten Linsen|Salmón sobre lentejas rojas
Zwiebel und Möhre fein würfeln und im Öl 4 Min. anbraten. Gehackten Knoblauch und Thymian 1 Min. mitrösten.|Pica la cebolla y la zanahoria y sofríe 4 min en el aceite. Agrega el ajo picado y el tomillo y tuesta 1 min.
Linsen und Brühe zugeben und 12 Min. köcheln, bis die Linsen weich sind.|Agrega las lentejas y el caldo y cocina 12 min, hasta que estén suaves.
Lachs salzen und ohne Öl in einer beschichteten Pfanne 4 Min. pro Seite braten.|Sala el salmón y fríelo sin aceite en un sartén antiadherente, 4 min por lado.
Spinat und Senf unter die Linsen rühren.|Agrega la espinaca y la mostaza a las lentejas.
Lachs darauf setzen und mit Zitronensaft beträufeln.|Pon el salmón encima y rocía jugo de limón.
@shrimptomato|fish|20||garnelen 350,dosentomaten 400,feta 70,zwiebel 1,knoblauch 2,oregano 1,olivenoel 1,brot 2,chili 0.5,honig 1,petersilie 2,zitrone 0.5,oliven 30
Garnelen in Tomaten-Feta-Sauce|Camarones en salsa de jitomate y feta
Zwiebel hacken und im Öl 4 Min. goldgelb braten. Gehackten Knoblauch, Oregano und Chili 1 Min. mitrösten.|Pica la cebolla y dórala 4 min en el aceite. Agrega el ajo picado, el orégano y el chile y tuesta 1 min.
Tomaten, Oliven und Honig zugeben und 8 Min. einkochen.|Agrega el jitomate, las aceitunas y la miel, cocina 8 min.
Garnelen einlegen und 4 Min. garen, bis sie rosa und fest sind.|Agrega los camarones y cocina 4 min, hasta que estén rosados y firmes.
Zitronensaft einrühren, Feta und Petersilie darüber geben und mit Brot servieren.|Agrega el jugo de limón, el feta desmoronado y el perejil y sirve con pan.
@tunapotato|fish|25||thunfisch 200,kartoffel 350,gbohnen 200,ei 2,kirschtomaten 150,oliven 30,senf 2,essig 1,olivenoel 1.5,rzwiebel 0.5,kapern 1,knoblauch 1
Salat Nizza Art|Ensalada estilo Niza
Kartoffeln in Stücke schneiden und 8 Min. in Salzwasser kochen.|Corta las papas en trozos y cuécelas 8 min en agua con sal.
Bohnen und Eier zugeben und weitere 9 Min. kochen.|Agrega los ejotes y los huevos y cocina 9 min más.
Alles abgießen, kalt abschrecken und die Eier pellen.|Escurre todo, enfría con agua y pela los huevos.
Zwiebel sehr fein hacken und mit Kapern, gepresstem Knoblauch, Essig, Senf, Öl, Salz und Pfeffer verrühren.|Pica muy fina la cebolla y mezcla con alcaparras, ajo machacado, vinagre, mostaza, aceite, sal y pimienta.
Kartoffeln noch warm mit dem Dressing mischen, dann Bohnen, Tomaten und Oliven unterheben.|Mezcla las papas aún tibias con el aderezo, luego agrega los ejotes, los jitomates y las aceitunas.
Mit Thunfisch und halbierten Eiern anrichten.|Sirve con el atún y los huevos en mitades.
@huevos|eggs|15|mx|ei 6,tomate 2,zwiebel 0.5,jalapeno 1,sbohnen 200,rapsoel 1,koriander 1,feta 30,tortilla 4,knoblauch 1,kreuzkuemmel 0.5
Huevos a la mexicana mit Bohnen|Huevos a la mexicana con frijoles
Tomaten entkernen, dann mit Zwiebel und Jalapeño fein würfeln.|Quita las semillas al jitomate y pícalo con la cebolla y el jalapeño.
Gehackten Knoblauch und Kreuzkümmel in der Hälfte des Öls 1 Min. anrösten. Bohnen, 3 EL Wasser und Salz zugeben, erwärmen und grob zerdrücken.|Dora el ajo picado y el comino 1 min en la mitad del aceite. Agrega los frijoles, 3 cdas de agua y sal, calienta y machaca un poco.
Gemüse im restlichen Öl 3 Min. anbraten.|Sofríe las verduras 3 min en el resto del aceite.
Eier verquirlen, salzen, zugeben und bei kleiner Hitze unter Rühren 3 Min. cremig stocken lassen.|Agrega los huevos batidos con sal y revuelve 3 min a fuego bajo, hasta que cuajen cremosos.
Mit Koriander, Feta, Bohnen und warmen Tortillas servieren.|Sirve con cilantro, queso, frijoles y tortillas calientes.
@quesadillas|eggs|20|mx|tortilla 6,mozzarella 120,huhn 180,champignons 200,zwiebel 0.5,knoblauch 1,rapsoel 0.5,tomate 2,limette 1,jalapeno 1,koriander 2
Quesadillas mit Pilzen und Hähnchen|Quesadillas de champiñones con pollo
Hähnchen fein würfeln, Champignons und Zwiebel klein schneiden.|Corta el pollo en cubitos y pica los champiñones y la cebolla.
Hähnchen salzen und im Öl 5 Min. braten, bis es durch ist.|Sala el pollo y fríelo 5 min en el aceite, hasta que esté bien cocido.
Pilze zugeben und 4 Min. kräftig bräunen, dann halbe Zwiebelmenge und halbe Jalapeño 3 Min. mitbraten. Gehackten Knoblauch in der letzten Minute zugeben.|Agrega los champiñones y dóralos 4 min, luego la mitad de la cebolla y medio jalapeño picados, cocina 3 min. Añade el ajo picado en el último minuto.
Tortillas mit Füllung und Mozzarella belegen und zusammenklappen.|Rellena las tortillas con la mezcla y el queso y dóblalas.
In einer trockenen Pfanne 2 Min. pro Seite rösten.|Tuéstalas en un comal o sartén seco, 2 min por lado.
Tomaten, restliche Zwiebel, restliche Jalapeño, Koriander und Limettensaft zur Salsa mischen und dazu servieren.|Mezcla el jitomate, el resto de la cebolla y del jalapeño, cilantro y jugo de limón, y sirve como salsa.
@cottagebowl|eggs|10||cottage 400,ei 3,tomate 3,rzwiebel 0.5,jalapeno 0.5,limette 0.5,koriander 1,avocado 0.5,olivenoel 0.5,rauchpaprika 0.5
Hüttenkäse-Bowl mit Pico de gallo und Ei|Bowl de queso cottage con pico de gallo y huevo
Eier 7 bis 8 Min. wachsweich kochen.|Cuece los huevos de 7 a 8 min.
Tomaten, Zwiebel und Jalapeño fein würfeln.|Pica finamente el jitomate, la cebolla y el jalapeño.
Mit Limettensaft, Koriander und Salz mischen.|Mezcla con jugo de limón, cilantro y sal.
Hüttenkäse salzen, pfeffern, auf zwei Schüsseln verteilen und die Salsa darauf geben.|Salpimenta el queso cottage, repártelo en dos tazones y agrega el pico de gallo.
Eier pellen, halbieren, mit Avocado darauf legen und mit Öl und Paprikapulver abrunden.|Pela los huevos, pártelos y sirve encima con el aguacate, el aceite y el pimentón.
@omelette|eggs|15||ei 6,feta 70,spinat 150,cottage 100,olivenoel 0.5,knoblauch 1,lauchzwiebel 2
Omelett mit Feta und Spinat|Omelette de feta y espinaca
Frühlingszwiebeln und Knoblauch hacken und in etwas Öl 1 Min. anbraten. Spinat 2 Min. zusammenfallen lassen, herausnehmen und gut ausdrücken.|Pica las cebollitas y el ajo, sofríe 1 min en un poco del aceite. Agrega la espinaca 2 min, retira y exprime bien.
Eier mit 2 EL Wasser, Pfeffer und wenig Salz schaumig verquirlen.|Bate los huevos con 2 cdas de agua, pimienta y poca sal hasta que espumen.
Eier im restlichen Öl bei kleiner bis mittlerer Hitze 3 bis 4 Min. stocken lassen. Dabei den Rand zur Mitte schieben, damit flüssiges Ei nachläuft.|Cocina los huevos en el resto del aceite a fuego medio-bajo de 3 a 4 min. Empuja las orillas hacia el centro para que corra el huevo líquido.
Spinat, Feta und Hüttenkäse auf einer Hälfte verteilen.|Pon la espinaca, el feta y el queso cottage en una mitad.
Zusammenklappen und 1 Min. ziehen lassen.|Dobla y deja reposar 1 min.
@shakshuka|eggs|30||ei 5,dosentomaten 400,paprika 1,zwiebel 1,knoblauch 2,feta 60,cottage 120,kreuzkuemmel 1,olivenoel 0.5,brot 2,rauchpaprika 1,chili 0.5,tomatenmark 1,koriander 2
Shakshuka mit Feta|Shakshuka con feta
Zwiebel, Knoblauch und Paprika klein schneiden.|Pica la cebolla, el ajo y el pimiento.
Zwiebel und Paprika im Öl 5 Min. weich braten, dann Knoblauch, Kreuzkümmel, Paprikapulver, Chili und Tomatenmark 1 Min. mitrösten.|Sofríe la cebolla y el pimiento 5 min en el aceite, luego agrega el ajo, el comino, el pimentón, el chile y el puré de tomate y tuesta 1 min.
Tomaten zugeben und 10 Min. dick einkochen, dann salzen.|Agrega el jitomate, cocina 10 min hasta que espese y sala.
5 Mulden formen und die Eier hineinschlagen.|Haz 5 huecos y rompe un huevo en cada uno.
Zugedeckt 6 Min. garen, bis das Eiweiß fest ist.|Tapa y cocina 6 min, hasta que la clara cuaje.
Mit Feta, Koriander, Hüttenkäse und Brot servieren.|Sirve con feta, cilantro, queso cottage y pan.
@frittata|eggs|30||ei 6,zucchini 1,kirschtomaten 150,mozzarella 80,milch 60,basilikum 2,olivenoel 0.5,zwiebel 0.5,knoblauch 1,parmesan 15
Zucchini-Frittata mit Mozzarella|Frittata de calabacita y mozzarella
Backofen auf 200 °C vorheizen.|Precalienta el horno a 200 °C.
Zucchini in dünne Scheiben schneiden, Tomaten halbieren, Zwiebel und Knoblauch hacken.|Corta la calabacita en rodajas finas y los jitomates en mitades, pica la cebolla y el ajo.
Zwiebel und Zucchini in einer ofenfesten Pfanne im Öl 6 Min. braten, bis die Flüssigkeit verdampft ist. Knoblauch kurz mitbraten.|Fríe la cebolla y la calabacita 6 min en el aceite, en un sartén apto para horno, hasta que se evapore el líquido. Agrega el ajo al final.
Eier, Milch, Parmesan, Salz und Pfeffer verquirlen und darüber gießen.|Bate los huevos con leche, parmesano, sal y pimienta y vierte encima.
Tomaten und Mozzarella darauf verteilen.|Reparte los jitomates y la mozzarella.
12 Min. im Ofen backen, bis die Mitte fest ist, und mit Basilikum bestreuen.|Hornea 12 min, hasta que el centro esté firme, y agrega albahaca.
@tofuscramble|eggs|20||tofu 400,spinat 150,champignons 200,lauchzwiebel 3,sojasauce 1,rauchpaprika 1,rapsoel 0.5,brot 2,knoblauch 1,kreuzkuemmel 1,kurkuma 0.5,hefeflocken 2
Tofu-Rührpfanne mit Pilzen (vegan)|Tofu revuelto con champiñones (vegano)
Tofu mit den Händen zerkrümeln, Pilze in Scheiben schneiden.|Desmorona el tofu con las manos y corta los champiñones en láminas.
Pilze im Öl 4 Min. kräftig anbraten.|Dora los champiñones 4 min en el aceite.
Tofu zugeben und 6 Min. goldbraun braten. Gehackten Knoblauch, Paprikapulver, Kreuzkümmel und Kurkuma in der letzten Minute mitrösten.|Agrega el tofu y dóralo 6 min. Añade el ajo picado, el pimentón, el comino y la cúrcuma en el último minuto.
Spinat, Sojasauce und Hefeflocken unterheben.|Incorpora la espinaca, la soya y la levadura nutricional.
Mit Frühlingszwiebeln und geröstetem Brot servieren.|Sirve con cebollita y pan tostado.
@fetabowl|eggs|20||feta 100,linsen 140,kirschtomaten 250,gurke 0.5,cottage 150,petersilie 3,zitrone 1,rzwiebel 0.5,olivenoel 1,kreuzkuemmel 1,knoblauch 1,senf 1,honig 1,minze 2,oliven 30
Linsensalat mit Feta|Ensalada de lentejas con feta
Linsen in Wasser 8 Min. bissfest kochen, abgießen und kalt abspülen.|Cuece las lentejas 8 min en agua, que queden firmes, escurre y enjuaga con agua fría.
Tomaten, Gurke, Zwiebel und Oliven klein schneiden.|Pica los jitomates, el pepino, la cebolla y las aceitunas.
Zitronensaft, Öl, Senf, Honig, Kreuzkümmel, gepressten Knoblauch, Salz und Pfeffer verrühren.|Mezcla jugo de limón, aceite, mostaza, miel, comino, ajo machacado, sal y pimienta.
Linsen, Gemüse, Petersilie und Minze mit dem Dressing mischen.|Mezcla las lentejas, las verduras, el perejil y la hierbabuena con el aderezo.
Hüttenkäse unterheben.|Incorpora el queso cottage.
Feta darüber bröseln.|Desmorona el feta encima.
@rancheros|eggs|20|mx|ei 4,tortilla 4,dosentomaten 300,zwiebel 0.5,jalapeno 1,knoblauch 2,sbohnen 240,feta 50,rapsoel 1,tomatenmark 1,koriander 2
Huevos rancheros|Huevos rancheros
Zwiebel, Knoblauch und Jalapeño hacken und in einem Topf in der Hälfte des Öls 4 Min. goldbraun braten. Tomatenmark 1 Min. mitrösten.|Pica la cebolla, el ajo y el jalapeño y dóralos 4 min en una olla con la mitad del aceite. Agrega el puré de tomate y tuesta 1 min.
Tomaten zugeben, pürieren, 6 Min. dick einkochen und salzen.|Agrega el jitomate, licúa, cocina 6 min hasta que espese y ponle sal.
Bohnen mit 3 EL Wasser erwärmen und zerdrücken.|Calienta los frijoles con 3 cdas de agua y machácalos.
Tortillas in einer trockenen Pfanne je 1 Min. pro Seite rösten.|Tuesta las tortillas en un comal o sartén seco, 1 min por lado.
Eier im restlichen Öl als Spiegeleier braten, bis das Eiweiß fest ist.|Fríe los huevos estrellados en el resto del aceite, hasta que la clara cuaje.
Tortillas mit Bohnen, Ei, Sauce, Feta und Koriander belegen.|Pon frijoles, huevo, salsa, queso y cilantro sobre las tortillas.
@cottagepasta|eggs|20||linsenpasta 140,cottage 300,kirschtomaten 300,spinat 100,knoblauch 2,parmesan 30,olivenoel 0.5,chili 0.5,basilikum 3
Nudeln mit Hüttenkäse-Tomaten-Sauce|Pasta con salsa de cottage y jitomate
Nudeln nach Packung kochen, 100 ml Kochwasser aufheben.|Cocina la pasta según el empaque y guarda 100 ml del agua.
Gehackten Knoblauch und Chili im Öl 30 Sek. anrösten, dann halbierte Tomaten 7 Min. schmoren, bis sie zerfallen.|Dora el ajo picado y el chile 30 s en el aceite, agrega los jitomates en mitades y cocina 7 min, hasta que se deshagan.
Hüttenkäse mit Kochwasser, der Hälfte der Tomaten und der Hälfte des Parmesans glatt pürieren und salzen.|Licúa el queso cottage con el agua de la pasta, la mitad de los jitomates y la mitad del parmesano, y ponle sal.
Spinat zu den restlichen Tomaten geben und zusammenfallen lassen.|Agrega la espinaca al resto de los jitomates y deja que se reduzca.
Nudeln und Sauce unterheben und mit Basilikum und restlichem Parmesan servieren.|Mezcla con la pasta y la salsa y sirve con albahaca y el resto del parmesano.
@skyrbowl|sweet|10||skyr 500,beeren 200,hafer 60,walnuesse 2,honig 1,vanille 1,zimt 0.5
Skyr-Bowl mit Beeren und Nüssen|Bowl de skyr con frutos rojos y nueces
Haferflocken und Walnüsse 3 Min. trocken rösten, dann Honig, Zimt und eine Prise Salz 30 Sek. unterrühren.|Tuesta la avena y las nueces 3 min sin aceite, luego mezcla la miel, la canela y una pizca de sal 30 s.
TK-Beeren kurz erwärmen, frische Beeren waschen.|Calienta un poco los frutos congelados o lava los frescos.
Skyr mit Vanille glatt rühren und auf zwei Schüsseln verteilen.|Bate el skyr con la vainilla y repártelo en dos tazones.
Beeren und die knusprige Röstmischung darauf geben.|Agrega los frutos rojos y la mezcla crujiente.
@pancakes|sweet|15||banane 1,ei 3,hafer 80,quark 300,backpulver 1,zimt 1,beeren 150,rapsoel 0.5,vanille 1
Hafer-Bananen-Pancakes mit Quark|Hot cakes de avena y plátano con quark
Eine reife Banane, Eier, Haferflocken, 100 g Quark, Backpulver, Zimt, Vanille und eine Prise Salz pürieren.|Licúa un plátano maduro, los huevos, la avena, 100 g de quark, el polvo para hornear, la canela, la vainilla y una pizca de sal.
Teig 3 Min. quellen lassen.|Deja reposar la masa 3 min.
Kleine Pancakes im Öl bei mittlerer Hitze 2 Min. pro Seite backen.|Haz hot cakes pequeños en el aceite a fuego medio, 2 min por lado.
Mit restlichem Quark und Beeren servieren.|Sirve con el resto del quark y los frutos rojos.
@overnight|sweet|10||hafer 100,skyr 350,milch 200,chia 2,mango 200,kuerbiskerne 2,vanille 1,honig 1,limette 0.5
Overnight Oats mit Mango (über Nacht kühlen)|Avena nocturna con mango (reposa toda la noche)
Haferflocken, Skyr, Milch, Chiasamen, Vanille, Honig und eine Prise Salz verrühren.|Mezcla la avena, el skyr, la leche, la chía, la vainilla, la miel y una pizca de sal.
Auf zwei Gläser verteilen und über Nacht kalt stellen.|Reparte en dos frascos y refrigera toda la noche.
Am Morgen umrühren, bei Bedarf etwas Milch zugeben.|Por la mañana revuelve y agrega leche si hace falta.
Mango mit Limettensaft mischen und mit den Kürbiskernen darauf geben.|Mezcla el mango con jugo de limón y agrégalo con las pepitas.
@applequark|sweet|10||quark 500,apfel 2,zimt 1,mandeln 2,hafer 40,honig 1,vanille 1,zitrone 0.5
Zimt-Apfel-Quark mit Mandeln|Quark con manzana, canela y almendras
Äpfel würfeln und mit Zitronensaft, 3 EL Wasser und Zimt 5 Min. dünsten.|Corta las manzanas en cubos y cocina 5 min con jugo de limón, 3 cdas de agua y canela.
Haferflocken und Mandeln 3 Min. trocken goldbraun rösten, eine Prise Salz zugeben.|Tuesta la avena y las almendras 3 min sin aceite hasta dorar, con una pizca de sal.
Quark mit 3 EL Wasser, Honig und Vanille cremig rühren.|Bate el quark con 3 cdas de agua, la miel y la vainilla.
Quark mit Äpfeln und Röstmischung schichten.|Sirve el quark en capas con la manzana y la mezcla tostada.
@chocoats|sweet|10||hafer 90,milch 350,quark 300,kakao 2,banane 1,erdnussmus 1,vanille 1,honig 1
Schoko-Porridge mit Banane|Avena con chocolate y plátano
Haferflocken, Milch, Kakao und eine Prise Salz unter Rühren aufkochen.|Hierve la avena con la leche, el cacao y una pizca de sal, sin dejar de mover.
3 Min. bei kleiner Hitze quellen lassen.|Deja espesar 3 min a fuego bajo.
Vom Herd nehmen und Quark, Honig und Vanille unterrühren.|Retira del fuego e incorpora el quark, la miel y la vainilla.
Banane in Scheiben und Erdnussmus darauf geben.|Agrega el plátano en rodajas y la crema de cacahuate.
@frenchtoast|sweet|15||brot 4,ei 3,milch 80,quark 250,beeren 200,zimt 1,rapsoel 0.5,vanille 1,honig 1
French Toast mit Beerenquark|Pan francés con quark y frutos rojos
Eier, Milch, Zimt, Vanille und eine Prise Salz in einem tiefen Teller verquirlen.|Bate los huevos, la leche, la canela, la vainilla y una pizca de sal en un plato hondo.
Brot darin von beiden Seiten vollsaugen lassen.|Remoja el pan por ambos lados.
Im Öl bei mittlerer Hitze 3 Min. pro Seite goldbraun braten.|Dóralo en el aceite a fuego medio, 3 min por lado.
Quark mit Honig und der Hälfte der Beeren verrühren.|Mezcla el quark con la miel y la mitad de los frutos rojos.
Mit Beerenquark und restlichen Beeren servieren.|Sirve con el quark y el resto de los frutos.
@smoothie|sweet|5||skyr 450,banane 1,beeren 200,hafer 40,milch 200,erdnussmus 1,vanille 1
Beeren-Skyr-Smoothie|Licuado de skyr y frutos rojos
Banane schälen und in Stücke brechen. Mit gefrorener Banane oder TK-Beeren wird er besonders cremig.|Pela el plátano y pártelo en trozos. Con plátano o frutos congelados queda más cremoso.
Alle Zutaten in den Mixer geben.|Pon todos los ingredientes en la licuadora.
1 Min. cremig mixen, bei Bedarf Wasser zugeben.|Licúa 1 min y agrega agua si hace falta.
Auf zwei Gläser verteilen.|Sirve en dos vasos.
@mangolassi|sweet|10||cottage 400,mango 250,chia 1,kuerbiskerne 2,limette 0.5,hafer 40,honig 1,vanille 1
Hüttenkäse-Creme mit Mango und Limette|Crema de cottage con mango y limón
Hüttenkäse mit Limettensaft, Honig, Vanille und einer Prise Salz 1 Min. cremig pürieren.|Licúa 1 min el queso cottage con jugo de limón, la miel, la vainilla y una pizca de sal.
Haferflocken und Kürbiskerne 3 Min. trocken rösten.|Tuesta la avena y las pepitas 3 min sin aceite.
Creme auf zwei Schüsseln verteilen und den Mango darauf geben.|Reparte la crema en dos tazones y agrega el mango.
Mit Röstmischung und Chiasamen bestreuen.|Espolvorea la mezcla tostada y la chía.
`;

const pair = l => { const [de, es] = l.split('|'); return { de, es }; };
// Echte, ähnliche Rezepte zum Vergleich: id|Sterne|Stimmen|Adresse, abgelesen im Dezember 2026
export const SOURCES = Object.fromEntries(`
tinga|4.94|173|www.thebossykitchen.com/authentic-mexican-tinga-de-pollo-chicken-chipotle-tomato-sauce/
alambre|5|1|www.isabeleats.com/tacos-de-alambre/
ricebowl|5|2213|feelgoodfoodie.net/recipe/chicken-burrito-bowl-cilantro-lime-rice/
caprese|4.86|113|www.skinnytaste.com/caprese-chicken/
greek|5|26|natashaskitchen.com/greek-chicken-bowls/
spinachpasta|4.9|39|www.recipetineats.com/whipped-ricotta-one-pot-chicken-pasta/
turkeypan|4.91|153|www.recipetineats.com/chicken-broccoli-stir-fry/
tlalpeno|5|3|www.isabeleats.com/caldo-tlalpeno/
mangochicken|4.98|35|www.skinnytaste.com/grilled-jerk-chicken/
peanut|4.92|37|www.recipetineats.com/chinese-chicken-salad-with-asian-peanut-salad-dressing/
quinoachicken|4.91|10|www.twopeasandtheirpod.com/cucumber-quinoa-salad/
mustardchicken|4.9|46|www.budgetbytes.com/20-minute-honey-mustard-chicken/
chickensalad|4.72|46|www.skinnytaste.com/skinny-caesar-dressing/
turkeychili|4.9|46|www.skinnytaste.com/crock-pot-kid-friendly-turkey-chili/
sweetpotato|4.92|24|www.skinnytaste.com/skillet-sweet-potato-chicken-hash-with/
tacoslettuce|4.84|50|www.skinnytaste.com/turkey-taco-lettuce-wraps-3-pts/
calabacitaschicken|4.8|95|www.isabeleats.com/calabacitas-recipe/
mushroomturkey|4.98|230|www.recipetineats.com/chicken-breast-in-creamy-mushroom-sauce/
curry|4.96|260|www.recipetineats.com/one-pan-baked-butter-chicken/
picadillo|5|10|muybuenoblog.com/mexican-picadillo/
albondigas|4.78|18|honest-food.net/albondigas-recipe-chipotle-venison/
burgerbowl|5|8|feelgoodfoodie.net/recipe/ground-beef-bowls/
pepperpan|4.96|644|feelgoodfoodie.net/recipe/unstuffed-peppers/
zucchinipan|4.71|7|www.lecker.de/orientalische-zucchini-hackpfanne-31196.html
beefbroccoli|4.89|119|www.recipetineats.com/chinese-beef-and-broccoli-extra-saucy-take-out-style/
bolognese|4.97|489|www.recipetineats.com/spaghetti-bolognese/
steaksalad|4.55|81|www.twopeasandtheirpod.com/steak-salad/
cabbagebeef|4.97|407|natashaskitchen.com/egg-roll-in-a-bowl-recipe/
frikadellen|4.33|102|www.lecker.de/frikadellen-pfanne-35254.html
cauliflowerbeef|4.81|21|www.budgetbytes.com/beef-and-cauliflower-taco-skillet/
kofta|4.94|45|www.recipetineats.com/smashed-beef-kofta-with-cucumber-yogurt-sauce/
papasconcarne|5|10|muybuenoblog.com/mexican-picadillo/
stroganoff|5|48|feelgoodfoodie.net/recipe/beef-stroganoff/
veracruz|5|4|muybuenoblog.com/baked-tilapia-veracruz/
camarones|4.77|13|www.isabeleats.com/camarones-al-mojo-de-ajo/
salmon|4.96|561|www.halfbakedharvest.com/chipotle-honey-salmon-bowls/
lentilpasta|4.96|195|www.recipetineats.com/canned-tuna-pasta/
tostadas|5|1|www.isabeleats.com/mexican-tuna-salad-ensalada-de-atun/
fishtacos|4.82|32|www.isabeleats.com/baja-fish-tacos/
codpotato|4.38|29|www.lecker.de/enjoy-your-day-kabeljau-senfrahm-74884.html
shrimptomato|4.91|40|www.skinnytaste.com/shrimp-saganaki/
tunapotato|5|23|littlesunnykitchen.com/nicoise-salad/
huevos|4.67|6|muybuenoblog.com/huevos-a-la-mexicana/
quesadillas|4.41|5|patijinich.com/oaxaca-style-mushroom-and-cheese-quesadillas/
omelette|5|7|www.loveandlemons.com/omelette-recipe/
shakshuka|4.96|190|www.loveandlemons.com/shakshuka-spinach-harissa/
frittata|4.95|254|www.loveandlemons.com/frittata-recipe/
tofuscramble|4.5|8|www.eatingbirdfood.com/tofu-scramble/
fetabowl|4.93|121|www.loveandlemons.com/lentil-salad/
rancheros|4.86|14|muybuenoblog.com/huevos-rancheros/
cottagepasta|4.92|217|feelgoodfoodie.net/recipe/tomato-cottage-cheese-pasta/
pancakes|4.93|65|www.laurafuentes.com/cottage-cheese-banana-pancakes/
overnight|5|7|www.laurafuentes.com/mango-overnight-oats/
applequark|4|130|www.lecker.de/zimtcreme-mit-apfelkompott-und-crunch-hokuspokus-78860.html
frenchtoast|5|11|feelgoodfoodie.net/recipe/how-to-make-french-toast/
smoothie|4.94|33|www.loveandlemons.com/peanut-butter-banana-smoothie/
mangolassi|5|3|www.budgetbytes.com/honey-vanilla-cottage-cheese-fruit-dip/
`.trim().split('\n').map(l => { const [id, stars, votes, url] = l.split('|'); return [id, { stars: +stars, votes: +votes, url: 'https://' + url }]; }));

export const RECIPES = SRC.trim().slice(1).split('\n@').map(block => {
  const [head, name, ...steps] = block.split('\n');
  const [id, group, min, mx, ings] = head.split('|');
  return {
    id, group, min: +min, mx: mx === 'mx', name: pair(name), steps: steps.map(pair),
    ings: ings.split(',').map(x => { const [i, n] = x.split(' '); return [i, +n]; }),
  };
});

// Je Portion: [kcal, Protein, Kohlenhydrate, Fett]
export const nutrition = r => [0, 1, 2, 3].map(k =>
  Math.round(r.ings.reduce((sum, [i, n]) => sum + n * ING[i].w * ING[i].n[k] / 100, 0) / 2));
