const table = s => s.trim().split('\n').map(l => l.split('|'));

// id|Muskelgruppe|de|es|Hinweis de|Hinweis es
export const EX = Object.fromEntries(table(`
squat|legs|Kniebeuge|Sentadilla con barra|Rumpf fest, Knie folgen den Fußspitzen.|Abdomen firme, las rodillas siguen la punta de los pies.
goblet|legs|Goblet Squat|Sentadilla goblet|Hantel nah an der Brust, Oberkörper aufrecht.|Mancuerna pegada al pecho, torso erguido.
legpress|legs|Beinpresse|Prensa de pierna|Unterer Rücken bleibt am Polster, Knie nicht ganz durchstrecken.|La espalda baja se queda en el respaldo, no bloquees las rodillas.
bulgarian|legs|Bulgarian Split Squat|Sentadilla búlgara|Gewicht auf dem vorderen Fuß, langsam absenken.|Peso en el pie de adelante, baja lento.
lunge|legs|Ausfallschritte|Desplantes|Großer Schritt, hinteres Knie Richtung Boden.|Paso largo, la rodilla de atrás va hacia el piso.
legext|legs|Beinstrecker|Extensión de pierna|Oben kurz halten, kontrolliert ablassen.|Aguanta un momento arriba y baja con control.
legcurl|legs|Beinbeuger|Curl femoral|Hüfte bleibt am Polster.|La cadera se queda pegada al cojín.
rdl|legs|Rumänisches Kreuzheben|Peso muerto rumano|Hüfte nach hinten, Rücken gerade, Stange nah am Bein.|Cadera hacia atrás, espalda recta, barra cerca de la pierna.
deadlift|legs|Kreuzheben|Peso muerto|Rücken gerade, aus den Beinen drücken.|Espalda recta, empuja con las piernas.
calf|legs|Wadenheben|Elevación de pantorrilla|Volle Bewegung, oben kurz halten.|Recorrido completo, pausa arriba.
hipthrust|glutes|Hip Thrust|Hip thrust|Kinn leicht zur Brust, oben den Po anspannen.|Barbilla hacia el pecho, aprieta el glúteo arriba.
abduction|glutes|Abduktion an der Maschine|Abducción en máquina|Langsam öffnen, noch langsamer schließen.|Abre lento y cierra más lento.
kickback|glutes|Kabel-Kickback|Patada de glúteo en polea|Bein nach hinten, ohne ins Hohlkreuz zu gehen.|Pierna hacia atrás sin arquear la espalda.
bench|chest|Bankdrücken|Press de banca|Schulterblätter zusammen, Füße fest am Boden.|Junta los omóplatos, pies firmes en el piso.
chestpress|chest|Brustpresse|Press de pecho en máquina|Griffe auf Brusthöhe einstellen.|Ajusta las agarraderas a la altura del pecho.
incline|chest|Schrägbankdrücken mit Kurzhanteln|Press inclinado con mancuernas|Bank auf etwa 30 Grad, Hanteln kontrolliert senken.|Banco a unos 30 grados, baja con control.
fly|chest|Butterfly|Pec deck|Ellbogen leicht gebeugt, Brust arbeitet.|Codos un poco flexionados, trabaja el pecho.
pushup|chest|Liegestütze|Lagartijas|Körper bildet eine Linie.|El cuerpo forma una sola línea.
latpull|back|Latzug|Jalón al pecho|Zur oberen Brust ziehen, Schultern tief.|Jala hacia la parte alta del pecho, hombros abajo.
cablerow|back|Rudern am Kabel|Remo en polea|Zum Bauch ziehen, Schulterblätter zusammen.|Jala hacia el abdomen y junta los omóplatos.
bbrow|back|Langhantelrudern|Remo con barra|Oberkörper vorgebeugt, Rücken gerade.|Torso inclinado, espalda recta.
dbrow|back|Kurzhantelrudern|Remo con mancuerna|Ellbogen nah am Körper nach hinten.|Codo hacia atrás, cerca del cuerpo.
pullup|back|Klimmzüge|Dominadas|Aus dem Hang starten, ohne Schwung.|Empieza colgado, sin impulso.
backext|back|Rückenstrecker|Extensión de espalda|Nur bis zur geraden Linie aufrichten.|Sube solo hasta quedar en línea recta.
facepull|shoulders|Face Pulls|Face pulls|Seil zur Stirn, Ellbogen hoch.|Cuerda hacia la frente, codos arriba.
ohp|shoulders|Schulterdrücken|Press militar|Bauch fest, nicht ins Hohlkreuz.|Abdomen firme, sin arquear la espalda.
shoulderpress|shoulders|Schulterpresse|Press de hombro en máquina|Rücken bleibt am Polster.|La espalda se queda en el respaldo.
lateral|shoulders|Seitheben|Elevaciones laterales|Leichtes Gewicht, bis Schulterhöhe.|Peso ligero, hasta la altura del hombro.
reversefly|shoulders|Reverse Butterfly|Pec deck inverso|Arme weit nach außen führen.|Lleva los brazos bien hacia afuera.
curl|arms|Bizepscurls|Curl de bíceps|Ellbogen bleiben am Körper.|Codos pegados al cuerpo.
hammer|arms|Hammercurls|Curl martillo|Handflächen zeigen zueinander.|Las palmas se miran entre sí.
triceps|arms|Trizepsdrücken am Kabel|Extensión de tríceps en polea|Oberarme bleiben ruhig.|Los brazos no se mueven, solo el antebrazo.
dips|arms|Dips|Fondos|Schultern tief, kontrolliert absenken.|Hombros abajo, desciende con control.
crunch|core|Kabel-Crunch|Crunch en polea|Den Rücken einrollen, nicht aus der Hüfte ziehen.|Enrolla la espalda, no jales con la cadera.
legraise|core|Beinheben|Elevación de piernas|Ohne Schwung, unterer Rücken stabil.|Sin impulso, espalda baja estable.
rotation|core|Kabelrotation|Rotación en polea|Aus dem Rumpf drehen, Arme lang.|Gira desde el tronco, brazos largos.
`).map(([id, m, de, es, hde, hes]) => [id, { m, de, es, hint: { de: hde, es: hes } }]));

export const MUSCLES = ['legs', 'glutes', 'chest', 'back', 'shoulders', 'arms', 'core'];
export const CARDIO = ['treadmill', 'bike', 'elliptical', 'rower', 'stairs', 'run', 'class', 'other'];

const HEAVY = ['squat', 'bench', 'rdl', 'deadlift'];
export const target = ex => HEAVY.includes(ex) ? { sets: 3, reps: '6–10', rest: 120 } : { sets: 3, reps: '8–12', rest: 90 };

const day = (de, es, exs) => ({ de, es, exs: exs.split(' ') });
export const TEMPLATES = [
  { id: 't-full', de: 'Ganzkörper, Einstieg', es: 'Cuerpo completo, inicio', info: { de: 'Zwei Tage im Wechsel, ideal zum Anfangen', es: 'Dos días alternados, ideal para empezar' }, days: [
    day('Tag A', 'Día A', 'legpress chestpress latpull legcurl shoulderpress crunch'),
    day('Tag B', 'Día B', 'goblet cablerow incline rdl lateral backext')] },
  { id: 't-split', de: 'Oberkörper / Unterkörper', es: 'Tren superior / inferior', info: { de: 'Für zwei bis vier Einheiten pro Woche', es: 'Para dos a cuatro sesiones por semana' }, days: [
    day('Oberkörper', 'Tren superior', 'bench latpull ohp cablerow curl triceps'),
    day('Unterkörper', 'Tren inferior', 'squat rdl legpress legcurl calf crunch')] },
  { id: 't-ppl', de: 'Push / Pull / Beine', es: 'Empuje / jalón / pierna', info: { de: 'Drei Tage, jeder Muskel hat seinen Tag', es: 'Tres días, cada músculo tiene el suyo' }, days: [
    day('Push', 'Empuje', 'bench ohp incline lateral triceps'),
    day('Pull', 'Jalón', 'latpull cablerow bbrow facepull curl'),
    day('Beine', 'Pierna', 'squat rdl legext legcurl calf')] },
  { id: 't-glutes', de: 'Beine & Po', es: 'Pierna y glúteo', info: { de: 'Zwei Tage mit Schwerpunkt Unterkörper', es: 'Dos días enfocados en la parte inferior' }, days: [
    day('Tag A', 'Día A', 'hipthrust squat rdl abduction calf'),
    day('Tag B', 'Día B', 'legpress bulgarian kickback legcurl backext')] },
];

// id|de|es|Einheit|Gramm je Einheit|kcal|Protein|Kohlenhydrate|Fett (je 100 g, gerundete Durchschnittswerte, Rohgewicht)
export const ING = Object.fromEntries(table(`
huhn|Hähnchenbrust|Pechuga de pollo|g|1|110|23|0|1.5
pute|Putenbrust|Pechuga de pavo|g|1|107|24|0|1
putenhack|Putenhackfleisch|Carne molida de pavo|g|1|138|21|0|6
hack|Mageres Rinderhack (max. 10 % Fett)|Carne molida de res magra (máx. 10 % grasa)|g|1|172|20.5|0|10
rind|Rinderhüfte|Bistec de res magro|g|1|115|22|0|3
kabeljau|Kabeljaufilet|Filete de bacalao fresco|g|1|78|17.7|0|0.6
seelachs|Seelachsfilet|Filete de abadejo|g|1|80|18|0|0.8
lachs|Lachsfilet|Filete de salmón|g|1|200|20|0|13
garnelen|Garnelen, geschält|Camarones pelados|g|1|80|18|0|0.8
thunfisch|Thunfisch im eigenen Saft, abgetropft|Atún en agua, escurrido|g|1|108|25|0|1
ei|Eier (Größe M)|Huevos medianos|st|55|137|12.5|0.7|9.5
cottage|Hüttenkäse|Queso cottage|g|1|97|12.5|3|4
quark|Magerquark|Queso quark descremado|g|1|67|12|4|0.2
skyr|Skyr natur|Yogur skyr natural|g|1|63|11|4|0.2
joghurt|Griechischer Joghurt (2 %)|Yogur griego (2 %)|g|1|75|8|4|2
mozzarella|Mozzarella|Queso mozzarella|g|1|250|18|1.5|19
feta|Feta|Queso feta|g|1|265|16|1|22
gouda|Gouda, gerieben|Queso gouda rallado|g|1|360|25|0|29
parmesan|Parmesan|Queso parmesano|g|1|400|33|0|30
frischkaese|Frischkäse, fettreduziert|Queso crema ligero|g|1|150|8|5|11
milch|Milch (1,5 %)|Leche semidescremada|ml|1|47|3.4|4.9|1.5
tofu|Naturtofu|Tofu natural|g|1|130|14|2|8
zwiebel|Zwiebel|Cebolla|st|90|38|1|7|0.1
rzwiebel|Rote Zwiebel|Cebolla morada|st|90|38|1|7|0.1
lauchzwiebel|Frühlingszwiebeln|Cebollitas cambray|st|20|30|1.8|5|0.2
knoblauch|Knoblauchzehen|Dientes de ajo|st|4|140|6|28|0.2
ingwer|Ingwer, gerieben|Jengibre rallado|tl|5|70|1.5|13|0.7
paprika|Paprika|Pimiento morrón|st|150|30|1|5|0.3
tomate|Tomaten|Jitomates|st|90|18|0.9|3|0.2
kirschtomaten|Kirschtomaten|Jitomates cherry|g|1|20|1|3.5|0.2
dosentomaten|Gehackte Tomaten (Dose)|Jitomate picado en lata|g|1|22|1.2|3.5|0.2
tomatenmark|Tomatenmark|Puré de tomate concentrado|el|20|90|4.5|16|0.5
zucchini|Zucchini|Calabacitas|st|220|19|1.6|2|0.3
brokkoli|Brokkoli|Brócoli|g|1|34|3|3|0.4
blumenkohl|Blumenkohl|Coliflor|g|1|25|2|3|0.3
spinat|Frischer Spinat|Espinaca fresca|g|1|20|2.5|1|0.4
champignons|Champignons|Champiñones|g|1|22|3|1|0.3
gurke|Salatgurke|Pepino|st|350|13|0.6|2|0.2
moehre|Möhren|Zanahorias|st|80|38|0.8|7|0.2
salat|Romanasalat|Lechuga romana|g|1|16|1.2|1.8|0.2
weisskohl|Weißkohl|Col blanca|g|1|25|1.3|4|0.2
gbohnen|Grüne Bohnen|Ejotes|g|1|32|2|4|0.2
kartoffel|Kartoffeln|Papas|g|1|76|2|16|0.1
suesskartoffel|Süßkartoffeln|Camote|g|1|86|1.6|18|0.1
avocado|Avocado|Aguacate|st|150|160|2|2|15
limette|Limetten|Limones|st|40|30|0.5|2|0.1
zitrone|Zitrone|Limón amarillo|st|50|30|0.5|2|0.1
koriander|Koriander, gehackt|Cilantro picado|el|3|23|2|1|0.5
petersilie|Petersilie, gehackt|Perejil picado|el|4|40|3|4|0.5
basilikum|Basilikum, gehackt|Albahaca picada|el|3|25|3|2|0.6
jalapeno|Frische Jalapeño|Chile jalapeño fresco|st|15|29|1|4|0.4
jalapenoglas|Eingelegte Jalapeños|Jalapeños en vinagre|el|12|25|1|3|0.3
chipotle|Chipotles in Adobo|Chiles chipotles adobados|st|10|70|1.5|10|2
mais|Mais, abgetropft|Granos de elote, escurridos|g|1|85|2.8|15|1.5
sbohnen|Schwarze Bohnen (Dose), abgetropft|Frijoles negros cocidos, escurridos|g|1|105|7.5|14|0.6
kidney|Kidneybohnen (Dose), abgetropft|Frijoles rojos cocidos, escurridos|g|1|105|7.5|14|0.6
wbohnen|Weiße Bohnen (Dose), abgetropft|Alubias cocidas, escurridas|g|1|100|7|13|0.5
kichererbsen|Kichererbsen (Dose), abgetropft|Garbanzos cocidos, escurridos|g|1|120|7|16|2.2
linsen|Rote Linsen, trocken|Lentejas rojas secas|g|1|340|25|50|1.7
linsenpasta|Rote-Linsen-Nudeln, trocken|Pasta de lenteja roja, seca|g|1|340|26|50|1.9
reis|Reis, trocken|Arroz crudo|g|1|350|7|78|0.7
nudeln|Vollkornnudeln, trocken|Pasta integral seca|g|1|345|13|63|2.5
quinoa|Quinoa, trocken|Quinoa cruda|g|1|365|14|59|6
couscous|Vollkorn-Couscous, trocken|Cuscús integral seco|g|1|355|13|67|2
hafer|Zarte Haferflocken|Avena en hojuelas|g|1|370|13.5|59|7
tortilla|Maistortillas|Tortillas de maíz|st|25|218|5.5|42|2.8
brot|Vollkornbrot, Scheiben|Rebanadas de pan integral|st|50|215|7|39|1.5
olivenoel|Olivenöl|Aceite de oliva|el|10|900|0|0|100
rapsoel|Rapsöl|Aceite de canola|el|10|900|0|0|100
sojasauce|Sojasauce|Salsa de soya|el|15|60|8|6|0
honig|Honig|Miel|tl|8|320|0|80|0
senf|Senf|Mostaza|tl|5|100|6|6|5
essig|Weißweinessig|Vinagre blanco|el|10|20|0|0.6|0
oliven|Grüne Oliven|Aceitunas verdes|g|1|150|1|1|15
kapern|Kapern|Alcaparras|el|10|25|2|2|0.5
rosinen|Rosinen|Pasas|el|10|300|3|68|0.5
mandeln|Gehackte Mandeln|Almendras picadas|el|10|600|22|6|52
walnuesse|Gehackte Walnüsse|Nueces picadas|el|10|680|15|8|65
kuerbiskerne|Kürbiskerne|Pepitas de calabaza|el|10|570|30|5|47
erdnussmus|Erdnussmus ohne Zucker|Crema de cacahuate sin azúcar|el|16|610|26|13|50
chia|Chiasamen|Semillas de chía|el|12|440|18|5|31
beeren|Beeren, frisch oder TK|Frutos rojos, frescos o congelados|g|1|45|1|8|0.4
banane|Bananen|Plátanos|st|115|90|1.1|20|0.3
apfel|Äpfel|Manzanas|st|150|54|0.3|12|0.3
mango|Mango, gewürfelt|Mango en cubos|g|1|62|0.6|13|0.4
kakao|Backkakao|Cacao en polvo sin azúcar|el|8|350|20|12|21
zimt|Zimt|Canela|tl|2.5|250|4|30|1
backpulver|Backpulver|Polvo para hornear|tl|4|90|0|22|0
bruehe|Gemüsebrühe|Caldo de verduras|ml|1|3|0.2|0.4|0.1
oregano|Oregano, getrocknet|Orégano seco|tl|1|270|9|27|4
kreuzkuemmel|Kreuzkümmel, gemahlen|Comino molido|tl|2|375|18|34|22
rauchpaprika|Geräuchertes Paprikapulver|Pimentón ahumado|tl|2|290|14|30|13
chili|Chiliflocken|Chile en hojuelas|tl|2|300|13|30|15
lorbeer|Lorbeerblatt|Hoja de laurel|st|1|0|0|0|0
thymian|Thymian, getrocknet|Tomillo seco|tl|1|280|9|45|7
majoran|Majoran, getrocknet|Mejorana seca|tl|1|270|12|40|7
minze|Minze, gehackt|Hierbabuena picada|el|2|45|3.8|5|0.7
garam|Garam Masala|Garam masala|tl|2|345|14|45|12
kurkuma|Kurkuma, gemahlen|Cúrcuma molida|tl|2|270|10|50|3
sesamoel|Sesamöl, geröstet|Aceite de ajonjolí tostado|el|10|900|0|0|100
butter|Butter|Mantequilla|el|10|740|0.7|0.6|82
staerke|Speisestärke|Fécula de maíz|tl|3|350|0|86|0
worcester|Worcestersauce|Salsa inglesa|tl|5|80|1|19|0
balsamico|Balsamico-Essig|Vinagre balsámico|el|15|90|0.5|17|0
trockentomaten|Getrocknete Tomaten in Öl, abgetropft|Jitomates deshidratados en aceite, escurridos|g|1|200|5|13|14
gurkenglas|Gewürzgurken|Pepinillos en vinagre|g|1|20|0.7|3.5|0.2
hefeflocken|Hefeflocken|Levadura nutricional|el|5|345|45|30|5
vanille|Vanilleextrakt|Extracto de vainilla|tl|4|288|0|13|0
`).map(([id, de, es, unit, w, kcal, p, c, f]) => [id, { de, es, unit, w: +w, n: [+kcal, +p, +c, +f] }]));

// Einkaufs- und Ersatztipps, erscheinen automatisch bei Rezepten mit dieser Zutat
export const TIPS = {
  chipotle: { de: 'Chipotles in Adobo gibt es in gut sortierten Supermärkten oder online. Ersatz: 1 TL geräuchertes Paprikapulver und etwas Chili.', es: 'En Alemania hay chipotles adobados en supermercados grandes o en línea. Sustituto: 1 cdta de pimentón ahumado y un poco de chile.' },
  tortilla: { de: 'Achte auf „100 % Mais“ in der Zutatenliste. Viele Wraps im Regal sind aus Weizen.', es: 'Busca “100 % Mais” en los ingredientes. Muchas tortillas en Alemania son de trigo.' },
  kabeljau: { de: 'Seelachs ist eine günstigere Alternative.', es: 'El abadejo (Seelachs) es una opción más económica.' },
  hefeflocken: { de: 'Hefeflocken gibt es in Drogeriemärkten. Sie schmecken würzig, fast wie Käse.', es: 'La levadura nutricional (Hefeflocken) se vende en droguerías alemanas. Sabe un poco a queso.' },
  hack: { de: 'Mageres Hack heißt oft „Tatar“ oder „Rinderhack, fettreduziert“.', es: 'La carne molida magra se vende como “Tatar” o “Rinderhack, fettreduziert”.' },
  quark: { de: 'Skyr funktioniert genauso.', es: 'Si no encuentras quark, usa skyr o yogur griego.' },
};
