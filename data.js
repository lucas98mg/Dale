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

// id|Start de|Ablauf de|Fehler de|Start es|Ablauf es|Fehler es
export const HOW = Object.fromEntries(table(`
squat|Stange auf den oberen Rücken legen, nicht auf den Nacken. Füße etwa schulterbreit, Spitzen leicht nach außen.|Setz dich zwischen die Beine ab, so tief der Rücken gerade bleibt. Dann über den ganzen Fuß hochdrücken.|Die Knie fallen nach innen oder die Fersen heben ab.|Coloca la barra en la espalda alta, no en el cuello. Pies al ancho de los hombros, puntas un poco hacia afuera.|Baja entre las piernas hasta donde la espalda siga recta. Sube empujando con todo el pie.|Las rodillas se van hacia adentro o los talones se levantan.
goblet|Hantel senkrecht mit beiden Händen vor der Brust halten. Füße etwa schulterbreit.|Senk dich zwischen die Knie ab, die Ellbogen zeigen nach unten. Dann gerade wieder aufstehen.|Der Oberkörper kippt nach vorn und die Hantel wandert vom Körper weg.|Sostén la mancuerna en vertical con las dos manos frente al pecho. Pies al ancho de los hombros.|Baja entre las rodillas con los codos hacia abajo. Luego sube derecho.|El torso se va hacia adelante y la mancuerna se aleja del cuerpo.
legpress|Rücken und Po fest ans Polster, Füße hüftbreit auf die Mitte der Platte.|Platte langsam absenken, bis die Knie etwa im rechten Winkel sind. Dann über den ganzen Fuß wegdrücken.|Zu tief absenken, sodass sich der Po vom Polster löst.|Espalda y glúteos pegados al respaldo, pies al ancho de la cadera en el centro de la plataforma.|Baja lento hasta que las rodillas queden más o menos en ángulo recto. Empuja con todo el pie.|Bajar tanto que los glúteos se despegan del asiento.
bulgarian|Einen Schritt vor die Bank stellen und den hinteren Fußrücken darauf ablegen.|Hinteres Knie gerade nach unten senken, dann über den vorderen Fuß hochdrücken. Erst eine Seite fertig machen, dann wechseln.|Zu nah an der Bank stehen, dadurch hebt die vordere Ferse ab.|Párate a un paso de la banca y apoya en ella el empeine del pie de atrás.|Baja la rodilla de atrás en línea recta y sube empujando con el pie de adelante. Termina un lado y luego cambia.|Pararte muy cerca de la banca, así se levanta el talón de adelante.
lunge|Aufrecht stehen, Füße hüftbreit, Hanteln seitlich hängen lassen.|Einen Schritt nach vorn machen, beide Knie beugen, dann mit dem vorderen Fuß zurückdrücken. Seiten abwechseln.|Die Füße stehen auf einer Linie, dadurch wackelt alles.|De pie, pies al ancho de la cadera, mancuernas a los lados.|Da un paso al frente, flexiona las dos rodillas y regresa empujando con el pie de adelante. Alterna los lados.|Poner los pies en una misma línea, así pierdes el equilibrio.
legext|Sitz so einstellen, dass die Knie auf Höhe der Drehachse sind. Das Polster liegt knapp über dem Fuß.|Beine strecken, bis sie fast gerade sind, dann langsam zurück.|Mit Schwung nach oben reißen oder den Po vom Sitz heben.|Ajusta el asiento para que las rodillas queden a la altura del eje. El cojín va justo arriba del pie.|Estira las piernas hasta que estén casi rectas y regresa lento.|Subir con impulso o despegar los glúteos del asiento.
legcurl|Knie auf Höhe der Drehachse ausrichten. Das Polster liegt knapp über der Ferse.|Fersen Richtung Po ziehen, kurz halten, dann langsam zurück.|Das Gewicht am Ende einfach zurückfallen lassen.|Alinea las rodillas con el eje de la máquina. El cojín va justo arriba del talón.|Lleva los talones hacia los glúteos, aguanta un momento y regresa lento.|Dejar caer el peso al final.
rdl|Aufrecht stehen, Stange vor den Oberschenkeln, Knie leicht gebeugt.|Schieb die Hüfte nach hinten, bis du die Dehnung hinten im Bein spürst. Dann die Hüfte wieder nach vorn bringen.|Eine Kniebeuge daraus machen oder den Rücken runden.|De pie, barra frente a los muslos, rodillas un poco flexionadas.|Lleva la cadera hacia atrás hasta sentir el estiramiento detrás de la pierna. Luego regresa la cadera al frente.|Convertirlo en sentadilla o redondear la espalda.
deadlift|Stange über der Fußmitte, Füße hüftbreit. Greif außen neben den Beinen, Brust raus.|Spann den Bauch an und drück den Boden weg, Hüfte und Schultern steigen zusammen. Oben gerade stehen, dann kontrolliert absetzen.|Mit rundem Rücken ziehen oder sich oben nach hinten lehnen.|Barra sobre la mitad del pie, pies al ancho de la cadera. Agarra por fuera de las piernas, pecho arriba.|Aprieta el abdomen y empuja el piso, cadera y hombros suben juntos. Termina derecho y baja con control.|Jalar con la espalda redonda o inclinarte hacia atrás al final.
calf|Fußballen auf die Kante stellen, die Fersen sind frei.|Fersen tief absenken, dann so hoch wie möglich auf die Zehenspitzen drücken.|Schnell wippen, statt die ganze Bewegung zu nutzen.|Apoya la parte delantera del pie en el borde, con los talones libres.|Baja bien los talones y luego sube lo más alto que puedas sobre las puntas.|Rebotar rápido en lugar de hacer el recorrido completo.
hipthrust|Schulterblätter an die Bankkante lehnen, Stange mit Polster auf die Hüfte. Füße hüftbreit aufstellen.|Hüfte anheben, bis der Oberkörper waagerecht ist und die Schienbeine senkrecht stehen. Dann langsam senken.|Oben ins Hohlkreuz gehen, statt den Po anzuspannen.|Apoya los omóplatos en el borde de la banca, barra con almohadilla sobre la cadera. Pies al ancho de la cadera.|Sube la cadera hasta que el torso quede horizontal y las espinillas verticales. Baja lento.|Arquear la espalda arriba en lugar de apretar el glúteo.
abduction|Aufrecht hinsetzen, Rücken ans Polster. Die Polster liegen außen an den Knien.|Knie nach außen drücken, kurz halten, dann langsam zurück.|Mit Schwung arbeiten und die Gewichte aufschlagen lassen.|Siéntate derecho con la espalda en el respaldo. Los cojines van por fuera de las rodillas.|Empuja las rodillas hacia afuera, aguanta un momento y regresa lento.|Usar impulso y dejar que las pesas choquen.
kickback|Schlaufe am Knöchel befestigen, Kabel ganz unten einstellen. An der Maschine festhalten, Oberkörper leicht vorgebeugt.|Bein nach hinten führen, bis der Po fest ist, dann langsam zurück. Erst eine Seite, dann die andere.|Das Bein zu hoch reißen, sodass der untere Rücken mitarbeitet.|Pon la tobillera y ajusta la polea hasta abajo. Sujétate de la máquina con el torso un poco inclinado.|Lleva la pierna hacia atrás hasta apretar el glúteo y regresa lento. Termina un lado y luego el otro.|Subir demasiado la pierna y terminar usando la espalda baja.
bench|Auf die Bank legen, Augen unter der Stange. Etwas weiter als schulterbreit greifen, Daumen um die Stange.|Stange zur unteren Brust senken, dann über die Schultern hochdrücken. Bei schwerem Gewicht lass dich sichern.|Die Ellbogen stehen im rechten Winkel vom Körper ab. Etwas näher am Körper ist angenehmer für die Schultern.|Acuéstate con los ojos debajo de la barra. Agarra un poco más abierto que los hombros, con el pulgar rodeando la barra.|Baja la barra a la parte baja del pecho y empuja hasta arriba de los hombros. Con mucho peso, pide que alguien te cuide.|Abrir los codos en ángulo recto. Un poco más cerca del cuerpo es más cómodo para los hombros.
chestpress|Sitz einstellen, Rücken und Kopf ans Polster, Füße auf den Boden.|Griffe nach vorn drücken, bis die Arme fast gestreckt sind, dann langsam zurück.|Die Schultern nach vorn schieben oder zu den Ohren ziehen.|Ajusta el asiento, espalda y cabeza en el respaldo, pies en el piso.|Empuja hacia adelante hasta casi estirar los brazos y regresa lento.|Adelantar los hombros o subirlos hacia las orejas.
incline|Hanteln auf die Oberschenkel stellen, zurücklehnen und neben die Brust bringen.|Hanteln über die obere Brust drücken, dann senken, bis du eine leichte Dehnung spürst.|Die Bank zu steil stellen, dann arbeiten vor allem die Schultern.|Apoya las mancuernas en los muslos, recuéstate y llévalas a los lados del pecho.|Empuja hasta arriba de la parte alta del pecho y baja hasta sentir un ligero estiramiento.|Poner el banco muy inclinado, así trabajan más los hombros.
fly|Sitz so einstellen, dass die Griffe auf Brusthöhe sind. Rücken ans Polster.|Arme in einem weiten Bogen vor der Brust zusammenführen, kurz halten, dann langsam öffnen.|Die Arme zu weit nach hinten ziehen lassen.|Ajusta el asiento para que las agarraderas queden a la altura del pecho. Espalda en el respaldo.|Junta los brazos frente al pecho en un arco amplio, aguanta un momento y abre lento.|Dejar que los brazos se vayan demasiado hacia atrás.
pushup|Hände etwas weiter als schulterbreit aufsetzen, Bauch und Po anspannen.|Brust Richtung Boden senken, dann hochdrücken. Leichter geht es auf den Knien oder mit den Händen auf einer Bank.|Die Hüfte hängt durch oder der Po ragt nach oben.|Manos un poco más abiertas que los hombros, abdomen y glúteos apretados.|Baja el pecho hacia el piso y empuja hacia arriba. Es más fácil con las rodillas en el piso o las manos en una banca.|La cadera se cae o los glúteos quedan muy arriba.
latpull|Beine unter das Polster klemmen, Stange etwas weiter als schulterbreit greifen.|Erst die Schultern nach unten ziehen, dann die Ellbogen Richtung Rippen. Langsam wieder strecken.|Weit nach hinten lehnen und mit Schwung ziehen.|Asegura las piernas debajo del cojín y agarra la barra un poco más abierto que los hombros.|Primero baja los hombros, luego lleva los codos hacia las costillas. Estira lento los brazos.|Inclinarte mucho hacia atrás y jalar con impulso.
cablerow|Aufrecht sitzen, Füße an die Platte, Knie leicht gebeugt.|Griff zum Bauch ziehen, kurz halten, dann die Arme langsam strecken.|Mit dem Oberkörper vor und zurück schaukeln.|Siéntate derecho, pies en la plataforma, rodillas un poco flexionadas.|Jala el agarre hacia el abdomen, aguanta un momento y estira lento los brazos.|Balancear el torso hacia adelante y hacia atrás.
bbrow|Stange schulterbreit greifen, Knie leicht beugen, Hüfte nach hinten schieben. Die Stange hängt unter den Schultern.|Stange zum Bauchnabel ziehen, kurz halten, dann langsam senken.|Sich bei jeder Wiederholung weiter aufrichten.|Agarra la barra al ancho de los hombros, flexiona un poco las rodillas y lleva la cadera hacia atrás. La barra cuelga debajo de los hombros.|Jala la barra hacia el ombligo, aguanta un momento y baja lento.|Enderezarte más en cada repetición.
dbrow|Ein Knie und eine Hand auf die Bank stützen, der Rücken ist waagerecht. Die Hantel hängt am langen Arm.|Hantel Richtung Hüfte ziehen, dann langsam senken. Erst eine Seite, dann die andere.|Den Oberkörper mitdrehen, um mehr Gewicht zu schaffen.|Apoya una rodilla y una mano en la banca, espalda horizontal. La mancuerna cuelga con el brazo estirado.|Jala la mancuerna hacia la cadera y baja lento. Termina un lado y luego el otro.|Girar el torso para poder con más peso.
pullup|Etwas weiter als schulterbreit greifen, Handflächen nach vorn, Bauch anspannen.|Brust Richtung Stange ziehen, bis das Kinn darüber ist, dann langsam senken. Leichter geht es mit Band oder Maschine.|Nur halbe Bewegungen machen oder mit den Beinen strampeln.|Agarra un poco más abierto que los hombros, palmas al frente, abdomen firme.|Lleva el pecho hacia la barra hasta pasar la barbilla y baja lento. Es más fácil con liga o en máquina asistida.|Hacer medias repeticiones o patalear.
backext|Polster knapp unter dem Hüftknochen einstellen, Füße fest, Arme vor der Brust.|Oberkörper mit geradem Rücken senken, dann aus Po und unterem Rücken aufrichten.|Oben überstrecken oder mit Schwung hochkommen.|Ajusta el cojín justo debajo del hueso de la cadera, pies firmes, brazos frente al pecho.|Baja el torso con la espalda recta y sube con glúteos y espalda baja.|Pasarte de la línea recta arriba o subir con impulso.
facepull|Seil etwa auf Gesichtshöhe einstellen, einen Schritt zurückgehen, Arme strecken.|Seil zur Stirn ziehen und die Enden auseinander bewegen. Kurz halten, dann langsam zurück.|Zu viel Gewicht nehmen und sich nach hinten lehnen.|Ajusta la cuerda a la altura de la cara, da un paso atrás y estira los brazos.|Jala la cuerda hacia la frente y separa las puntas. Aguanta un momento y regresa lento.|Usar demasiado peso e inclinarte hacia atrás.
ohp|Stange knapp außerhalb der Schultern greifen und vor dem Hals halten. Füße hüftbreit, Po anspannen.|Stange gerade nach oben drücken und den Kopf kurz zurücknehmen. Am Ende steht sie über der Fußmitte.|Sich nach hinten lehnen, um das Gewicht hochzubekommen.|Agarra la barra justo por fuera de los hombros y sostenla frente al cuello. Pies al ancho de la cadera, glúteos firmes.|Empuja la barra en línea recta y mueve un poco la cabeza hacia atrás para dejarla pasar. Arriba queda sobre la mitad del pie.|Inclinarte hacia atrás para poder subir el peso.
shoulderpress|Sitz so einstellen, dass die Griffe etwa auf Schulterhöhe sind.|Griffe nach oben drücken, bis die Arme fast gestreckt sind, dann langsam senken.|Die Schultern zu den Ohren ziehen.|Ajusta el asiento para que las agarraderas queden a la altura de los hombros.|Empuja hacia arriba hasta casi estirar los brazos y baja lento.|Subir los hombros hacia las orejas.
lateral|Aufrecht stehen, Hanteln seitlich, Ellbogen leicht gebeugt.|Arme seitlich anheben, die Ellbogen führen. Dann langsam senken.|Mit dem Oberkörper Schwung holen.|De pie, mancuernas a los lados, codos un poco flexionados.|Levanta los brazos hacia los lados guiando con los codos. Baja lento.|Tomar impulso con el torso.
reversefly|Mit der Brust zum Polster setzen, Griffe auf Schulterhöhe.|Arme in einem weiten Bogen nach hinten öffnen, kurz halten, dann langsam zurück.|Die Ellbogen stark beugen, dann wird Rudern daraus.|Siéntate con el pecho en el respaldo y las agarraderas a la altura de los hombros.|Abre los brazos hacia atrás en un arco amplio, aguanta un momento y regresa lento.|Flexionar mucho los codos, así se convierte en remo.
curl|Aufrecht stehen, Arme lang, Handflächen nach vorn.|Gewicht zu den Schultern beugen, oben kurz halten, dann langsam ganz strecken.|Mit Hüfte und Rücken Schwung holen.|De pie, brazos estirados, palmas al frente.|Lleva el peso hacia los hombros, aguanta un momento y baja lento hasta estirar por completo.|Tomar impulso con la cadera y la espalda.
hammer|Aufrecht stehen, Hanteln seitlich am Körper.|Hanteln zu den Schultern beugen, ohne die Hände zu drehen. Dann langsam senken.|Die Ellbogen nach vorn wandern lassen.|De pie, mancuernas a los lados del cuerpo.|Lleva las mancuernas hacia los hombros sin girar las manos. Baja lento.|Dejar que los codos se vayan hacia adelante.
triceps|Kabel oben einstellen, nah davor stehen, Ellbogen an den Körper.|Griff nach unten drücken, bis die Arme gestreckt sind, dann langsam zurück bis zum rechten Winkel.|Sich mit dem ganzen Oberkörper auf den Griff lehnen.|Ajusta la polea arriba, párate cerca, codos pegados al cuerpo.|Empuja hacia abajo hasta estirar los brazos y regresa lento hasta el ángulo recto.|Recargar todo el torso sobre el agarre.
dips|Auf die Holme stützen, Arme gestreckt, Oberkörper leicht nach vorn.|Absenken, bis die Oberarme etwa waagerecht sind, dann hochdrücken. Leichter geht es an der Maschine mit Unterstützung.|Zu tief gehen, das belastet die Schultern stark.|Apóyate en las barras con los brazos estirados y el torso un poco hacia adelante.|Baja hasta que los brazos queden casi horizontales y empuja hacia arriba. Es más fácil en la máquina asistida.|Bajar demasiado, eso carga mucho los hombros.
crunch|Vor dem Kabelzug knien, Seil neben den Kopf halten, Hüfte ruhig.|Rippen Richtung Becken einrollen, kurz halten, dann langsam zurück.|Mit den Armen ziehen, statt mit dem Bauch zu arbeiten.|Arrodíllate frente a la polea, cuerda a los lados de la cabeza, cadera quieta.|Lleva las costillas hacia la pelvis, aguanta un momento y regresa lento.|Jalar con los brazos en lugar de usar el abdomen.
legraise|An die Stange hängen oder auf die Unterarme stützen, Bauch anspannen.|Beine nach vorn anheben und am Ende das Becken leicht einrollen, dann langsam senken. Leichter geht es mit gebeugten Knien.|Mit dem ganzen Körper hin und her pendeln.|Cuélgate de la barra o apóyate en los antebrazos, abdomen firme.|Levanta las piernas al frente y al final enrolla un poco la pelvis. Baja lento. Es más fácil con las rodillas flexionadas.|Balancear todo el cuerpo.
rotation|Kabel auf Brusthöhe einstellen, seitlich dazu stehen, Griff mit beiden Händen vor der Brust.|Griff in einem Bogen auf die andere Seite führen, dann langsam zurück. Erst eine Seite, dann die andere.|Nur die Arme bewegen, während der Oberkörper stehen bleibt.|Ajusta la polea a la altura del pecho, párate de lado y toma el agarre con las dos manos frente al pecho.|Lleva el agarre en un arco hacia el otro lado y regresa lento. Termina un lado y luego el otro.|Mover solo los brazos mientras el torso no gira.
`).map(([id, ds, dm, de, ss, sm, se]) => [id, { de: [ds, dm, de], es: [ss, sm, se] }]));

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
