import type { LearningContentByCategory } from '../types';

/** German guide copy for all six variants. */
export const deContent: LearningContentByCategory = {
    classic: {
        name: 'Klassisch',
        title: 'Klassisches Sudoku spielen: Regeln & bebilderte Anleitung',
        description: 'Spiele klassisches Sudoku online und lerne, wie es gelöst wird. Markierte Zeilen, Spalten und Blöcke, Einsteigertipps, Fakten und Antworten auf häufige Fragen.',
        intro: 'Eine ruhige Aufgabe mit einem klaren Ziel: das Raster mit Logik vollständig füllen. In einem klassischen 9×9-Sudoku enthält jede Zeile, jede Spalte und jeder 3×3-Block die Zahlen 1–9 genau einmal. Beginne mit den Vorgaben und schließe dann aus dem, was fehlt, auf deinen nächsten Zug.',
        rule: 'Jede Zahl einmal pro Zeile, Spalte und Block. Vorgegebene Zahlen bleiben fest.',
        lessons: [
            { title: 'Lies eine Zeile von links nach rechts', mode: 'row', legend: 'Eine vollständige Zeile', caption: 'Die blaue Zeile enthält 1–9. Das helle Feld ergänzt sie mit der 5.', text: 'Beginne mit einer fast vollständigen Zeile. Notiere die vorhandenen Ziffern und vergleiche sie mit 1–9. Fehlt nur eine einzige Ziffer, gehört sie in das leere Feld. Im Beispiel ist die gesamte erste Zeile markiert, damit du sie von links nach rechts mitverfolgen kannst.', tip: 'Hier lassen 1, 2, 3, 4, 6, 7, 8 und 9 nur eine Möglichkeit übrig: die 5.' },
            { title: 'Sieh die Spalte hinunter', mode: 'column', legend: 'Eine vollständige Spalte', caption: 'Folge der markierten Spalte von oben nach unten. Ihre fehlende Zahl ist die 9.', text: 'Dieselbe Regel gilt von oben nach unten. Eine Ziffer darf in einer Spalte nicht doppelt vorkommen, auch wenn die Felder in verschiedenen Blöcken liegen. Prüfe vor jedem Eintrag die ganze Spalte und die Zeile: Was in eine Richtung passt, kann durch die andere ausgeschlossen sein.', tip: 'Scanne alle neun Felder, nicht nur die drei innerhalb des aktuellen Blocks.' },
            { title: 'Nimm den 3×3-Block mit dazu', mode: 'box', legend: 'Ein 3×3-Block', caption: 'Der mittlere Block ist eine Gruppe aus neun Feldern. Jede Ziffer erscheint einmal.', text: 'Dickere Linien teilen ein 9×9-Raster in neun 3×3-Blöcke. Auch jeder Block braucht alle Zahlen von 1–9. Verbinde die Blockregel mit Zeilen- und Spaltenregel: Der richtige Wert eines Feldes muss alle drei Gruppen gleichzeitig erfüllen.', tip: 'Nutze die Notizen, wenn mehr als eine Zahl möglich bleibt.' },
        ],
        facts: [
            { value: '81', label: 'Felder im Standardraster', detail: 'Neun Zeilen mal neun Spalten.' },
            { value: '27', label: 'Zu prüfende Gruppen', detail: 'Neun Zeilen, neun Spalten und neun Blöcke.' },
            { value: '45', label: 'Summe einer vollen Einheit', detail: 'Die Ziffern 1 bis 9 ergeben zusammen 45.' },
        ],
        faqs: [
            { question: 'Brauche ich Mathematik für klassisches Sudoku?', answer: 'Für klassisches Sudoku ist kein Rechnen nötig. Die Ziffern sind Symbole, und das Rätsel wird gelöst, indem du prüfst, wo jedes Symbol ohne Wiederholung Platz findet.' },
            { question: 'Was ist der beste erste Zug für Einsteiger?', answer: 'Suche eine Zeile, eine Spalte oder einen Block mit nur einem leeren Feld. Gibt es keine, wähle eine fast vollständige Gruppe und schließe Kandidaten über die kreuzenden Zeilen und Spalten aus.' },
            { question: 'Kann ich kleinere oder größere Sudokus spielen?', answer: 'Ja. Klassisches Sudoku auf Sudokuzz unterstützt Raster mit 4×4, 6×6, 9×9, 12×12 und 16×16 Feldern. Der Zeichensatz und die Blockmaße ändern sich mit der gewählten Größe.' },
        ],
    },
    killer: {
        name: 'Killer',
        title: 'Killer-Sudoku spielen: Käfigregeln & Lösungstipps',
        description: 'Lerne Killer-Sudoku mit bebilderten Käfigsummen, markierten Feldern sowie Zeilen- und Blockbeispielen. Spiele online und entdecke Kombinationen, Regeln und Tipps.',
        intro: 'Killer-Sudoku verbindet die bekannten Zeilen-, Spalten- und Blockregeln mit kleinen Zellgruppen, den Käfigen. Jeder Käfig hat eine Zielsumme. Seine Einträge müssen diese Summe ergeben, ohne dass sich innerhalb des Käfigs eine Ziffer wiederholt. So grenzt du mit Platzierungslogik und einfacher Addition die Möglichkeiten ein.',
        rule: 'Es gelten die klassischen Sudoku-Regeln, jede Käfigsumme muss stimmen und keine Ziffer darf sich im Käfig wiederholen.',
        lessons: [
            { title: 'Lies die kleine Zahl im Käfig', mode: 'cage', legend: 'Ein Käfig aus zwei Feldern', caption: 'Die umrandeten Felder bilden einen Käfig mit Summe 3: 1 + 2.', text: 'Eine gestrichelte Umrandung markiert die Felder eines Käfigs. Die kleine Zahl im ersten Feld ist die Zielsumme und kein Eintrag für dieses Feld. Im Beispiel ergeben zwei Felder zusammen 3, sie müssen also 1 und 2 enthalten. Welche Ziffer wohin gehört, hängt vom restlichen Raster ab.', tip: 'Ein Käfig darf eine Blockgrenze überschreiten. Folge seiner Umrandung, nicht den dickeren Blocklinien.' },
            { title: 'Finde Kombinationen vor den Positionen', mode: 'cage-combinations', legend: 'Ein Käfig mit Summe 10', caption: 'Dieser Zweierkäfig ergibt 10. Die gezeigte Belegung ist 9 + 1.', text: 'Für einen Zweierkäfig mit Summe 10 kommen die Paare 1 und 9, 2 und 8, 3 und 7 oder 4 und 6 infrage. 5 und 5 ist nicht erlaubt, weil eine Ziffer im Käfig nur einmal vorkommen darf. Prüfe die kreuzenden Zeilen und Spalten, um zu entscheiden, welches Paar wirklich passt.', tip: 'Trenne die möglichen Kombinationen von der Frage, welches Feld welche Ziffer bekommt.' },
            { title: 'Verbinde Käfige mit den Sudoku-Regeln', mode: 'cage-peers', legend: 'Käfig und kreuzende Gruppen', caption: 'Der Käfig ist umrandet; seine Zeile und sein Block liefern zusätzliche Bedingungen.', text: 'Eine korrekte Summe allein genügt nicht. Jeder Eintrag muss auch zu Zeile, Spalte und Block passen. Auf einem 9×9-Raster ergibt jede vollständige Zeile, jede Spalte und jeder Block 45. Füllen Käfige eine dieser Gruppen fast aus, kannst du durch Subtrahieren der Summen manchmal den Rest bestimmen.', tip: 'Nutze die 45 nur für eine vollständige 1–9-Einheit. Ein Teilkäfig kann über sie hinausreichen.' },
        ],
        facts: [
            { value: '45', label: 'Die Summe von 1–9', detail: 'Nützlich, wenn Käfige eine komplette Zeile, Spalte oder einen Block aufteilen.' },
            { value: '3', label: 'Kleinste Zweiersumme', detail: 'Mit verschiedenen positiven Ziffern ist das Paar 1 und 2.' },
            { value: '17', label: 'Größte Zweiersumme', detail: 'Auf einem 9×9-Raster bleibt nur 8 und 9.' },
        ],
        faqs: [
            { question: 'Darf sich eine Ziffer in einem Killer-Käfig wiederholen?', answer: 'Nein. Auch wenn die Summe stimmen würde, müssen die Ziffern in einem Käfig verschieden sein. Zeilen-, Spalten- und Blockregeln gelten weiterhin.' },
            { question: 'Zählt die Käfigsumme als Zahl im Raster?', answer: 'Nein. Die kleine Summe ist ein Hinweis für die ganze umrandete Gruppe. In jedes ihrer Felder trägst du weiterhin eine normale Ziffer ein.' },
            { question: 'Warum enthält dieses Killer-Sudoku Vorgaben?', answer: 'Sudokuzz kombiniert Käfige mit festen Startziffern. Diese Hinweise erleichtern den Einstieg, während die Käfigsummen- und Wiederholungsregeln weiter gelten.' },
        ],
    },
    diagonal: {
        name: 'Diagonal',
        title: 'Diagonal-Sudoku spielen: Sudoku-X-Regeln erklärt',
        description: 'Spiele Diagonal-Sudoku und lerne Sudoku X mit markierten Rastern. Verstehe beide Diagonalen, das Mittelfeld, die klassischen Regeln und Einsteigertipps.',
        intro: 'Diagonal-Sudoku, auch Sudoku X genannt, ergänzt das klassische Rätsel um zwei Regeln. Beide Diagonalen von Ecke zu Ecke müssen den vollständigen Zeichensatz ohne Wiederholung enthalten. Das markierte X gibt dir zwei zusätzliche Gruppen, wenn Zeilen, Spalten und Blöcke nicht ausreichen.',
        rule: 'Jede Zeile, jede Spalte, jeder Block und jede der beiden Hauptdiagonalen enthält 1–9 genau einmal.',
        lessons: [
            { title: 'Folge der ersten Diagonale', mode: 'diagonal', legend: 'Von links oben nach rechts unten', caption: 'Die Hauptdiagonale verläuft von der linken oberen zur rechten unteren Ecke.', text: 'Verfolge die markierten Felder von einer Ecke zur gegenüberliegenden. Auf einem 9×9-Raster müssen diese neun Felder 1–9 genau einmal enthalten. Eine Ziffer, die hier schon steht, darf entlang dieser Linie nicht erneut vorkommen, auch wenn die Felder in verschiedenen Blöcken liegen.', tip: 'Nur die vollständige Diagonale von Ecke zu Ecke ist eine zusätzliche Gruppe, nicht jede schräge Linie.' },
            { title: 'Prüfe den zweiten Arm des X', mode: 'anti-diagonal', legend: 'Von rechts oben nach links unten', caption: 'Die zweite Diagonale ist eine eigene Gruppe mit einem eigenen vollständigen Satz 1–9.', text: 'Die andere Diagonale verläuft von der rechten oberen zur linken unteren Ecke. Behandle sie als eigene Gruppe und nicht als Teil einer gemeinsamen Region aus 18 Feldern. Dieselbe Ziffer darf auf beiden Diagonalen je einmal vorkommen, solange ihre Platzierungen die normalen Sudoku-Regeln erfüllen.', tip: 'Prüfe bei einem Feld nur die Diagonale oder Diagonalen, die wirklich durch dieses Feld verlaufen.' },
            { title: 'Nutze das Zentrum als Treffpunkt', mode: 'diagonal-peers', legend: 'Das Zentrum gehört zu beiden', caption: 'Das helle Mittelfeld gehört auf diesem 9×9-Raster zu beiden Diagonalen.', text: 'Bei ungeraden Rastergrößen wie 9×9 treffen sich beide Hauptdiagonalen im Mittelfeld. Dieses Feld muss Zeile, Spalte, Block und beide Diagonalen erfüllen. Wer dort Kandidaten aus allen fünf Gruppen ausschließt, kommt oft schnell weiter. Andere diagonale Felder gehören meist nur zu einem Arm des X.', tip: 'Gerade Rastergrößen haben kein gemeinsames Mittelfeld für beide Diagonalen.' },
        ],
        facts: [
            { value: '2', label: 'Zusätzliche Gruppen', detail: 'Zwei Diagonalen, die sich ein Mittelfeld teilen.' },
            { value: '9', label: 'Felder je Diagonale', detail: 'Bei einem Raster mit 9×9 Feldern.' },
            { value: '1', label: 'Gemeinsames Feld', detail: 'Auf ungeraden Rastern gehört das Zentrum zu beiden Diagonalen.' },
        ],
        faqs: [
            { question: 'Ist Diagonal-Sudoku schwerer als klassisches Sudoku?', answer: 'Es hat dieselbe Grundstruktur, aber zwei zusätzliche Gruppen. Diese Einschränkungen können das Lösen erleichtern, weil mehr Kandidaten ausgeschlossen werden.' },
            { question: 'Gelten die Diagonalregeln für alle schrägen Linien?', answer: 'Nein. Nur die beiden durchgehenden Diagonalen von Ecke zu Ecke sind zusätzliche Gruppen.' },
            { question: 'Kann Sudoku X in jeder Rastergröße gespielt werden?', answer: 'Sudokuzz bietet Diagonal-Sudoku mit 4×4, 6×6, 9×9 und 16×16 Feldern. Bei geraden Größen gibt es kein gemeinsames Mittelfeld.' },
        ],
    },
    alphabet: {
        name: 'Buchstaben',
        title: 'Buchstaben-Sudoku spielen: Regeln & bebilderte Beispiele',
        description: 'Lerne Buchstaben-Sudoku mit markierten Buchstabenzeilen, Spalten und Blöcken. Spiele A–I-Sudoku online und entdecke Zeichensätze, Einsteigertipps und häufige Fragen.',
        intro: 'Buchstaben-Sudoku ersetzt Zahlen durch Buchstaben und behält dieselbe Platzierungslogik. Auf einem 9×9-Raster nutzt du A–I, sodass jede Zeile, jede Spalte und jeder 3×3-Block jeden Buchstaben genau einmal enthält. Du musst keine Wörter bilden: Buchstaben sind Symbole, genau wie Ziffern im klassischen Sudoku.',
        rule: 'Jeder erlaubte Buchstabe steht einmal in jeder Zeile, jeder Spalte und jedem Block. Weder Rechnen noch Wörterbilden ist nötig.',
        lessons: [
            { title: 'Vervollständige eine Buchstabenzeile', mode: 'letters-row', legend: 'A–I in der Zeile', caption: 'Die erste Zeile nutzt A–I genau einmal. Das helle Feld ergänzt das Set mit E.', text: 'Vergleiche die Buchstaben einer Zeile mit dem vollständigen Zeichensatz auf der Tastatur. Auf einem 9×9-Raster sind das A, B, C, D, E, F, G, H und I. Fehlt nur noch ein Buchstabe, ist er gesetzt. Die markierte Zeile zeigt ein vollständiges Beispiel.', tip: 'Betrachte die Buchstaben als neun verschiedene Spielsteine. Sie müssen kein Wort ergeben.' },
            { title: 'Prüfe den senkrechten Zeichensatz', mode: 'letters-column', legend: 'Jeder Buchstabe einmal senkrecht', caption: 'Die blaue Spalte enthält A–I ohne Wiederholung. Ihr helles Feld ist I.', text: 'Bevor du einen Buchstaben einträgst, sieh die gesamte Spalte hinunter. Ein Buchstabe, der in der Zeile fehlt, kann in der Spalte bereits stehen – dann fällt das Feld aus. Wer waagerecht und senkrecht prüft, vermeidet die häufigsten Einsteigerfehler.', tip: 'Nutze die Buchstabentastatur auf dem Bildschirm oder tippe den Buchstaben direkt ein.' },
            { title: 'Vervollständige den Block, nicht ein verstecktes Wort', mode: 'letters-box', legend: 'Ein vollständiger Buchstabenblock', caption: 'Der umrandete 3×3-Block braucht alle neun Buchstaben, genau wie ein Zahlenblock.', text: 'Jeder dick umrandete Block braucht jeden erlaubten Buchstaben genau einmal. Nutze die Buchstaben, die im Block schon stehen, und prüfe dann die kreuzende Zeile und Spalte des leeren Feldes. Bei anderen Rastergrößen ändert sich der Zeichensatz: A–D bei 4×4, A–F bei 6×6 und A–P bei 16×16.', tip: 'Auf größeren Buchstabenrastern sind H und N auch Eingabetasten. Für Hinweise und Notizen nutzt du die Schaltflächen.' },
        ],
        facts: [
            { value: 'A–I', label: 'Der Zeichensatz bei 9×9', detail: 'Neun Buchstaben stehen für neun Ziffern.' },
            { value: '0', label: 'Wörter, die du bilden musst', detail: 'Buchstaben-Sudoku ist ein Platzierungsrätsel, keine Wortsuche.' },
            { value: 'A–P', label: 'Der Zeichensatz bei 16×16', detail: 'Größere Raster brauchen sechzehn verschiedene Buchstaben.' },
        ],
        faqs: [
            { question: 'Unterscheidet sich Buchstaben-Sudoku von Zahlen-Sudoku?', answer: 'Nur die Symbole unterscheiden sich; die Regeln für Zeilen, Spalten und Blöcke bleiben gleich. Ersetzt du jeden Buchstaben konsistent durch eine Ziffer, entsteht ein gleichwertiges Platzierungsrätsel.' },
            { question: 'Müssen die Buchstaben ein Wort ergeben?', answer: 'Nein. Ziel ist, jeden erlaubten Buchstaben genau einmal pro Zeile, Spalte und Block zu verwenden. Buchstabenreihenfolge und Wortbedeutung spielen keine Rolle.' },
            { question: 'Welche Buchstaben werden auf kleinen Rastern genutzt?', answer: 'Ein 4×4-Raster nutzt A–D, ein 6×6-Raster A–F. Auf 9×9 stehen A–I zur Verfügung, auf 16×16 A–P.' },
        ],
    },
    windoku: {
        name: 'Windoku',
        title: 'Windoku spielen: Fenster-Sudoku-Regeln & Beispiele',
        description: 'Lerne Windoku mit markierten Fensterbereichen, Zeilen, Spalten und Blöcken. Spiele Fenster-Sudoku online und verstehe die zusätzlichen Gruppen an bebilderten Beispielen.',
        intro: 'Windoku ergänzt ein klassisches Sudoku-Raster um schattierte Fensterbereiche. Beim Standardraster mit 9×9 Feldern müssen vier zusätzliche 3×3-Fenster die Ziffern 1–9 je genau einmal enthalten. Diese Bereiche liegen versetzt zu den normalen Blöcken, sodass ein einzelnes Feld mehrere Bedingungssysteme verbindet.',
        rule: 'Es gelten die Regeln für Zeilen, Spalten und Blöcke; zusätzlich steht 1–9 in jedem markierten 3×3-Fenster genau einmal.',
        lessons: [
            { title: 'Finde die vier zusätzlichen Fenster', mode: 'windows', legend: 'Vier zusätzliche 3×3-Gruppen', caption: 'Die vier markierten Fenster liegen zwischen den normalen Blockgrenzen.', text: 'Die schattierten Fenster sind echte Gruppen und keine Dekoration. Auf einem 9×9-Raster belegen sie die Zeilen 2–4 und 6–8, kombiniert mit den Spalten 2–4 und 6–8. Jedes Fenster braucht einen vollständigen Satz 1–9. Halte diese versetzten Bereiche von den neun normalen Blöcken getrennt.', tip: 'Ein normaler Block folgt den dicken Rasterlinien; ein Fenster folgt seiner markierten Fläche.' },
            { title: 'Löse ein Fenster nach dem anderen', mode: 'window', legend: 'Das obere linke Fenster', caption: 'Dieses Fenster enthält neun verschiedene Ziffern. Prüfe es als eine Einheit.', text: 'Wähle ein Fenster mit mehreren bekannten Werten. Bestimme die fehlenden Ziffern und prüfe dann die möglichen Positionen im Fenster. Jeder Kandidat muss auch zu Zeile, Spalte und normalem Block passen. Eine Ziffer darf in jedem der vier Fenster einmal vorkommen, so wie in jedem Block.', tip: 'Behandle nicht alle markierten Felder als eine große Gruppe. Jedes Fenster hat seine eigene Wiederholungsregel.' },
            { title: 'Nutze die Überlappung zum Ausschließen', mode: 'window-peers', legend: 'Ein Fenster und seine Nachbarn', caption: 'Das helle Feld gehört zum blauen Fenster und zu den kreuzenden Sudoku-Gruppen.', text: 'Ein Fensterfeld gehört zu einer Zeile, einer Spalte, einem Standardblock und einem zusätzlichen Fenster. Prüfe alle vier, bevor du eine Ziffer setzt. Hat eine Ziffer im Fenster nur eine mögliche Position, ist dieses Feld gesetzt, auch wenn Zeile oder Block noch mehrere leere Felder haben.', tip: 'Wechsle zwischen Blöcken und Fenstern, wenn eine Gruppe keine neuen Informationen mehr liefert.' },
        ],
        facts: [
            { value: '4', label: 'Zusätzliche Fenster bei 9×9', detail: 'Jedes Fenster bringt eine weitere Gruppe mit lauter verschiedenen Symbolen.' },
            { value: '36', label: 'Fensterfelder bei 9×9', detail: 'Vier getrennte Fenster mit je neun Feldern.' },
            { value: '31', label: 'Gruppen insgesamt bei 9×9', detail: 'Die üblichen 27 Sudoku-Gruppen plus vier Fenster.' },
        ],
        faqs: [
            { question: 'Sind die schattierten Windoku-Fenster dasselbe wie normale Blöcke?', answer: 'Nein. Normale Blöcke folgen den dickeren Rasterlinien. Windoku-Fenster sind zusätzliche, versetzte Bereiche, die einige dieser Blockgrenzen überschreiten.' },
            { question: 'Darf dieselbe Zahl in zwei verschiedenen Fenstern vorkommen?', answer: 'Ja, solange ihre Platzierungen alle anderen Sudoku-Bedingungen erfüllen. Jedes einzelne Fenster muss 1–9 einmal enthalten; die vier Fenster sind getrennte Gruppen.' },
            { question: 'Wie unterscheidet sich das 16×16-Windoku?', answer: 'Sudokuzz nutzt beim 16×16-Windoku Standardblöcke mit 4×4 Feldern und neun markierte 4×4-Fenster. Jede Zeile, Spalte, jeder Block und jedes Fenster braucht alle sechzehn Symbole einmal.' },
        ],
    },
    samurai: {
        name: 'Samurai',
        title: 'Samurai-Sudoku spielen: Regeln für fünf Raster',
        description: 'Lerne Samurai-Sudoku mit bebilderten Fünf-Raster-Boards und markierten Überlappungen. Verstehe gemeinsame Felder, lokale Sudoku-Regeln, Tipps und Fakten.',
        intro: 'Samurai-Sudoku verbindet fünf 9×9-Raster zu einem größeren Rätsel: vier Eckraster und ein zentrales Raster. Ein 3×3-Block jedes Eckrasters überlappt einen Block im Zentrum. Diese gemeinsamen Felder müssen in beiden Rastern denselben Wert haben, sodass ein Schluss an einer Stelle auch an einer anderen hilft.',
        rule: 'Löse alle fünf Raster mit den klassischen Sudoku-Regeln. Jedes überlappende Feld ist ein gemeinsamer Eintrag, keine zwei unabhängigen Felder.',
        lessons: [
            { title: 'Verstehe, wie die fünf Raster zusammenpassen', mode: 'samurai-layout', legend: 'Vier Ecken und ein Zentrum', caption: 'Das zentrale Raster verbindet vier Eckraster über gemeinsame 3×3-Blöcke.', text: 'Stell dir das Board als fünf vertraute Sudoku-Rätsel vor, die an ihren Ecken verbunden sind. Jedes 9×9-Raster hat eigene Zeilen, Spalten und Blöcke. Lücken zwischen den Rastern sind keine Spielfelder. Über die gesamte Breite des zusammengesetzten Boards gilt keine gemeinsame 1–9-Regel.', tip: 'Bestimme zuerst die Grenzen eines 9×9-Rasters, bevor du eine Zeile oder Spalte prüfst.' },
            { title: 'Behandle Überlappungen als gemeinsamen Raum', mode: 'samurai-overlap', legend: 'Vier gemeinsame Blöcke', caption: 'Violette Blöcke gehören zu zwei Rastern. Das helle Feld ist ein gemeinsamer Eintrag.', text: 'Jede markierte Überlappung ist ein vollständiger 3×3-Block, der zu einem Eckraster und zum Zentrum gehört. Eine dort gesetzte Ziffer muss die entsprechenden Zeilen und Spalten beider Raster erfüllen. Im spielbaren Board oben aktualisiert sich die passende Position automatisch.', tip: 'Eine durch ein Raster erzwungene Zahl schließt Kandidaten im anderen Raster sofort aus.' },
            { title: 'Löse lokal und gib Informationen weiter', mode: 'samurai-local', legend: 'Ein Raster nach dem anderen', caption: 'Innerhalb jedes der fünf Raster gelten die normalen 9×9-Sudoku-Regeln.', text: 'Beginne mit einer fast vollständigen Zeile, Spalte oder einem Block in dem Raster, das den klarsten Zug bietet. Sobald du ein gemeinsames Feld gelöst hast, prüfe das Nachbarraster auf neue Schlüsse. Wiederhole das zwischen Eckrastern und Zentrum, bis alle fünf vollständig sind.', tip: 'Mit Tab wechselst du zwischen den Rastern, oder du klickst direkt auf den gewünschten Teil des Samurai-Boards.' },
        ],
        facts: [
            { value: '5', label: 'Verbundene Sudoku-Raster', detail: 'Vier Eckraster umgeben ein zentrales Raster.' },
            { value: '4', label: 'Gemeinsame 3×3-Blöcke', detail: 'Jedes Eckraster überlappt das Zentrum einmal.' },
            { value: '369', label: 'Eindeutige Spielfelder', detail: 'Fünfmal 81 Felder minus vier gemeinsame Blöcke mit neun Feldern.' },
        ],
        faqs: [
            { question: 'Wie viele Felder hat ein Samurai-Sudoku?', answer: 'Ein übliches Samurai-Rätsel mit fünf Rastern hat 369 eindeutige Spielfelder. Die fünf 9×9-Raster enthalten 405 Feldpositionen, doch vier überlappende 3×3-Blöcke zählen nur einmal.' },
            { question: 'Muss eine komplette Zeile über das große Samurai-Board 1–9 enthalten?', answer: 'Nein. Zeilen- und Spaltenbedingungen gelten innerhalb jedes einzelnen 9×9-Rasters. Das gesamte Mehrraster-Layout ist kein einziges großes klassisches Sudoku.' },
            { question: 'Kann ich die fünf Raster unabhängig lösen?', answer: 'Jedes Raster folgt den klassischen Sudoku-Regeln, aber überlappende Einträge müssen übereinstimmen. Nutze Schlüsse aus den gemeinsamen Blöcken, um Informationen zwischen den Rastern zu übertragen.' },
        ],
    },
};
