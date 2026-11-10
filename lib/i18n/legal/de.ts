import type { LegalContent } from './types';

/** Deutsche Fassung der statischen Seiten (Über uns, Datenschutz, AGB, Cookies, Kontakt). */
export const deLegal: LegalContent = {
    pages: {
        about: {
            title: 'Über uns — Das Team hinter Sudokuzz | Sudokuzz',
            description:
                'Erfahre mehr über Sudokuzz: ein kostenloses Online-Sudoku mit sechs Varianten, bebilderten Regeln und Hinweisen. Wer wir sind, was wir bauen und warum wir das Raster lieben.',
            heading: 'Über Sudokuzz',
            intro:
                'Sudokuzz ist ein kostenloses Online-Sudoku, das auf einer Idee basiert: Ein wenig Fokus und ein neuer Blickwinkel bringen viel. Wir machen aus dem klassischen 9×9-Raster sechs spielbare Varianten und stellen jedem Rätsel bebilderte Regeln zur Seite, damit du gleichzeitig spielen und lernen kannst.',
            sections: [
                {
                    heading: 'Was Sudokuzz ist',
                    paragraphs: [
                        'Sudokuzz ist ein Sudoku-Spiel direkt im Browser. Es gibt nichts zu installieren und kein Konto: Öffne die Seite, wähle eine Variante und fülle die Zellen. Dein Rätsel, Timer und Einstellungen bleiben auf deinem Gerät, damit ein laufendes Spiel auch einen Seitenaufruf übersteht.',
                        'Die Seite gibt es in fünf Sprachen — Deutsch, Englisch, Französisch, Spanisch und Japanisch — mit denselben Rätseln, Regeln und Tastenkürzeln in jeder Sprache.',
                    ],
                },
                {
                    heading: 'Sechs Varianten, eine Denkweise',
                    paragraphs: [
                        'Klassisch, Killer, Diagonal, Buchstaben, Windoku und Samurai: Jede Variante behält die Zeilen-Spalten-Kasten-Logik bei und fügt eine neue Idee hinzu — Kasten-Summen, Diagonalen, Buchstaben, zusätzliche Fenster oder fünf überlappende Raster.',
                        'Jede Variante gibt es in vier Schwierigkeiten und Rastergrößen von 4×4 bis 16×16, mit Notizen, Rückgängig/Wiederholen, Hinweisen und Timer. Die bebilderte Anleitung unter jedem Brett erklärt die Regeln mit hervorgehobenen Beispielen.',
                    ],
                },
                {
                    heading: 'Wie wir bauen',
                    paragraphs: [
                        'Wir halten das Spiel schnell und datensparsam: Die Rätsel werden lokal in deinem Browser erzeugt und geprüft, und zum Spielen braucht es keine personenbezogenen Daten. Die Seite ist Open Source, und wir messen die Nutzung nur mit anonymen Analyse-Cookies — und nur, wenn du zustimmst.',
                    ],
                },
                {
                    heading: 'Für wen es gedacht ist',
                    paragraphs: [
                        'Für alle, die Logikrätsel mögen: Einsteiger, die die erste Regel lernen, Stammspieler, die ihr Auge für Einzelne schärfen, und Experten, die auf dem Samurai-Brett die nächste Herausforderung suchen. Wer eine Zelle antippen kann, kann spielen.',
                    ],
                },
            ],
        },
        privacy: {
            title: 'Datenschutz — Wie Sudokuzz mit deinen Daten umgeht | Sudokuzz',
            description:
                'Die Sudokuzz-Datenschutzerklärung: welche Daten wir erheben (nur anonyme Analyse-Cookies mit deiner Zustimmung), was wir niemals erheben und wie du deine Daten steuern kannst.',
            heading: 'Datenschutzerklärung',
            intro:
                'Diese Datenschutzerklärung erklärt, welche Informationen Sudokuzz erhebt, warum und welche Kontrolle du darüber hast. Die Kurzfassung: Du kannst das gesamte Spiel spielen, ohne uns personenbezogene Daten zu geben, und die einzigen Cookies, die wir verwenden, sind anonyme Analyse-Cookies, die erst nach deiner Zustimmung geladen werden.',
            sections: [
                {
                    heading: 'Was wir niemals erheben',
                    paragraphs: [
                        'Sudokuzz hat keine Konten, deshalb fragen wir nie nach Name, E-Mail-Adresse oder Passwort zum Spielen. Rätsel werden in deinem Browser erzeugt und gelöst, und dein Fortschritt, Timer, Notizen und Einstellungen werden nur im lokalen Speicher deines Browsers auf deinem Gerät abgelegt.',
                        'Wenn du das Kontaktformular nutzt, wird deine Nachricht über unseren Formularanbieter (Web3Forms) nur deshalb an uns gesendet, damit wir antworten können. Wir verkaufen oder teilen sie nicht.',
                    ],
                },
                {
                    heading: 'Cookies und Analysen',
                    paragraphs: [
                        'Mit deiner Zustimmung laden wir Google Analytics 4 im Consent Mode, das Analyse-Cookies nutzt, um anonyme Spiel- und Seitennutzung zu messen — etwa welche Varianten gespielt werden und wo Spieler hängen bleiben. Ohne Zustimmung werden keine Analyse-Cookies gesetzt und keine Tracking-Skripte ausgeführt.',
                        'Du kannst deine Wahl jederzeit über den Link „Cookie-Einstellungen“ in der Fußzeile ändern. Deine Wahl wird lokal in deinem Browser gespeichert.',
                    ],
                },
                {
                    heading: 'Werbung',
                    paragraphs: [
                        'Hinweise und zusätzliche Fehlversuche können über belohnte Anzeigen unseres Sponsoren-Netzwerks freigeschaltet werden. Werbepartner können beim Anzeigen einer Werbung eigene Cookies setzen; diese unterliegen der eigenen Richtlinie des Werbepartners, nicht der von Sudokuzz. Du kannst Analyse-Cookies jederzeit ablehnen, und Spielen ohne Anzeigen ist jederzeit möglich.',
                    ],
                },
                {
                    heading: 'Wie lange wir Daten speichern',
                    paragraphs: [
                        'Anonyme Analysedaten werden von Google Analytics gemäß dessen eigenen Aufbewahrungseinstellungen (standardmäßig 14 Monate) aufbewahrt und niemals mit deiner Identität verknüpft. Lokale Spieldaten bleiben auf deinem Gerät, bis du den Browserspeicher löschst.',
                    ],
                },
                {
                    heading: 'Deine Rechte und Kontakt',
                    paragraphs: [
                        'Je nachdem, wo du lebst (einschließlich EU/EWR, UK und anderer Regionen mit ähnlichen Gesetzen), hast du möglicherweise das Recht, auf personenbezogene Daten zuzugreifen, sie zu berichtigen oder zu löschen, sowie die Zustimmung jederzeit zu widerrufen. Um diese Rechte auszuüben oder bei Datenschutzfragen nutze das Formular auf unserer Seite „Kontakt“.',
                    ],
                },
            ],
        },
        terms: {
            title: 'Nutzungsbedingungen — Regeln für die Nutzung von Sudokuzz | Sudokuzz',
            description:
                'Die Sudokuzz-Nutzungsbedingungen: faire Nutzung des kostenlosen Spiels, keine Konten und keine Garantien, Drittanbieter-Werbung und Formulardienste sowie Änderungen der Seite.',
            heading: 'Nutzungsbedingungen',
            intro:
                'Diese Bedingungen regeln die Nutzung der Sudokuzz-Website. Wenn du auf Sudokuzz spielst, akzeptierst du sie. Wenn du mit einem Teil dieser Bedingungen nicht einverstanden bist, nutze die Seite bitte nicht.',
            sections: [
                {
                    heading: 'Nutzung des Spiels',
                    paragraphs: [
                        'Sudokuzz wird kostenlos für persönliche, nicht kommerzielle Unterhaltung bereitgestellt. Du darfst frei spielen, lernen und Links zur Seite teilen. Du erklärst dich einverstanden, die Seite nicht zu missbrauchen — zum Beispiel indem du versuchst, sie zu stören, sie in großem Maßstab auszulesen oder sie für rechtswidrige Zwecke zu nutzen.',
                    ],
                },
                {
                    heading: 'Keine Konten, keine Garantien',
                    paragraphs: [
                        'Die Seite wird „wie sie ist“ und „wie verfügbar“ bereitgestellt, ohne Garantien jeglicher Art, ausdrücklich oder stillschweigend. Wir versprechen nicht, dass die Seite immer verfügbar, unterbrechungsfrei oder fehlerfrei ist, und im Browser gespeicherter Spielfortschritt kann verloren gehen, wenn du deine Browserdaten löschst.',
                    ],
                },
                {
                    heading: 'Geistiges Eigentum',
                    paragraphs: [
                        'Der Name Sudokuzz, das Logo, das Design und die Originaltexte sind Eigentum des Seitenbetreibers und durch geltendes Recht geschützt. Die zugrunde liegenden Sudoku-Rätsel selbst sind mathematische Objekte und gehören niemandem; du darfst sie frei genießen.',
                    ],
                },
                {
                    heading: 'Dienste von Drittanbietern',
                    paragraphs: [
                        'Einige Funktionen basieren auf Drittanbietern: Google Analytics (anonyme Nutzungsmessung, nur mit deiner Zustimmung), belohnte Anzeigen unseres Sponsoren-Netzwerks und Web3Forms für die Zustellung von Kontaktformular-Nachrichten. Für diese Dienste gelten deren eigene Bedingungen und Datenschutzerklärungen, die wir dir zur Lektüre empfehlen.',
                    ],
                },
                {
                    heading: 'Änderungen dieser Bedingungen',
                    paragraphs: [
                        'Wir können diese Bedingungen von Zeit zu Zeit aktualisieren. Die aktuelle Fassung ist immer auf dieser Seite veröffentlicht, und das unten genannte Datum zeigt, wann sie geändert wurde. Wenn du die Seite nach einer Änderung weiter nutzt, akzeptierst du die aktualisierten Bedingungen.',
                        'Zuletzt aktualisiert: 10. November 2026.',
                    ],
                },
            ],
        },
        cookies: {
            title: 'Cookie-Richtlinie — Welche Cookies Sudokuzz verwendet | Sudokuzz',
            description:
                'Die Sudokuzz-Cookie-Richtlinie: Die einzigen Erstanbieter-Cookies sind optionale Google-Analytics-Cookies mit Zustimmung, dazu lokaler Speicher für dein Spiel. Jederzeit verwaltbar.',
            heading: 'Cookie-Richtlinie',
            intro:
                'Diese Cookie-Richtlinie erklärt, welche Cookies und ähnlichen Technologien Sudokuzz verwendet, warum und wie du sie steuern kannst. Sudokuzz hält das bewusst klein: keine eigenen Werbe-Cookies, kein Cross-Site-Tracking und Analysen nur mit deiner Zustimmung.',
            sections: [
                {
                    heading: 'Welche Cookies wir verwenden',
                    paragraphs: [
                        'Analyse-Cookies (Google Analytics 4): werden erst gesetzt, nachdem du im Einwilligungsbanner „Analytik akzeptieren“ klickst, und dienen dazu, anonyme Seitenaufrufe und Spielereignisse zu zählen, damit wir die Seite verbessern können. Sie werden entfernt, wenn du „Ablehnen“ wählst oder die Zustimmung später widerrufst.',
                        'Lokaler Speicher (keine Cookies): Deine Theme-Wahl, Brettstil, dein Spielfortschritt, Timer und Cookie-Einwilligung werden im lokalen Speicher deines Browsers gespeichert, damit das Spiel sich deine Einstellungen merkt. Diese Daten verlassen dein Gerät nie.',
                    ],
                },
                {
                    heading: 'Cookies von Drittanbietern',
                    paragraphs: [
                        'Wenn eine belohnte Anzeige gezeigt wird, kann der Werbepartner eigene Cookies setzen, um die Ausspielung zu messen und zu begrenzen. Dafür gilt die Richtlinie des Werbepartners. Wenn du der Analyse zustimmst, werden keine Analyse-Cookies gesetzt — beim freiwilligen Ansehen einer belohnten Anzeige kann der Partner jedoch technisch notwendige Cookies verwenden.',
                    ],
                },
                {
                    heading: 'Cookies verwalten',
                    paragraphs: [
                        'Du kannst deine Analyse-Wahl jederzeit über den Link „Cookie-Einstellungen“ in der Fußzeile ändern; er öffnet das Einwilligungsbanner erneut. Du kannst Cookies und lokalen Speicher auch in den Einstellungen deines Browsers löschen; das Spiel funktioniert weiter, du startest dann nur mit Standardeinstellungen und ohne Einwilligung.',
                    ],
                },
            ],
        },
        contact: {
            title: 'Kontakt — Schreib dem Sudokuzz-Team | Sudokuzz',
            description:
                'Kontaktiere das Sudokuzz-Team: Melde einen Fehler, stelle Fragen zum Spiel, Datenschutz oder Werbung oder sende Feedback. Nutze das Formular — Nachrichten laufen über Web3Forms.',
            heading: 'Kontakt',
            intro:
                'Fragen, Fehlermeldungen, Feedback oder Datenschutzanfragen — wir freuen uns über deine Nachricht. Schick uns über das folgende Formular eine Nachricht, und wir melden uns so schnell wie möglich bei dir.',
            sections: [
                {
                    heading: 'Was du angeben solltest',
                    paragraphs: [
                        'Bei Fehlermeldungen nenne uns bitte Variante, Rastergröße und Schwierigkeit, was du erwartet hast und was stattdessen passiert ist. Bei Datenschutzfragen gib an, welche Seite oder Funktion betroffen ist. Je mehr Details du teilst, desto schneller können wir helfen.',
                    ],
                },
                {
                    heading: 'Wie deine Nachricht behandelt wird',
                    paragraphs: [
                        'Das Formular wird über Web3Forms, einen Drittanbieter-Formulardienst, zugestellt, damit wir deine Nachricht per E-Mail empfangen können. Es werden nur die Felder gesendet, die du ausfüllst, und deine E-Mail-Adresse nutzen wir ausschließlich für die Antwort. Details findest du in unserer Datenschutzerklärung.',
                    ],
                },
                {
                    heading: 'Antwortzeit',
                    paragraphs: [
                        'Wir sind ein kleines Team, rechne daher bitte mit einigen Werktagen bis zur Antwort. Fehlermeldungen, die ein Rätsel blockieren, werden priorisiert.',
                    ],
                },
            ],
        },
    },
    contactForm: {
        nameLabel: 'Dein Name',
        namePlaceholder: 'z. B. Alex',
        emailLabel: 'E-Mail-Adresse',
        emailPlaceholder: 'du@beispiel.de',
        subjectLabel: 'Betreff',
        subjectPlaceholder: 'z. B. Fehlermeldung bei Killer-Sudoku',
        messageLabel: 'Nachricht',
        messagePlaceholder: 'Beschreibe, was passiert ist oder was du wissen möchtest…',
        submit: 'Nachricht senden',
        sending: 'Wird gesendet…',
        requiredNote: 'Name, E-Mail und Nachricht sind erforderlich.',
        successTitle: 'Nachricht gesendet!',
        successBody: 'Danke für deine Nachricht — wir antworten auf deine E-Mail, sobald wir können.',
        errorTitle: 'Etwas ist schiefgelaufen',
        errorBody: 'Deine Nachricht konnte nicht gesendet werden. Bitte versuche es in einem Moment erneut oder prüfe, ob alle Pflichtfelder ausgefüllt sind.',
    },
};
