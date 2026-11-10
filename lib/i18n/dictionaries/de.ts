import type { Dictionary } from '../types';

/** German (Germany, Austria, Switzerland). */
export const de: Dictionary = {
    localeName: 'Deutsch',

    nav: {
        main: 'Hauptnavigation',
        skipToMain: 'Zum Hauptinhalt springen',
        home: 'Sudokuzz Startseite',
        language: 'Sprache',
        languageHint: 'Sprache der Website wählen',
        fullscreen: 'Vollbild',
        exitFullscreen: 'Vollbild verlassen',
        openSettings: 'Einstellungen öffnen',
        settings: 'Einstellungen',
        categories: {
            classic: 'Klassisch',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Buchstaben',
            windoku: 'Windoku',
            samurai: 'Samurai',
        },
    },

    game: {
        time: 'Zeit',
        pause: 'Pause',
        resume: 'Fortsetzen',
        paused: 'Pausiert',
        gamePaused: 'Spiel pausiert',
        mistakes: 'Fehler',
        empty: 'Leer',
        undo: 'Rückgängig',
        redo: 'Wiederholen',
        erase: 'Löschen',
        notes: 'Notizen',
        hint: 'Tipp',
        settings: 'Einstellungen',
        ad: 'Anzeige',
        noteOn: 'AN',
        undoTitle: 'Rückgängig (Strg+Z)',
        redoTitle: 'Wiederholen (Strg+Y)',
        eraseTitle: 'Löschen (Entf)',
        notesTitle: 'Notizen (N)',
        hintTitle: 'Tipp (H)',
        hintSponsorTitle: 'Sponsor besuchen',
        newGame: '＋ Neues Spiel',
        gridSize: 'Rastergröße',
        difficulty: 'Schwierigkeit',
        puzzleOptions: 'Rätseloptionen',
        categoryLabel: 'Variante',
        difficultyLabel: 'Schwierigkeit',
        gridSizeLabel: 'Rastergröße',
        padNumbers: 'Zahlen',
        padAlphabet: 'Buchstaben',
        fiveGrid: '5 Raster',
        cellLabel: 'Feld in Zeile und Spalte {index}',
        cellValue: ', {value}',
        cellEmpty: ', leer',
        sudokuPuzzle: 'Sudoku-Rätsel',
        preparingPuzzle: 'Rätsel wird vorbereitet …',
        solved: 'Sudoku gelöst!',
        playAgain: 'Noch einmal spielen',
        solvedSummary: '{size} · {difficulty} · in {time} mit {mistakes} Fehlern gelöst.',
        hintLine: { move: 'bewegen', fill: 'eintragen', erase: 'löschen', notes: 'Notizen', hint: 'Tipp' },
    },

    difficulty: {
        easy: 'Leicht',
        medium: 'Mittel',
        hard: 'Schwer',
        expert: 'Experte',
    },

    loading: {
        preparing: 'Rätsel „{name}“ wird vorbereitet',
    },

    settings: {
        title: 'Einstellungen',
        dialogLabel: 'Spieleinstellungen',
        close: 'Einstellungen schließen',
        theme: 'Design',
        boardStyle: 'Rasterstil',
        themes: { dark: 'Dunkel', light: 'Hell' },
        styles: { classic: 'Klassisch', rounded: 'Abgerundet', minimal: 'Minimal', bold: 'Kräftig', paper: 'Papier' },
    },

    themeToggle: {
        lightTheme: 'Helles Design',
        darkTheme: 'Dunkles Design',
        light: 'Hell',
        dark: 'Dunkel',
    },

    guard: {
        eyebrow: 'SPIEL LÄUFT',
        title: 'Aktuelles Spiel verlassen?',
        body: 'Du hast dieses Rätsel bereits begonnen. Wenn du jetzt gehst, geht dein Fortschritt verloren.',
        keepPlaying: 'Weiterspielen',
        leaveGame: 'Spiel verlassen',
    },

    ad: {
        sponsored: 'Anzeige',
        rewardReady: 'Belohnung bereit',
        rewardIn: 'Belohnung in {seconds} s',
        close: 'Anzeige schließen',
        countdown: 'Countdown bis zur Belohnung',
        hintTitle: 'Brauchst du einen Hinweis?',
        hintBody: 'Schau dir SwipePost an. Gleich wird ein Tipp in deinem Rätsel aufgedeckt.',
        mistakeTitle: 'Spiel einfach weiter',
        mistakeBody: 'Schau dir SwipePost an. Gleich werden automatisch drei zusätzliche Fehler-Chancen gutgeschrieben.',
        yourReward: 'Deine Belohnung',
        extraChances: '+3 Fehler-Chancen',
        oneHint: '1 Tipp aufgedeckt',
        hintSuccess: 'Tipp erfolgreich angezeigt!',
        chancesSuccess: '3 zusätzliche Chancen hinzugefügt!',
        visitWebsite: 'Website besuchen',
        adTag: 'Anzeige',
        swipePostTitle: 'SwipePost — beeindruckende Karussells erstellen',
        swipePostBody: 'Erstelle mühelos schöne Instagram-Karussellposts.',
        tryNow: 'Jetzt testen ↗',
    },

    footer: {
        blurb: 'Sechs Arten, Sudoku zu spielen – Klassisch, Killer, Diagonal, Buchstaben, Windoku und Samurai. Ein wenig Fokus. Ein neuer Blickwinkel.',
        chips: ['6 Varianten', '4 Schwierigkeiten', 'Raster 4×4 – 16×16', '2 Designs'],
        play: 'Spielen',
        learn: 'Lernen',
        company: 'Unternehmen',
        languages: 'Sprachen',
        playAria: 'Variante spielen',
        learnAria: 'Sudoku lernen',
        companyAria: 'Unternehmen und rechtliche Seiten',
        atAGlance: 'Auf einen Blick',
        links: {
            classic: 'Klassisch',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Buchstaben',
            windoku: 'Windoku',
            samurai: 'Samurai',
            howToPlay: 'Spielanleitung',
            facts: 'Fakten zur Variante',
            controls: 'Bedienung & Tastenkürzel',
            faq: 'Häufige Fragen',
            explore: 'Varianten entdecken',
            about: 'Über uns',
            privacy: 'Datenschutz',
            terms: 'Nutzungsbedingungen',
            cookies: 'Cookie-Richtlinie',
            contact: 'Kontakt',
        },
        copyright: 'Sudokuzz · © {year} · Spielen, lernen und das Raster einmal anders sehen.',
        backToPuzzle: 'Zurück zum Rätsel',
    },

    guide: {
        overline: 'EIN WENIG LOGIK. EIN KLARERER KOPF.',
        homeHeading: 'Sudoku online spielen.',
        homeHeadingSub: 'Verstehe die Logik hinter jedem Zug.',
        variantHeading: {
            classic: 'Klassisches Sudoku.',
            killer: 'Killer-Sudoku.',
            diagonal: 'Diagonal-Sudoku.',
            alphabet: 'Buchstaben-Sudoku.',
            windoku: 'Windoku.',
            samurai: 'Samurai-Sudoku.',
        },
        variantHeadingSub: 'Lerne die Regeln, erkenne die Möglichkeiten.',
        homeIntro:
            'Finde deinen Fokus mit sechs Sudoku-Varianten. Starte mit dem klassischen Rätsel oben oder entdecke Käfige, Diagonalen, Buchstaben, Fenster und verbundene Raster. Diese bebilderte Anleitung beginnt mit den drei Regeln, die jedes klassische Sudoku ausmachen.',
        backToPuzzle: 'Zurück zum Rätsel',
        exploreRules: 'Regeln entdecken',
        ruleNutshell: 'Die Regel in Kürze',
        followHighlight: 'FOLGE DER MARKIERUNG',
        howToPlay: 'So spielst du {name}-Sudoku',
        howToPlaySub: 'Drei Ideen, direkt am Raster gezeigt. Ein Zug nach dem anderen.',
        ruleLabel: 'DIE REGEL',
        tipLabel: 'Hilfreich zu wissen',
        factsKicker: 'KLEINE DETAILS, GROSSES GANZES',
        factsTitle: 'Ein paar Fakten zu {name}-Sudoku',
        footnoteDefault: 'Alle Beispiele und Zahlen beziehen sich auf ein Standardraster mit 9×9 Feldern, sofern nicht anders angegeben.',
        footnoteAlphabet: 'Der Zeichensatz hängt von der gewählten Rastergröße ab.',
        footnoteSamurai: 'Diese Zahlen beschreiben den üblichen Samurai-Aufbau mit fünf Rastern.',
        strategiesKicker: 'VOM ERSTEN BIS ZUM LETZTEN ZUG',
        strategiesTitle: 'Strategien, die in jeder Variante helfen',
        strategiesIntro:
            'Jedes Sudoku löst du mit denselben drei Gewohnheiten. Sie brauchen kein Rechnen und kein Raten – nur einen genauen Blick darauf, was in einem Feld noch stehen kann.',
        strategies: [
            {
                name: 'Zeilen, Spalten und Blöcke prüfen',
                text: 'Wähle eine Zahl und geh das Raster durch. Wo sie schon steht, darf sie in dieser Zeile, Spalte und in diesem Block nicht mehr vorkommen. Drei gesetzte Zahlen lassen für die vierte oft nur ein einziges Feld übrig.',
            },
            {
                name: 'Einzelfelder suchen',
                text: 'Suche ein Feld, in das nur noch ein einziges Symbol passt. Fast vollständige Zeilen oder Blöcke sind der schnellste Ort dafür – und jedes gesetzte Symbol verkleinert die Möglichkeiten der Nachbarfelder.',
            },
            {
                name: 'Kandidaten notieren und streichen',
                text: 'Bleiben zwei oder drei Möglichkeiten übrig, schalte die Notizen ein und trage sie ein. Streiche Kandidaten, sobald ein Nachbarfeld belegt ist. Passt eine Zahl in einer Gruppe nur in ein Feld, gehört sie dorthin.',
            },
        ],
        controlsKicker: 'WENIGER REIBUNG, MEHR FOKUS',
        controlsTitle: 'Mach es dir auf dem Raster bequem.',
        controlsBody:
            'Wähle ein Feld, tippe ein Symbol ein und mach weiter. Mit Notizen hältst du Möglichkeiten fest, mit Rückgängig gehst du einen Zug zurück und mit Tipp bekommst du Hilfe. Das Design lässt sich wechseln, ohne das Spiel zu verlassen.',
        shortcuts: {
            move: 'Zwischen Feldern wechseln',
            enterLetter: 'Erlaubten Buchstaben eingeben',
            enterNumber: 'Zahl eingeben; für große Zeichensätze die Tastatur nutzen',
            undo: 'Letzten Zug rückgängig machen',
            erase: 'Eigenen Eintrag löschen',
        },
        faqKicker: 'GUTE FRAGEN',
        faqTitle: '{name}-Sudoku, erklärt.',
        faqSub: 'Ein paar Dinge, die du dich vielleicht fragst.',
        exploreKicker: 'DIESELBE LUST AN LOGIK. EIN NEUER BLICKWINKEL.',
        exploreTitle: 'Finde deine nächste Sudoku-Art.',
        taglines: {
            classic: 'Die klassische Herausforderung mit Zeilen, Spalten und Blöcken.',
            killer: 'Kombiniere Käfigsummen mit Sudoku-Logik.',
            diagonal: 'Zwei zusätzliche Diagonalen von Ecke zu Ecke.',
            alphabet: 'Dieselbe Logik – mit Buchstaben statt Zahlen.',
            windoku: 'Vier zusätzliche Fensterbereiche im Blick behalten.',
            samurai: 'Schlussfolgerungen über fünf verbundene Raster hinweg.',
        },
        breadcrumbLabel: 'Brotkrümelnavigation',
        breadcrumbHome: 'Startseite',
    },

    meta: {
        home: {
            title: 'Sudoku online kostenlos spielen | Sudokuzz',
            description:
                'Spiele Sudoku kostenlos online: klassisch, Killer, Diagonal, Buchstaben, Windoku und Samurai. Mit bebilderten Regeln, Einsteigertipps, Notizen, Hinweisen und fünf Rastergrößen – ohne Anmeldung.',
        },
        categories: {
            classic: {
                title: 'Klassisches Sudoku online spielen – Regeln & Tipps | Sudokuzz',
                description:
                    'Spiele klassisches Sudoku kostenlos online in fünf Rastergrößen. Lerne die Zeilen-, Spalten- und Blockregeln mit markierten Beispielen, Einsteigertipps und häufigen Fragen.',
            },
            killer: {
                title: 'Killer-Sudoku online spielen – Regeln & Tipps | Sudokuzz',
                description:
                    'Spiele Killer-Sudoku kostenlos online und lerne die Regeln der Käfigsummen. Bebilderte Beispiele, Tipps zu Kombinationen, Zeilen- und Blockbedingungen sowie häufige Fragen.',
            },
            diagonal: {
                title: 'Diagonal-Sudoku (Sudoku X) online spielen | Sudokuzz',
                description:
                    'Spiele Diagonal-Sudoku kostenlos online, auch Sudoku X genannt. Erfahre, wie die beiden Diagonalen funktionieren – mit markierten Rastern, Tipps zum Mittelfeld und Einsteigerfragen.',
            },
            alphabet: {
                title: 'Buchstaben-Sudoku online spielen – Regeln & Tipps | Sudokuzz',
                description:
                    'Spiele Buchstaben-Sudoku kostenlos online – mit Buchstaben statt Zahlen. Lerne Zeilen, Spalten und Blöcke in verschiedenen Rastergrößen kennen, mit markierten Beispielen und Tipps.',
            },
            windoku: {
                title: 'Windoku online spielen – Fenster-Sudoku-Regeln | Sudokuzz',
                description:
                    'Spiele Windoku (Fenster-Sudoku) kostenlos online. Lerne die vier zusätzlichen Fensterbereiche mit markierten Rastern, Einsteigertipps, Fakten und Antworten auf häufige Fragen.',
            },
            samurai: {
                title: 'Samurai-Sudoku online spielen – fünf Raster | Sudokuzz',
                description:
                    'Spiele Samurai-Sudoku kostenlos online: fünf überlappende 9×9-Raster mit 369 Spielfeldern. Erfahre, wie gemeinsame Blöcke die Rätsel verbinden – mit Beispielen, Tipps und FAQ.',
            },
        },
        ogImageAlt: 'Sudokuzz – kostenlose Sudoku-Rätsel online',
        siteDescription:
            'Kostenlose Online-Sudokus in sechs Varianten – klassisch, Killer, Diagonal, Buchstaben, Windoku und Samurai – mit bebilderten Regeln, Hinweisen und Notizen.',
    },
};
