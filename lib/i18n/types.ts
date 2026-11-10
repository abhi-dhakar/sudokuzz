import type { Category, Locale } from './config';

/** Content types shared by every locale's puzzle guide. */
export type DiagramMode =
    | 'row'
    | 'column'
    | 'box'
    | 'cage'
    | 'cage-combinations'
    | 'cage-peers'
    | 'diagonal'
    | 'anti-diagonal'
    | 'diagonal-peers'
    | 'letters-row'
    | 'letters-column'
    | 'letters-box'
    | 'windows'
    | 'window'
    | 'window-peers'
    | 'samurai-layout'
    | 'samurai-overlap'
    | 'samurai-local';

export type Lesson = {
    title: string;
    text: string;
    tip: string;
    mode: DiagramMode;
    caption: string;
    legend: string;
};

export type LearningContent = {
    name: string;
    title: string;
    description: string;
    intro: string;
    rule: string;
    lessons: Lesson[];
    facts: { value: string; label: string; detail: string }[];
    faqs: { question: string; answer: string }[];
};

export type LearningContentByCategory = Record<Category, LearningContent>;

/**
 * The complete UI dictionary. Every value is serialisable (plain strings and
 * arrays) because dictionaries are handed from server layouts to client
 * components as React Server Component props.
 */
export type Dictionary = {
    /** Native name of this language, shown in the selector. */
    localeName: string;

    nav: {
        main: string;
        skipToMain: string;
        home: string;
        language: string;
        languageHint: string;
        fullscreen: string;
        exitFullscreen: string;
        settings: string;
        openSettings: string;
        categories: Record<Category, string>;
    };

    /** Timer sidebar, action buttons and their tooltips. */
    game: {
        time: string;
        pause: string;
        resume: string;
        paused: string;
        gamePaused: string;
        mistakes: string;
        empty: string;
        undo: string;
        redo: string;
        erase: string;
        notes: string;
        hint: string;
        settings: string;
        ad: string;
        noteOn: string;
        undoTitle: string;
        redoTitle: string;
        eraseTitle: string;
        notesTitle: string;
        hintTitle: string;
        hintSponsorTitle: string;
        newGame: string;
        gridSize: string;
        difficulty: string;
        puzzleOptions: string;
        categoryLabel: string;
        difficultyLabel: string;
        gridSizeLabel: string;
        padNumbers: string;
        padAlphabet: string;
        fiveGrid: string;
        sudokuPuzzle: string;
        /** Screen-reader label for one board cell; `{index}` is replaced. */
        cellLabel: string;
        /** Appended when the cell holds a symbol. `{value}` is replaced. */
        cellValue: string;
        /** Appended when the cell is empty. */
        cellEmpty: string;
        preparingPuzzle: string;
        solved: string;
        playAgain: string;
        /** `{size}`, `{difficulty}`, `{time}` and `{mistakes}` are replaced. */
        solvedSummary: string;
        /** Keyboard hint under the keypad (one label per shortcut). */
        hintLine: { move: string; fill: string; erase: string; notes: string; hint: string };
    };

    difficulty: {
        easy: string;
        medium: string;
        hard: string;
        expert: string;
    };

    loading: {
        /** `{name}` is replaced with the translated variant name. */
        preparing: string;
    };

    settings: {
        title: string;
        dialogLabel: string;
        close: string;
        theme: string;
        boardStyle: string;
        themes: { dark: string; light: string };
        styles: { classic: string; rounded: string; minimal: string; bold: string; paper: string };
    };

    themeToggle: {
        lightTheme: string;
        darkTheme: string;
        light: string;
        dark: string;
    };

    guard: {
        eyebrow: string;
        title: string;
        body: string;
        keepPlaying: string;
        leaveGame: string;
    };

    ad: {
        sponsored: string;
        rewardReady: string;
        /** `{seconds}` is replaced. */
        rewardIn: string;
        close: string;
        countdown: string;
        hintTitle: string;
        hintBody: string;
        mistakeTitle: string;
        mistakeBody: string;
        yourReward: string;
        extraChances: string;
        oneHint: string;
        hintSuccess: string;
        chancesSuccess: string;
        visitWebsite: string;
        adTag: string;
        swipePostTitle: string;
        swipePostBody: string;
        tryNow: string;
    };

    footer: {
        blurb: string;
        chips: string[];
        play: string;
        learn: string;
        company: string;
        languages: string;
        playAria: string;
        learnAria: string;
        companyAria: string;
        atAGlance: string;
        links: {
            classic: string;
            killer: string;
            diagonal: string;
            alphabet: string;
            windoku: string;
            samurai: string;
            howToPlay: string;
            facts: string;
            controls: string;
            faq: string;
            explore: string;
            about: string;
            privacy: string;
            terms: string;
            cookies: string;
            contact: string;
        };
        copyright: string;
        backToPuzzle: string;
    };

    /** Chrome around the server-rendered guide. */
    guide: {
        overline: string;
        homeHeading: string;
        homeHeadingSub: string;
        /** H1 of a variant page, e.g. "Classic Sudoku." — one per variant so
         *  each language can use its natural word order. */
        variantHeading: Record<Category, string>;
        variantHeadingSub: string;
        homeIntro: string;
        backToPuzzle: string;
        exploreRules: string;
        ruleNutshell: string;
        followHighlight: string;
        /** `{name}` is replaced with the variant name. */
        howToPlay: string;
        howToPlaySub: string;
        ruleLabel: string;
        tipLabel: string;
        factsKicker: string;
        /** `{name}` is replaced with the variant name. */
        factsTitle: string;
        footnoteDefault: string;
        footnoteAlphabet: string;
        footnoteSamurai: string;
        strategiesKicker: string;
        strategiesTitle: string;
        strategiesIntro: string;
        strategies: { name: string; text: string }[];
        controlsKicker: string;
        controlsTitle: string;
        controlsBody: string;
        shortcuts: { move: string; enterLetter: string; enterNumber: string; undo: string; erase: string };
        faqKicker: string;
        /** `{name}` is replaced with the variant name. */
        faqTitle: string;
        faqSub: string;
        exploreKicker: string;
        exploreTitle: string;
        taglines: Record<Category, string>;
        breadcrumbLabel: string;
        breadcrumbHome: string;
    };

    meta: {
        /** Page titles and descriptions per indexable page. */
        home: { title: string; description: string };
        categories: Record<Category, { title: string; description: string }>;
        ogImageAlt: string;
        /** Schema.org WebApplication/WebSite description. */
        siteDescription: string;
    };
};

export type DictionaryFor = (locale: Locale) => Dictionary;
