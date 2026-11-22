import type { Dictionary } from '../types';

/** Japanese. 数独 / ナンプレ wording, natural keigo-free UI tone. */
export const ja: Dictionary = {
    localeName: '日本語',

    nav: {
        main: 'メインナビゲーション',
        skipToMain: 'メインコンテンツへスキップ',
        home: 'Sudokuzz ホーム',
        language: '言語',
        languageHint: 'サイトの表示言語を選ぶ',
        fullscreen: '全画面表示',
        exitFullscreen: '全画面表示を終了',
        openSettings: '設定を開く',
        settings: '設定',
        categories: {
            classic: 'クラシック',
            killer: 'キラー',
            diagonal: '対角線',
            alphabet: '文字',
            windoku: 'ウィンドク',
            samurai: 'サムライ',
        },
    },

    game: {
        time: 'タイム',
        pause: '一時停止',
        resume: '再開',
        paused: '一時停止中',
        gamePaused: 'ゲーム一時停止',
        mistakes: 'ミス',
        empty: '空きマス',
        undo: '元に戻す',
        redo: 'やり直す',
        erase: '消す',
        notes: 'メモ',
        hint: 'ヒント',
        settings: '設定',
        ad: '広告',
        noteOn: 'オン',
        undoTitle: '元に戻す (Ctrl+Z)',
        redoTitle: 'やり直す (Ctrl+Y)',
        eraseTitle: '消去 (Del)',
        notesTitle: 'メモ (N)',
        hintTitle: 'ヒント (H)',
        hintSponsorTitle: 'スポンサーを見る',
        newGame: '＋ 新しいパズル',
        gridSize: '盤面サイズ',
        difficulty: '難易度',
        puzzleOptions: 'パズルの設定',
        categoryLabel: 'バリエーション',
        difficultyLabel: '難易度',
        gridSizeLabel: '盤面サイズ',
        padNumbers: '数字',
        padAlphabet: '文字',
        fiveGrid: '5面盤',
        cellLabel: '行と列のマス {index}',
        cellValue: ', {value}',
        cellEmpty: ', 空欄',
        sudokuPuzzle: '数独パズル',
        preparingPuzzle: 'パズルを準備しています…',
        solved: 'パズル完成！',
        playAgain: 'もう一度遊ぶ',
        solvedSummary: '{size} · {difficulty} · {time} でクリア（ミス {mistakes} 回）。',
        hintLine: { move: '移動', fill: '入力', erase: '消去', notes: 'メモ', hint: 'ヒント' },
    },

    difficulty: {
        easy: 'やさしい',
        medium: 'ふつう',
        hard: 'むずかしい',
        expert: 'エキスパート',
    },

    loading: {
        preparing: '{name}パズルを準備しています',
    },

    settings: {
        title: '設定',
        dialogLabel: 'ゲーム設定',
        close: '設定を閉じる',
        theme: 'テーマ',
        boardStyle: '盤面スタイル',
        themes: { dark: 'ダーク', light: 'ライト' },
        styles: { classic: 'クラシック', rounded: '角丸', minimal: 'ミニマル', bold: '太線', paper: 'ペーパー' },
    },

    themeToggle: {
        lightTheme: 'ライトテーマ',
        darkTheme: 'ダークテーマ',
        light: 'ライト',
        dark: 'ダーク',
    },

    guard: {
        eyebrow: 'ゲーム進行中',
        title: '今のゲームを終了しますか？',
        body: 'このパズルはすでに始めています。ここで移動すると、入力した内容は失われます。',
        keepPlaying: '続ける',
        leaveGame: 'ゲームを終了',
    },

    ad: {
        sponsored: '広告',
        rewardReady: '特典の準備完了',
        rewardIn: 'あと {seconds} 秒で特典',
        close: '広告を閉じる',
        countdown: '特典までのカウントダウン',
        hintTitle: 'ヒントが必要ですか？',
        hintBody: 'SwipePost をチェック。まもなくパズルにヒントが表示されます。',
        mistakeTitle: 'パズルを続けましょう',
        mistakeBody: 'SwipePost をチェック。まもなくミスの追加チャンスが3回付与されます。',
        yourReward: '特典',
        extraChances: 'ミスのチャンス +3回',
        oneHint: 'ヒント1回',
        hintSuccess: 'ヒントを表示しました！',
        chancesSuccess: 'チャンスを3回追加しました！',
        visitWebsite: 'サイトを見る',
        adTag: '広告',
        swipePostTitle: 'SwipePost — 魅力的なカルーセルを作成',
        swipePostBody: 'Instagram のカルーセル投稿をかんたんに作成できます。',
        tryNow: '今すぐ試す ↗',
    },

    footer: {
        blurb: '数独の遊び方は6通り。クラシック、キラー、対角線、文字、ウィンドク、サムライ。集中と、新しい視点を。',
        chips: ['6種類', '4段階の難易度', '盤面 4×4〜16×16', '2テーマ'],
        play: 'プレイ',
        learn: '学ぶ',
        company: '運営情報',
        languages: '言語',
        playAria: 'バリエーションで遊ぶ',
        learnAria: '数独を学ぶ',
        companyAria: '運営・法務ページ',
        atAGlance: '概要',
        links: {
            classic: 'クラシック',
            killer: 'キラー',
            diagonal: '対角線',
            alphabet: '文字',
            windoku: 'ウィンドク',
            samurai: 'サムライ',
            howToPlay: '遊び方',
            facts: 'バリエーションの基本',
            controls: '操作とショートカット',
            faq: 'よくある質問',
            explore: 'ほかの種類を見る',
            about: '私たちについて',
            privacy: 'プライバシーポリシー',
            terms: '利用規約',
            cookies: 'Cookieポリシー',
            contact: 'お問い合わせ',
        },
        copyright: 'Sudokuzz · © {year} · 遊んで、学んで、盤面を少し違う視点で。',
        backToPuzzle: 'パズルに戻る',
    },

    guide: {
        overline: '少しの論理。もっとクリアな頭。',
        homeHeading: '数独（ナンプレ）をオンラインで。',
        homeHeadingSub: '一手ごとの論理を理解しよう。',
        variantHeading: {
            classic: 'クラシック数独。',
            killer: 'キラー数独。',
            diagonal: '対角線数独。',
            alphabet: '文字数独（Wordoku）。',
            windoku: 'ウィンドク（Hyper Sudoku）。',
            samurai: 'サムライ数独。',
        },
        variantHeadingSub: 'ルールを知り、可能性を見つけよう。',
        homeIntro:
            '6種類の数独から、自分に合う集中のしかたを選びましょう。上のクラシック盤面から始めても、ケージ・対角線・文字・ウィンドウ・つながった盤面に挑戦してもかまいません。この図解ガイドは、すべてのクラシック数独を成り立たせる3つのルールから始まります。',
        backToPuzzle: 'パズルに戻る',
        exploreRules: 'ルールを見る',
        ruleNutshell: 'ルールをひとことで',
        followHighlight: 'ハイライトをたどる',
        howToPlay: '{name}数独の遊び方',
        howToPlaySub: '3つのポイントを盤面で図解。1手ずつ進めましょう。',
        ruleLabel: 'ルール',
        tipLabel: '考え方のヒント',
        factsKicker: '小さな数字、大きな全体像',
        factsTitle: '{name}数独の基礎知識',
        footnoteDefault: '特に断りのない限り、例と数字は標準的な9×9の盤面について説明しています。',
        footnoteAlphabet: '使える記号は選んだ盤面サイズによって変わります。',
        footnoteSamurai: 'この数字は標準的な5面盤のサムライ配置についてのものです。',
        strategiesKicker: '最初の一手から最後の一手まで',
        strategiesTitle: 'どのバリエーションでも使える解き方',
        strategiesIntro:
            '数独はどの盤面でも、同じ3つの習慣で解けます。計算も推測も必要ありません。それぞれのマスに何がまだ入るかを見るだけです。',
        strategies: [
            {
                name: '行・列・ブロックを見渡す',
                text: '数字を1つ選んで盤面を見渡します。すでにその数字がある行・列・ブロックには入りません。3か所に入っていると、4か所目は多くの場合1マスしか残りません。',
            },
            {
                name: '候補が1つだけのマスを探す',
                text: '入る記号が1つしかないマスを探します。ほぼ埋まった行やブロックが最短です。1つ記号を置くたびに、となりのマスの候補も減っていきます。',
            },
            {
                name: '候補をメモして消していく',
                text: '候補が2〜3個になったらメモをオンにして書き込みます。となりのマスが埋まったら候補を取り消しましょう。グループ内で1マスにしか入らない数字は、そのマスに入ります。',
            },
        ],
        controlsKicker: '迷いを減らし、集中を増やす',
        controlsTitle: '盤面をわがものに。',
        controlsBody:
            'マスを選んで記号を入力するだけ。候補はメモに残し、一手戻したいときは「元に戻す」、行き詰まったら「ヒント」を使えます。テーマを変えてもゲームはそのまま続きます。',
        shortcuts: {
            move: 'マスの間を移動',
            enterLetter: '入力できる文字を入れる',
            enterNumber: '数字を入力（記号が多い盤面はキーパッドを使用）',
            undo: '直前の一手を元に戻す',
            erase: '入力した内容を消す',
        },
        faqKicker: 'よくある質問',
        faqTitle: '{name}数独の疑問',
        faqSub: '気になる疑問をまとめました。',
        exploreKicker: '同じ論理、新しい視点。',
        exploreTitle: '次に挑戦する数独を見つけよう。',
        taglines: {
            classic: '行・列・ブロックという、原点のチャレンジ。',
            killer: 'ケージの合計を数独の論理に加えます。',
            diagonal: '角から角への2本の対角線をプラス。',
            alphabet: '同じ論理を、数字ではなく文字で。',
            windoku: '4つの追加ウィンドウに目を向けます。',
            samurai: '5つの重なり合う盤面をつないで推理します。',
        },
        breadcrumbLabel: 'パンくずリスト',
        breadcrumbHome: 'ホーム',
    },

    meta: {
        home: {
            title: '数独（ナンプレ）を無料でオンライン | Sudokuzz',
            description:
                'クラシック・キラー・対角線・文字・ウィンドク・サムライの数独を無料でオンラインに。図解付きのルール、初心者向けのコツ、メモ、ヒント、5種類の盤面サイズ。登録は不要です。',
        },
        categories: {
            classic: {
                title: 'クラシック数独を無料でオンライン｜ルールとコツ | Sudokuzz',
                description:
                    'クラシック数独を5種類の盤面サイズで無料プレイ。行・列・ブロックのルールを色付きの例で解説し、初心者向けのコツやよくある質問、基礎知識もまとめています。',
            },
            killer: {
                title: 'キラー数独をオンラインで｜ケージのルールと解き方 | Sudokuzz',
                description:
                    'キラー数独を無料でオンラインに。ケージの合計のルールを図解で解説し、組み合わせの考え方や行・ブロックとの関係、2マス・3マスの基本知識とよくある質問も紹介します。',
            },
            diagonal: {
                title: '対角線数独（Sudoku X）を無料でオンライン | Sudokuzz',
                description:
                    '対角線数独（Sudoku X）を無料でオンラインに。2本の対角線の使い方を色付きの盤面で図解し、中央のマスのヒントや初心者向けのよくある質問もまとめました。',
            },
            alphabet: {
                title: '文字数独（Wordoku）をオンラインで | Sudokuzz',
                description:
                    'Wordokuとも呼ばれる文字数独を無料でオンラインに。A〜IやA〜Pの文字を使った行・列・ブロックのルールを、盤面サイズごとの図解、初心者向けのヒント、よくある質問とともに詳しく解説します。',
            },
            windoku: {
                title: 'ウィンドク（Hyper Sudoku）をオンラインで | Sudokuzz',
                description:
                    'ウィンドク（ウィンドウ数独）を無料でオンラインに。4つの追加ウィンドウの考え方を色付きの盤面で図解し、初心者向けのコツやよくある質問、基礎知識も紹介します。',
            },
            samurai: {
                title: 'サムライ数独をオンラインで｜5つの盤面 | Sudokuzz',
                description:
                    'サムライ数独を無料でオンラインに。重なり合う5つの9×9盤面、全369マス。共有ブロックが盤面をつなぐ仕組みと解き方のコツを図解とよくある質問で解説します。',
            },
        },
        ogImageAlt: 'Sudokuzz — 無料のオンライン数独パズル',
        siteDescription:
            '6種類の無料オンライン数独 — クラシック、キラー、対角線、文字、ウィンドク、サムライ。図解付きのルール、ヒント、メモ機能つき。',
    },
};
