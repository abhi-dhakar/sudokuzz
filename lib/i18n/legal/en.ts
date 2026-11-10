import type { LegalContent } from './types';

/**
 * English copy for the static pages (About, Privacy, Terms, Cookies, Contact).
 * English is the source of truth; the other locales mirror this structure.
 */
export const enLegal: LegalContent = {
    pages: {
        about: {
            title: 'About Us — The Team Behind Sudokuzz | Sudokuzz',
            description:
                'Learn about Sudokuzz: a free online Sudoku game with six variants, illustrated rules and hints. Who we are, what we build and why we love the grid.',
            heading: 'About Sudokuzz',
            intro:
                'Sudokuzz is a free online Sudoku game built around one idea: a little focus and a fresh perspective go a long way. We turn the classic 9×9 grid into six playable variants and pair every puzzle with illustrated rules, so you can play and learn at the same time.',
            sections: [
                {
                    heading: 'What Sudokuzz is',
                    paragraphs: [
                        'Sudokuzz is a browser-based Sudoku game. There is nothing to install and no account to create: open the site, pick a variant and start filling cells. Your puzzle, timer and settings stay on your device, so a game in progress survives a refresh.',
                        'The site is available in five languages — English, German, French, Spanish and Japanese — with the same puzzles, rules and shortcuts in each.',
                    ],
                },
                {
                    heading: 'Six variants, one mindset',
                    paragraphs: [
                        'Classic, Killer, Diagonal, Alphabet, Windoku and Samurai: each variant keeps the row-column-box logic and adds one new idea — cage sums, diagonals, letters, extra windows or five overlapping grids.',
                        'Every variant comes in four difficulties and grid sizes from 4×4 up to 16×16, with notes, undo/redo, hints and a timer. The illustrated guide under each board explains the rules with highlighted examples.',
                    ],
                },
                {
                    heading: 'How we build it',
                    paragraphs: [
                        'We keep the game fast and private by design: puzzles are generated and checked locally in your browser, and no personal data is needed to play. The site is open source, and we measure usage only with anonymous analytics cookies — and only if you accept them.',
                    ],
                },
                {
                    heading: 'Who it is for',
                    paragraphs: [
                        'Anyone who enjoys logic puzzles: beginners learning the first rule, regulars sharpening their eye for singles, and experts hunting their next challenge on the Samurai board. If you can tap a cell, you can play.',
                    ],
                },
            ],
        },
        privacy: {
            title: 'Privacy Policy — How Sudokuzz Handles Your Data | Sudokuzz',
            description:
                'Read the Sudokuzz privacy policy: what we collect (only anonymous analytics cookies with your consent), what we never collect, and how to control your data.',
            heading: 'Privacy Policy',
            intro:
                'This privacy policy explains what information Sudokuzz collects, why, and what control you have over it. The short version: you can play the entire game without giving us any personal data, and the only cookies we use are anonymous analytics cookies that load only after you accept them.',
            sections: [
                {
                    heading: 'What we never collect',
                    paragraphs: [
                        'Sudokuzz has no accounts, so we never ask for your name, email address or password to play. Puzzles are generated and solved in your browser, and your progress, timer, notes and settings are stored only in your browser\u2019s local storage on your device.',
                        'If you use the contact form, the message you write is sent to us through our form provider (Web3Forms) solely so we can reply to you. We never sell or share it.',
                    ],
                },
                {
                    heading: 'Cookies and analytics',
                    paragraphs: [
                        'With your consent we load Google Analytics 4 with Consent Mode, which uses analytics cookies to measure anonymous gameplay and page usage — things like which variants are played and where players get stuck. Without consent, no analytics cookies are set and no tracking scripts run.',
                        'You can change your choice at any time via the “Cookie Settings” link in the footer. Your choice is stored locally in your browser.',
                    ],
                },
                {
                    heading: 'Advertisements',
                    paragraphs: [
                        'Hints and extra mistake chances can be unlocked through rewarded ads from our sponsor network. Ad partners may set their own cookies when an ad is shown; these are third-party cookies governed by the ad partner\u2019s own policy, not by Sudokuzz. You can decline analytics cookies at any time, and playing without watching ads is always possible.',
                    ],
                },
                {
                    heading: 'How long we keep data',
                    paragraphs: [
                        'Anonymous analytics data is kept by Google Analytics according to its own retention settings (14 months by default) and is never linked to your identity. Local game data stays on your device until you clear your browser storage.',
                    ],
                },
                {
                    heading: 'Your rights and contact',
                    paragraphs: [
                        'Depending on where you live (including the EU/EEA, UK and other regions with similar laws), you may have the right to access, correct or delete personal data we hold about you, and to withdraw consent at any time. To exercise any of these rights, or if you have a privacy question, use the contact form on our Contact Us page.',
                    ],
                },
            ],
        },
        terms: {
            title: 'Terms of Service — Rules for Using Sudokuzz | Sudokuzz',
            description:
                'The Sudokuzz terms of service: fair use of the free game, no accounts or warranties, third-party ads and form services, and how the site may change.',
            heading: 'Terms of Service',
            intro:
                'These terms govern your use of the Sudokuzz website. By playing on Sudokuzz you accept them. If you do not agree with any part of these terms, please do not use the site.',
            sections: [
                {
                    heading: 'Using the game',
                    paragraphs: [
                        'Sudokuzz is provided free of charge for personal, non-commercial entertainment. You may play, learn and share links to the site freely. You agree not to misuse the site — for example by attempting to disrupt it, scrape it at scale, or use it for any unlawful purpose.',
                    ],
                },
                {
                    heading: 'No accounts, no guarantees',
                    paragraphs: [
                        'The site is provided “as is” and “as available”, without warranties of any kind, express or implied. We do not promise that the site will always be available, uninterrupted or error-free, and game progress stored in your browser can be lost if you clear your browser data.',
                    ],
                },
                {
                    heading: 'Intellectual property',
                    paragraphs: [
                        'The Sudokuzz name, logo, design and original copy are the property of the site owner and are protected by applicable law. The underlying Sudoku puzzles themselves are mathematical objects and are not owned by anyone; you are free to enjoy them.',
                    ],
                },
                {
                    heading: 'Third-party services',
                    paragraphs: [
                        'Some features rely on third parties: Google Analytics (anonymous usage measurement, only with your consent), rewarded ads from our sponsor network, and Web3Forms for delivering contact form messages. These services are governed by their own terms and privacy policies, which we encourage you to read.',
                    ],
                },
                {
                    heading: 'Changes to these terms',
                    paragraphs: [
                        'We may update these terms from time to time. The current version is always published on this page, and the “last updated” date below shows when it changed. Continuing to use the site after a change means you accept the updated terms.',
                        'Last updated: November 10, 2026.',
                    ],
                },
            ],
        },
        cookies: {
            title: 'Cookie Policy — Which Cookies Sudokuzz Uses | Sudokuzz',
            description:
                'Sudokuzz cookie policy: the only first-party cookies are optional Google Analytics cookies with consent, plus local storage for your game. Manage them anytime.',
            heading: 'Cookie Policy',
            intro:
                'This cookie policy explains which cookies and similar technologies Sudokuzz uses, why, and how you can control them. Sudokuzz keeps this deliberately small: no advertising cookies of our own, no cross-site tracking, and analytics only with your consent.',
            sections: [
                {
                    heading: 'What cookies we use',
                    paragraphs: [
                        'Analytics cookies (Google Analytics 4): set only after you press “Accept Analytics” in the consent banner, and used to count anonymous page views and gameplay events so we can improve the site. They are removed if you choose “Decline” or withdraw consent later.',
                        'Local storage (not cookies): your theme choice, board style, game progress, timer and cookie consent are stored in your browser\u2019s local storage so the game remembers your setup. This data never leaves your device.',
                    ],
                },
                {
                    heading: 'Third-party cookies',
                    paragraphs: [
                        'When a rewarded ad is shown, the ad partner may set its own cookies to measure and cap ad delivery. These are governed by the ad partner\u2019s policy. If you decline analytics consent, no analytics cookies are set, but ad partners may still use strictly necessary cookies when you choose to watch a rewarded ad.',
                    ],
                },
                {
                    heading: 'Managing cookies',
                    paragraphs: [
                        'You can change your analytics choice at any time using the “Cookie Settings” link in the footer, which reopens the consent banner. You can also clear cookies and local storage in your browser settings; the game will keep working, you will just start with default settings and no consent.',
                    ],
                },
            ],
        },
        contact: {
            title: 'Contact Us — Get in Touch with the Sudokuzz Team | Sudokuzz',
            description:
                'Contact the Sudokuzz team: report a bug, ask about the game, privacy or ads, or send feedback. Use the form — messages are delivered via Web3Forms.',
            heading: 'Contact Us',
            intro:
                'Questions, bug reports, feedback or privacy requests — we would love to hear from you. Send us a message with the form below and we will get back to you as soon as we can.',
            sections: [
                {
                    heading: 'What to include',
                    paragraphs: [
                        'For bug reports, tell us which variant, grid size and difficulty you were playing, what you expected and what happened instead. For privacy questions, let us know which page or feature they concern. The more detail you share, the faster we can help.',
                    ],
                },
                {
                    heading: 'How your message is handled',
                    paragraphs: [
                        'The form is delivered through Web3Forms, a third-party form service, so we can receive your message by email. Only the fields you fill in are sent, and we use your email address solely to reply. See our Privacy Policy for details.',
                    ],
                },
                {
                    heading: 'Response time',
                    paragraphs: [
                        'We are a small team, so please allow a few business days for a reply. Bug reports that block a puzzle are prioritised.',
                    ],
                },
            ],
        },
    },
    contactForm: {
        nameLabel: 'Your name',
        namePlaceholder: 'e.g. Alex',
        emailLabel: 'Email address',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'e.g. Bug report on Killer Sudoku',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us what happened or what you would like to know…',
        submit: 'Send message',
        sending: 'Sending…',
        requiredNote: 'Name, email and message are required.',
        successTitle: 'Message sent!',
        successBody: 'Thanks for reaching out — we will reply to your email as soon as we can.',
        errorTitle: 'Something went wrong',
        errorBody: 'Your message could not be sent. Please try again in a moment, or check that all required fields are filled in.',
    },
};
