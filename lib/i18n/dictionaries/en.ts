import type { Dictionary } from '../types';

/**
 * English is the source of truth for every key. The strings below are the
 * original site copy, kept byte-for-byte where the UI or tests depend on them.
 */
export const en: Dictionary = {
    localeName: 'English',

    nav: {
        main: 'Main navigation',
        skipToMain: 'Skip to main content',
        home: 'Sudokuzz home',
        language: 'Language',
        languageHint: 'Choose the language for the site',
        fullscreen: 'Fullscreen',
        exitFullscreen: 'Exit fullscreen',
        openSettings: 'Open settings',
        settings: 'Settings',
        categories: {
            classic: 'Classic',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Alphabet',
            windoku: 'Windoku',
            samurai: 'Samurai',
        },
    },

    game: {
        time: 'Time',
        pause: 'Pause',
        resume: 'Resume',
        paused: 'Paused',
        gamePaused: 'Game Paused',
        mistakes: 'Mistakes',
        empty: 'Empty',
        undo: 'Undo',
        redo: 'Redo',
        erase: 'Erase',
        notes: 'Notes',
        hint: 'Hint',
        settings: 'Settings',
        ad: 'Ad',
        noteOn: 'ON',
        undoTitle: 'Undo (Ctrl+Z)',
        redoTitle: 'Redo (Ctrl+Y)',
        eraseTitle: 'Erase (Del)',
        notesTitle: 'Notes (N)',
        hintTitle: 'Hint (H)',
        hintSponsorTitle: 'Visit sponsor',
        newGame: '＋ New Game',
        gridSize: 'Grid Size',
        difficulty: 'Difficulty',
        puzzleOptions: 'Puzzle options',
        categoryLabel: 'Category',
        difficultyLabel: 'Difficulty',
        gridSizeLabel: 'Grid size',
        padNumbers: 'Numbers',
        padAlphabet: 'Alphabet',
        fiveGrid: '5-Grid',
        cellLabel: 'Row and column cell {index}',
        cellValue: ', {value}',
        cellEmpty: ', empty',
        sudokuPuzzle: 'Sudoku puzzle',
        preparingPuzzle: 'Preparing your puzzle…',
        solved: 'Puzzle Solved!',
        playAgain: 'Play Again',
        solvedSummary: '{size} · {difficulty} · solved in {time} with {mistakes} mistakes.',
        hintLine: { move: 'move', fill: 'fill', erase: 'erase', notes: 'notes', hint: 'hint' },
    },

    difficulty: {
        easy: 'Easy',
        medium: 'Medium',
        hard: 'Hard',
        expert: 'Expert',
    },

    loading: {
        preparing: 'Preparing your {name} puzzle',
    },

    settings: {
        title: 'Settings',
        dialogLabel: 'Game settings',
        close: 'Close settings',
        theme: 'Theme',
        boardStyle: 'Board Style',
        themes: { dark: 'Dark', light: 'Light' },
        styles: { classic: 'Classic', rounded: 'Rounded', minimal: 'Minimal', bold: 'Bold', paper: 'Paper' },
    },

    themeToggle: {
        lightTheme: 'Light theme',
        darkTheme: 'Dark theme',
        light: 'Light',
        dark: 'Dark',
    },

    guard: {
        eyebrow: 'GAME IN PROGRESS',
        title: 'Leave your current game?',
        body: 'You’ve already started this puzzle. If you leave now, your progress will be lost.',
        keepPlaying: 'Keep playing',
        leaveGame: 'Leave game',
    },

    ad: {
        sponsored: 'Sponsored',
        rewardReady: 'Reward ready',
        rewardIn: 'Reward in {seconds}s',
        close: 'Close ad',
        countdown: 'Reward countdown',
        hintTitle: 'Need a little help?',
        hintBody: 'Check out SwipePost. A hint will be revealed on your puzzle in a moment.',
        mistakeTitle: 'Keep your puzzle going',
        mistakeBody: 'Check out SwipePost. Three extra mistake chances will be added automatically in a moment.',
        yourReward: 'Your reward',
        extraChances: '+3 mistake chances',
        oneHint: '1 hint revealed',
        hintSuccess: 'Hint shown successfully!',
        chancesSuccess: '3 extra chances added successfully!',
        visitWebsite: 'Visit Website',
        adTag: 'Ad',
        swipePostTitle: 'SwipePost — Create Stunning Carousels',
        swipePostBody: 'Create beautiful Instagram carousel posts with ease.',
        tryNow: 'Try Now ↗',
    },

    footer: {
        blurb: 'Six ways to play Sudoku — Classic, Killer, Diagonal, Alphabet, Windoku and Samurai. A little focus. A fresh perspective.',
        chips: ['6 variants', '4 difficulties', 'Grids 4×4 – 16×16', '2 themes'],
        play: 'Play',
        learn: 'Learn',
        company: 'Company',
        languages: 'Languages',
        playAria: 'Play a variant',
        learnAria: 'Learn Sudoku',
        companyAria: 'Company and legal pages',
        atAGlance: 'At a glance',
        links: {
            classic: 'Classic',
            killer: 'Killer',
            diagonal: 'Diagonal',
            alphabet: 'Alphabet',
            windoku: 'Windoku',
            samurai: 'Samurai',
            howToPlay: 'How to play',
            facts: 'Variant facts',
            controls: 'Controls & shortcuts',
            faq: 'FAQ',
            explore: 'Explore variants',
            about: 'About Us',
            privacy: 'Privacy Policy',
            terms: 'Terms of Service',
            cookies: 'Cookie Policy',
            contact: 'Contact Us',
        },
        copyright: 'Sudokuzz · © {year} · Play, learn, and look at the board a little differently.',
        backToPuzzle: 'Back to the puzzle',
    },

    guide: {
        overline: 'A LITTLE LOGIC. A CLEARER MIND.',
        homeHeading: 'Play Sudoku online.',
        homeHeadingSub: 'Learn the logic behind every move.',
        variantHeading: {
            classic: 'Classic Sudoku.',
            killer: 'Killer Sudoku.',
            diagonal: 'Diagonal Sudoku.',
            alphabet: 'Alphabet Sudoku.',
            windoku: 'Windoku.',
            samurai: 'Samurai Sudoku.',
        },
        variantHeadingSub: 'Learn the rules, see the possibilities.',
        homeIntro:
            'Find your focus with six ways to play Sudoku. Start with the Classic puzzle above, or discover cages, diagonals, letters, windows, and connected grids. This illustrated guide begins with the three rules that make every Classic Sudoku work.',
        backToPuzzle: 'Back to the puzzle',
        exploreRules: 'Explore the rules',
        ruleNutshell: 'The rule in a nutshell',
        followHighlight: 'FOLLOW THE HIGHLIGHT',
        howToPlay: 'How to play {name} Sudoku',
        howToPlaySub: 'Three ideas. Illustrated on the board. Take them one move at a time.',
        ruleLabel: 'THE RULE',
        tipLabel: 'A useful way to think',
        factsKicker: 'SMALL DETAILS, BIG PICTURE',
        factsTitle: 'A few {name} Sudoku facts',
        footnoteDefault: 'These examples and figures describe a standard 9×9 board unless otherwise stated.',
        footnoteAlphabet: 'Symbol sets depend on your chosen grid size.',
        footnoteSamurai: 'These figures describe the standard five-grid Samurai layout.',
        strategiesKicker: 'FROM FIRST MOVE TO LAST',
        strategiesTitle: 'Sudoku strategies that work in every variant',
        strategiesIntro:
            'Every Sudoku is solved with the same three habits. They need no arithmetic and no guessing — just a careful look at what each cell can still be.',
        strategies: [
            {
                name: 'Scan rows, columns, and boxes',
                text: 'Pick a number and sweep the grid. Where a number already appears, it cannot go again in that row, column, or box. Three placed copies often leave only one open cell for the fourth.',
            },
            {
                name: 'Hunt for singles',
                text: 'Look for a cell with just one possible symbol left. A row or box that is almost complete is the fastest place to find one, and each single you place narrows the next cell.',
            },
            {
                name: 'Write candidates, then eliminate',
                text: 'When two or three cells stay open, switch on Notes and pencil in the possibilities. Cross out candidates as peers fill in. If a digit fits only one cell inside a group, that cell must hold it.',
            },
        ],
        controlsKicker: 'LESS FRICTION, MORE FOCUS',
        controlsTitle: 'Make yourself at home on the board.',
        controlsBody:
            'Choose a cell, enter a symbol, and keep going. Use Notes for possibilities, Undo to revisit a move, and Hint when you need a nudge. Change the visual theme without changing your game.',
        shortcuts: {
            move: 'Move between cells',
            enterLetter: 'Enter an allowed letter',
            enterNumber: 'Enter a number; use the keypad for larger symbol sets',
            undo: 'Undo the last move',
            erase: 'Erase your entry',
        },
        faqKicker: 'GOOD QUESTIONS',
        faqTitle: '{name} Sudoku, explained.',
        faqSub: 'A few things you might be wondering.',
        exploreKicker: 'SAME LOVE OF LOGIC. A NEW PERSPECTIVE.',
        exploreTitle: 'Find your next kind of Sudoku.',
        taglines: {
            classic: 'The original row, column, and box challenge.',
            killer: 'Add cage sums to your Sudoku logic.',
            diagonal: 'Follow two extra corner-to-corner rules.',
            alphabet: 'The same logic, with letters instead of digits.',
            windoku: 'Look through four extra window regions.',
            samurai: 'Connect deductions across five overlapping grids.',
        },
        breadcrumbLabel: 'Breadcrumb',
        breadcrumbHome: 'Home',
    },

    meta: {
        home: {
            title: 'Free Sudoku Online – Play 6 Sudoku Variants | Sudokuzz',
            description:
                'Play free Sudoku online in six variants: Classic, Killer, Diagonal, Alphabet, Windoku and Samurai. Use hints, notes and illustrated guides to improve.',
        },
        categories: {
            classic: {
                title: 'Play Classic Sudoku Online — Rules & Tips | Sudokuzz',
                description:
                    'Play free Classic Sudoku online in five grid sizes. Learn the row, column and box rules with highlighted examples, beginner tips, Sudoku facts and answers to common questions.',
            },
            killer: {
                title: 'Play Killer Sudoku Online — Cage Rules & Tips | Sudokuzz',
                description:
                    'Play free Killer Sudoku online and learn the cage-sum rules. Illustrated examples, combination tips, row and box constraints, Killer Sudoku facts and FAQ answers.',
            },
            diagonal: {
                title: 'Play Diagonal Sudoku (Sudoku X) Online | Sudokuzz',
                description:
                    'Play free Diagonal Sudoku, also called Sudoku X. Learn how the two main diagonals work with highlighted boards, center-cell tips, Sudoku X facts and beginner FAQs.',
            },
            alphabet: {
                title: 'Play Alphabet Sudoku Online — Letters & Rules | Sudokuzz',
                description:
                    'Play free Alphabet Sudoku with letters instead of numbers. Learn how rows, columns and boxes work across grid sizes, with highlighted examples, tips and FAQs.',
            },
            windoku: {
                title: 'Play Windoku Online — Window Sudoku Rules | Sudokuzz',
                description:
                    'Play free Windoku (window Sudoku) online. Learn the four extra window regions with highlighted boards, beginner tips, Windoku facts and answers to common questions.',
            },
            samurai: {
                title: 'Play Samurai Sudoku Online — Five Grids | Sudokuzz',
                description:
                    'Play free Samurai Sudoku: five overlapping 9×9 grids with 369 playable cells. Learn how shared boxes connect the puzzles, with illustrated examples, tips and FAQs.',
            },
        },
        ogImageAlt: 'Sudokuzz — free online Sudoku puzzles',
        siteDescription:
            'Free online Sudoku in six variants — Classic, Killer, Diagonal, Alphabet, Windoku and Samurai — with illustrated rules, hints and notes.',
    },
};
