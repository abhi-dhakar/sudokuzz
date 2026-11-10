import type { Dictionary } from '../types';

/** French (France, Belgium, French-speaking Canada). */
export const fr: Dictionary = {
    localeName: 'Français',

    nav: {
        main: 'Navigation principale',
        skipToMain: 'Aller au contenu principal',
        home: 'Accueil Sudokuzz',
        language: 'Langue',
        languageHint: 'Choisir la langue du site',
        fullscreen: 'Plein écran',
        exitFullscreen: 'Quitter le plein écran',
        openSettings: 'Ouvrir les paramètres',
        settings: 'Paramètres',
        categories: {
            classic: 'Classique',
            killer: 'Killer',
            diagonal: 'Diagonale',
            alphabet: 'Lettres',
            windoku: 'Windoku',
            samurai: 'Samouraï',
        },
    },

    game: {
        time: 'Temps',
        pause: 'Pause',
        resume: 'Reprendre',
        paused: 'En pause',
        gamePaused: 'Partie en pause',
        mistakes: 'Erreurs',
        empty: 'Vides',
        undo: 'Annuler',
        redo: 'Rétablir',
        erase: 'Effacer',
        notes: 'Notes',
        hint: 'Indice',
        settings: 'Paramètres',
        ad: 'Pub',
        noteOn: 'ON',
        undoTitle: 'Annuler (Ctrl+Z)',
        redoTitle: 'Rétablir (Ctrl+Y)',
        eraseTitle: 'Effacer (Suppr)',
        notesTitle: 'Notes (N)',
        hintTitle: 'Indice (H)',
        hintSponsorTitle: 'Voir le sponsor',
        newGame: '＋ Nouvelle partie',
        gridSize: 'Taille de grille',
        difficulty: 'Difficulté',
        puzzleOptions: 'Options du puzzle',
        categoryLabel: 'Variante',
        difficultyLabel: 'Difficulté',
        gridSizeLabel: 'Taille de grille',
        padNumbers: 'Chiffres',
        padAlphabet: 'Lettres',
        fiveGrid: '5 grilles',
        cellLabel: 'Case ligne et colonne {index}',
        cellValue: ', {value}',
        cellEmpty: ', vide',
        sudokuPuzzle: 'Grille de Sudoku',
        preparingPuzzle: 'Préparation du puzzle…',
        solved: 'Puzzle résolu !',
        playAgain: 'Rejouer',
        solvedSummary: '{size} · {difficulty} · résolu en {time} avec {mistakes} erreurs.',
        hintLine: { move: 'déplacer', fill: 'remplir', erase: 'effacer', notes: 'notes', hint: 'indice' },
    },

    difficulty: {
        easy: 'Facile',
        medium: 'Moyen',
        hard: 'Difficile',
        expert: 'Expert',
    },

    loading: {
        preparing: 'Préparation du puzzle {name}',
    },

    settings: {
        title: 'Paramètres',
        dialogLabel: 'Paramètres du jeu',
        close: 'Fermer les paramètres',
        theme: 'Thème',
        boardStyle: 'Style de grille',
        themes: { dark: 'Sombre', light: 'Clair' },
        styles: { classic: 'Classique', rounded: 'Arrondi', minimal: 'Minimal', bold: 'Épais', paper: 'Papier' },
    },

    themeToggle: {
        lightTheme: 'Thème clair',
        darkTheme: 'Thème sombre',
        light: 'Clair',
        dark: 'Sombre',
    },

    guard: {
        eyebrow: 'PARTIE EN COURS',
        title: 'Quitter la partie en cours ?',
        body: 'Vous avez déjà commencé ce puzzle. Si vous partez maintenant, votre progression sera perdue.',
        keepPlaying: 'Continuer',
        leaveGame: 'Quitter la partie',
    },

    ad: {
        sponsored: 'Sponsorisé',
        rewardReady: 'Récompense prête',
        rewardIn: 'Récompense dans {seconds} s',
        close: 'Fermer la publicité',
        countdown: 'Compte à rebours de la récompense',
        hintTitle: 'Besoin d’un coup de pouce ?',
        hintBody: 'Découvrez SwipePost. Un indice sera bientôt révélé dans votre grille.',
        mistakeTitle: 'Continuez votre partie',
        mistakeBody: 'Découvrez SwipePost. Trois chances d’erreur supplémentaires seront ajoutées dans un instant.',
        yourReward: 'Votre récompense',
        extraChances: '+3 chances d’erreur',
        oneHint: '1 indice révélé',
        hintSuccess: 'Indice affiché !',
        chancesSuccess: '3 chances supplémentaires ajoutées !',
        visitWebsite: 'Visiter le site',
        adTag: 'Pub',
        swipePostTitle: 'SwipePost — créez des carrousels superbes',
        swipePostBody: 'Créez facilement de beaux carrousels Instagram.',
        tryNow: 'Essayer ↗',
    },

    footer: {
        blurb: 'Six façons de jouer au Sudoku — Classique, Killer, Diagonale, Lettres, Windoku et Samouraï. Un peu de concentration. Un regard neuf.',
        chips: ['6 variantes', '4 niveaux', 'Grilles 4×4 – 16×16', '2 thèmes'],
        play: 'Jouer',
        learn: 'Apprendre',
        company: 'Société',
        languages: 'Langues',
        playAria: 'Jouer à une variante',
        learnAria: 'Apprendre le Sudoku',
        companyAria: 'Pages société et légales',
        atAGlance: 'En bref',
        links: {
            classic: 'Classique',
            killer: 'Killer',
            diagonal: 'Diagonale',
            alphabet: 'Lettres',
            windoku: 'Windoku',
            samurai: 'Samouraï',
            howToPlay: 'Comment jouer',
            facts: 'Repères sur la variante',
            controls: 'Commandes et raccourcis',
            faq: 'Questions fréquentes',
            explore: 'Découvrir les variantes',
            about: 'À propos',
            privacy: 'Confidentialité',
            terms: 'Conditions d’utilisation',
            cookies: 'Politique de cookies',
            contact: 'Nous contacter',
        },
        copyright: 'Sudokuzz · © {year} · Jouer, apprendre et regarder la grille autrement.',
        backToPuzzle: 'Retour au puzzle',
    },

    guide: {
        overline: 'UN PEU DE LOGIQUE. L’ESPRIT PLUS CLAIR.',
        homeHeading: 'Jouez au Sudoku en ligne.',
        homeHeadingSub: 'Comprenez la logique derrière chaque coup.',
        variantHeading: {
            classic: 'Sudoku classique.',
            killer: 'Sudoku Killer.',
            diagonal: 'Sudoku diagonal.',
            alphabet: 'Sudoku des lettres.',
            windoku: 'Windoku.',
            samurai: 'Sudoku Samouraï.',
        },
        variantHeadingSub: 'Apprenez les règles, voyez les possibilités.',
        homeIntro:
            'Trouvez votre concentration avec six façons de jouer au Sudoku. Commencez par la grille classique ci-dessus, ou découvrez les cages, les diagonales, les lettres, les fenêtres et les grilles reliées. Ce guide illustré commence par les trois règles qui font fonctionner tout Sudoku classique.',
        backToPuzzle: 'Retour au puzzle',
        exploreRules: 'Découvrir les règles',
        ruleNutshell: 'La règle en bref',
        followHighlight: 'SUIVEZ LE SURBRILLAGE',
        howToPlay: 'Comment jouer au Sudoku {name}',
        howToPlaySub: 'Trois idées, illustrées sur la grille. Un coup à la fois.',
        ruleLabel: 'LA RÈGLE',
        tipLabel: 'Bon à savoir',
        factsKicker: 'PETITS DÉTAILS, VUE D’ENSEMBLE',
        factsTitle: 'Quelques repères sur le Sudoku {name}',
        footnoteDefault: 'Ces exemples et ces chiffres décrivent une grille 9×9 classique, sauf mention contraire.',
        footnoteAlphabet: 'Le jeu de symboles dépend de la taille de grille choisie.',
        footnoteSamurai: 'Ces chiffres décrivent la disposition Samouraï classique à cinq grilles.',
        strategiesKicker: 'DU PREMIER AU DERNIER COUP',
        strategiesTitle: 'Des stratégies utiles dans toutes les variantes',
        strategiesIntro:
            'Tout Sudoku se résout avec les mêmes trois habitudes. Elles ne demandent ni calcul ni supposition : il suffit de regarder ce qui peut encore tenir dans chaque case.',
        strategies: [
            {
                name: 'Balayer lignes, colonnes et blocs',
                text: 'Choisissez un chiffre et parcourez la grille. Là où il figure déjà, il ne peut pas revenir dans la même ligne, la même colonne ou le même bloc. Trois exemplaires placés ne laissent souvent qu’une case libre pour le quatrième.',
            },
            {
                name: 'Chercher les cases uniques',
                text: 'Repérez une case où il ne reste qu’un seul symbole possible. Une ligne ou un bloc presque complet est l’endroit le plus rapide pour en trouver un, et chaque symbole posé réduit les possibilités des cases voisines.',
            },
            {
                name: 'Noter les candidats, puis éliminer',
                text: 'Quand deux ou trois possibilités subsistent, activez les notes et inscrivez-les. Barrez les candidats dès qu’une case voisine se remplit. Si un chiffre ne tient plus qu’à une seule case d’un groupe, c’est forcément celle-là.',
            },
        ],
        controlsKicker: 'MOINS DE FRICTION, PLUS DE CONCENTRATION',
        controlsTitle: 'Soyez à l’aise sur la grille.',
        controlsBody:
            'Choisissez une case, saisissez un symbole et continuez. Les notes gardent vos possibilités, Annuler revient sur un coup et Indice vous aide quand vous bloquez. Changez de thème visuel sans quitter votre partie.',
        shortcuts: {
            move: 'Se déplacer entre les cases',
            enterLetter: 'Saisir une lettre autorisée',
            enterNumber: 'Saisir un chiffre ; utilisez le pavé pour les grands jeux de symboles',
            undo: 'Annuler le dernier coup',
            erase: 'Effacer votre saisie',
        },
        faqKicker: 'BONNES QUESTIONS',
        faqTitle: 'Le Sudoku {name}, expliqué.',
        faqSub: 'Quelques questions que vous vous posez peut-être.',
        exploreKicker: 'LA MÊME PASSION DE LA LOGIQUE. UN REGARD NEUF.',
        exploreTitle: 'Trouvez votre prochain type de Sudoku.',
        taglines: {
            classic: 'Le défi original des lignes, des colonnes et des blocs.',
            killer: 'Ajoutez les sommes des cages à votre logique.',
            diagonal: 'Suivez deux règles supplémentaires en diagonale.',
            alphabet: 'La même logique, avec des lettres au lieu des chiffres.',
            windoku: 'Observez quatre fenêtres supplémentaires.',
            samurai: 'Reliez vos déductions sur cinq grilles qui se chevauchent.',
        },
        breadcrumbLabel: 'Fil d’Ariane',
        breadcrumbHome: 'Accueil',
    },

    meta: {
        home: {
            title: 'Jouer au Sudoku en ligne gratuitement | Sudokuzz',
            description:
                'Jouez au Sudoku gratuitement en ligne : classique, Killer, diagonale, lettres, Windoku et Samouraï. Règles illustrées, conseils pour débuter, notes, indices et cinq tailles de grille — sans inscription.',
        },
        categories: {
            classic: {
                title: 'Sudoku classique en ligne gratuit — règles et conseils | Sudokuzz',
                description:
                    'Jouez au Sudoku classique gratuitement en ligne, en cinq tailles de grille. Apprenez les règles des lignes, colonnes et blocs avec des exemples surlignés et des conseils.',
            },
            killer: {
                title: 'Sudoku Killer en ligne gratuit — règles des cages | Sudokuzz',
                description:
                    'Jouez au Sudoku Killer gratuitement en ligne et découvrez les sommes des cages. Exemples illustrés, conseils de combinaisons, contraintes de lignes et de blocs, FAQ.',
            },
            diagonal: {
                title: 'Sudoku diagonal (Sudoku X) en ligne gratuit | Sudokuzz',
                description:
                    'Jouez au Sudoku diagonal, aussi appelé Sudoku X, gratuitement en ligne. Comprenez les deux diagonales grâce à des grilles surlignées, des conseils et des questions fréquentes.',
            },
            alphabet: {
                title: 'Sudoku des lettres en ligne gratuit — règles | Sudokuzz',
                description:
                    'Jouez au Sudoku des lettres gratuitement en ligne, avec des lettres à la place des chiffres. Lignes, colonnes et blocs expliqués selon la taille de grille, exemples et conseils.',
            },
            windoku: {
                title: 'Windoku en ligne gratuit — règles du Sudoku fenêtre | Sudokuzz',
                description:
                    'Jouez au Windoku (Sudoku fenêtre) gratuitement en ligne. Découvrez les quatre fenêtres supplémentaires avec des grilles surlignées, des conseils et des questions fréquentes.',
            },
            samurai: {
                title: 'Sudoku Samouraï en ligne gratuit — cinq grilles | Sudokuzz',
                description:
                    'Jouez au Sudoku Samouraï gratuitement en ligne : cinq grilles 9×9 qui se chevauchent, 369 cases jouables. Découvrez comment les blocs partagés relient les grilles, avec exemples et FAQ.',
            },
        },
        ogImageAlt: 'Sudokuzz — puzzles de Sudoku gratuits en ligne',
        siteDescription:
            'Sudoku gratuit en ligne en six variantes — classique, Killer, diagonale, lettres, Windoku et Samouraï — avec des règles illustrées, des indices et des notes.',
    },
};
