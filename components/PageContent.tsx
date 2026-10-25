import Link from 'next/link';
import type { Category } from './Hero';
import TeachingBoard from './TeachingBoard';
import { LEARNING_CONTENT } from '@/lib/learning-content';

const VARIANT_TAGLINES: Record<Category, string> = {
    classic: 'The original row, column, and box challenge.',
    killer: 'Add cage sums to your Sudoku logic.',
    diagonal: 'Follow two extra corner-to-corner rules.',
    alphabet: 'The same logic, with letters instead of digits.',
    windoku: 'Look through four extra window regions.',
    samurai: 'Connect deductions across five overlapping grids.',
};

// Complete, literal utility strings are discoverable by Tailwind's source scanner.
const kicker = 'tw:block tw:text-[11px] tw:font-bold tw:tracking-[1.4px] tw:text-(--muted) tw:sm:text-[11px] tw:sm:tracking-[1.9px]';
const sectionTitle = 'tw:mt-2.5 tw:text-[26px] tw:leading-[1.3] tw:font-semibold tw:tracking-[-.8px] tw:sm:text-[31px]';
const sectionHeader = 'learn-section-header tw:mb-4 tw:flex tw:flex-col tw:gap-3 tw:sm:mb-[30px] tw:sm:flex-row tw:sm:items-end tw:sm:justify-between tw:sm:gap-6';
const keyClass = 'tw:rounded-[5px] tw:border tw:border-solid tw:border-(--panel-border) tw:bg-(--panel-bg) tw:px-[6px] tw:py-[3px] tw:font-sans tw:text-[11px] tw:text-(--muted)';

/** Server-rendered SEO copy with locally compiled Tailwind styles. */
export default function PageContent({ category, isHome = false }: { category: Category; isHome?: boolean }) {
    const data = LEARNING_CONTENT[category];
    const structuredData = {
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: data.faqs.map(faq => ({
            '@type': 'Question', name: faq.question,
            acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
    };
    return <article className="learning-guide tw:text-(--text)" aria-labelledby="guide-title">
        <header className="learn-header">
            <div className="learn-overline tw:mb-6 tw:flex tw:items-center tw:gap-3 tw:text-[10px] tw:leading-relaxed tw:font-bold tw:tracking-[1.5px] tw:text-(--muted) tw:sm:text-[11px] tw:sm:tracking-[1.9px]">
                <span className="tw:h-px tw:w-[30px] tw:bg-(--accent)" />A LITTLE LOGIC. A CLEARER MIND.
            </div>
            <h1 id="guide-title" className="tw:max-w-[890px] tw:text-[32px] tw:leading-[1.25] tw:font-semibold tw:tracking-[-1px] tw:sm:text-[38px] tw:lg:text-[45px] tw:lg:tracking-[-1.65px]">
                {isHome ? <>Play Sudoku online.<br /><span className="tw:text-(--muted)">Learn the logic behind every move.</span></> : <>{data.name} Sudoku.<br /><span className="tw:text-(--muted)">Learn the rules, see the possibilities.</span></>}
            </h1>
            <p className="tw:mt-6 tw:max-w-[780px] tw:text-[15px] tw:leading-[1.85] tw:text-(--muted) tw:sm:text-base tw:sm:leading-[1.9]">{isHome ? 'Find your focus with six ways to play Sudoku. Start with the Classic puzzle above, or discover cages, diagonals, letters, windows, and connected grids. This illustrated guide begins with the three rules that make every Classic Sudoku work.' : data.intro}</p>
            <div className="tw:mt-7 tw:flex tw:flex-wrap tw:items-center tw:gap-[26px]">
                <a className="tw:inline-flex tw:items-center tw:gap-8 tw:rounded-[9px] tw:border tw:border-solid tw:border-(--panel-border) tw:bg-(--panel-bg) tw:px-[17px] tw:py-3 tw:text-[13px] tw:font-semibold tw:text-(--text) tw:no-underline tw:hover:bg-(--cell-peer)" href="#gameplay">Back to the puzzle <span aria-hidden="true">↗</span></a>
                <a className="tw:flex tw:items-center tw:gap-3 tw:text-[13px] tw:text-(--muted) tw:no-underline tw:hover:text-white" href="#how-to-play">Explore the rules <span aria-hidden="true">↓</span></a>
            </div>
        </header>

        <aside className="learn-rule-summary tw:mt-8 tw:mb-12 tw:flex tw:items-start tw:gap-3 tw:rounded-xl tw:border tw:border-solid tw:border-(--panel-border) tw:bg-linear-to-r tw:from-(--panel-bg) tw:to-(--bg) tw:p-[18px] tw:sm:mt-12 tw:sm:mb-[76px] tw:sm:gap-4 tw:sm:px-6 tw:sm:py-[21px]">
            <span aria-hidden="true" className="tw:grid tw:size-[25px] tw:shrink-0 tw:place-items-center tw:rounded-full tw:border tw:border-solid tw:border-(--accent) tw:text-xs tw:text-(--accent)">✓</span>
            <div><strong className="tw:mb-[5px] tw:block tw:text-[13px] tw:font-semibold">The rule in a nutshell</strong><p className="tw:text-sm tw:leading-[1.75] tw:text-(--muted) tw:sm:text-[15px]">{data.rule}</p></div>
        </aside>

        <section id="how-to-play" className="learn-lessons tw:scroll-mt-8" aria-labelledby="how-heading">
            <div className={sectionHeader}>
                <div><span className={kicker}>FOLLOW THE HIGHLIGHT</span><h2 id="how-heading" className={sectionTitle}>How to play {data.name} Sudoku</h2></div>
                <p className="tw:text-[13px] tw:leading-[1.75] tw:text-(--muted) tw:sm:pb-[3px] tw:sm:text-[13px]">Three ideas. Illustrated on the board.<br />Take them one move at a time.</p>
            </div>
            {data.lessons.map((lesson, index) => <section className={`lesson-row tw:grid tw:grid-cols-1 tw:items-center tw:gap-[26px] tw:border-b tw:border-solid tw:border-(--panel-border) tw:py-8 tw:sm:grid-cols-2 tw:sm:gap-9 tw:sm:py-[50px] tw:lg:gap-[72px] ${index % 2 ? ' lesson-row--reverse' : ''}`} key={lesson.mode} aria-labelledby={`lesson-${index + 1}`}>
                <div className={`lesson-copy tw:min-w-0 ${index % 2 ? ' tw:sm:order-2' : ''}`}>
                    <span className="tw:mb-[14px] tw:flex tw:items-center tw:gap-3 tw:text-[11px] tw:font-semibold tw:tracking-[1.7px] tw:text-(--muted-2) tw:sm:mb-5">0{index + 1}<span className="tw:h-px tw:w-[26px] tw:bg-(--panel-border)" />THE RULE</span>
                    <h3 id={`lesson-${index + 1}`} className="tw:mb-4 tw:text-2xl tw:leading-[1.3] tw:font-semibold tw:tracking-[-.65px] tw:sm:mb-5 tw:lg:text-[29px]">{lesson.title}</h3>
                    <p className="tw:text-[15px] tw:leading-[1.85] tw:text-(--muted)">{lesson.text}</p>
                    <div className="tw:mt-[25px] tw:border-l-2 tw:border-solid tw:border-(--accent) tw:pl-4">
                        <span className="tw:mb-1.5 tw:block tw:text-xs tw:font-semibold tw:text-(--text)">A useful way to think</span>
                        <p className="tw:text-[13px] tw:leading-[1.8] tw:text-(--muted)">{lesson.tip}</p>
                    </div>
                </div>
                <TeachingBoard mode={lesson.mode} caption={lesson.caption} legend={lesson.legend} number={index + 1} reversed={index % 2 === 1} />
            </section>)}
        </section>

        <section id="facts" className="learn-facts tw:scroll-mt-6 tw:py-[42px] tw:sm:py-[60px]" aria-labelledby="facts-heading">
            <span className={kicker}>SMALL DETAILS, BIG PICTURE</span><h2 id="facts-heading" className={sectionTitle}>A few {data.name} Sudoku facts</h2>
            <div className="learn-fact-grid tw:mt-8 tw:grid tw:grid-cols-1 tw:gap-5 tw:min-[560px]:grid-cols-3 tw:min-[560px]:gap-[30px]">
                {data.facts.map(fact => <div className="learn-fact tw:border-b tw:border-solid tw:border-(--panel-border) tw:pb-5 tw:last:border-b-0 tw:min-[560px]:border-r tw:min-[560px]:border-b-0 tw:min-[560px]:pr-[22px] tw:min-[560px]:pb-0 tw:min-[560px]:last:border-r-0" key={fact.label}>
                    <strong className="tw:text-[31px] tw:leading-[1.3] tw:font-medium tw:tracking-[-1.4px] tw:text-(--accent) tw:sm:text-[40px]">{fact.value}</strong>
                    <h3 className="tw:mt-2 tw:mb-1.5 tw:text-[13px] tw:font-semibold tw:min-[560px]:mt-3">{fact.label}</h3>
                    <p className="tw:text-[13px] tw:leading-[1.75] tw:text-(--muted)">{fact.detail}</p>
                </div>)}
            </div>
            <p className="tw:mt-[26px] tw:text-xs tw:leading-relaxed tw:text-(--muted-2)">{category === 'alphabet' ? 'Symbol sets depend on your chosen grid size.' : category === 'samurai' ? 'These figures describe the standard five-grid Samurai layout.' : 'These examples and figures describe a standard 9×9 board unless otherwise stated.'}</p>
        </section>

        <section id="controls" className="learn-controls tw:scroll-mt-6 tw:grid tw:grid-cols-1 tw:items-center tw:gap-[18px] tw:rounded-2xl tw:border tw:border-solid tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-[23px] tw:md:grid-cols-2 tw:md:gap-[26px] tw:md:p-[26px] tw:lg:gap-12 tw:lg:p-9" aria-labelledby="controls-heading">
            <div><span className={kicker}>LESS FRICTION, MORE FOCUS</span><h2 id="controls-heading" className="tw:mt-2.5 tw:text-[26px] tw:leading-[1.3] tw:font-semibold tw:tracking-[-.8px] tw:sm:text-[31px]">Make yourself at home on the board.</h2><p className="tw:mt-3.5 tw:text-sm tw:leading-[1.85] tw:text-(--muted)">Choose a cell, enter a symbol, and keep going. Use Notes for possibilities, Undo to revisit a move, and Hint when you need a nudge. Change the visual theme without changing your game.</p></div>
            <dl className="learn-shortcuts tw:[&>div]:grid tw:[&>div]:grid-cols-[minmax(96px,118px)_1fr] tw:sm:[&>div]:grid-cols-[132px_1fr] tw:[&>div]:items-center tw:[&>div]:gap-3 tw:[&>div]:border-b tw:[&>div]:border-solid tw:[&>div]:border-(--panel-border) tw:[&>div]:py-[13px] tw:[&>div:last-child]:border-b-0 tw:[&_dt]:flex tw:[&_dt]:flex-wrap tw:[&_dt]:items-center tw:[&_dt]:gap-1 tw:[&_dd]:text-[13px] tw:[&_dd]:leading-snug tw:[&_dd]:text-(--muted)">
                <div><dt><kbd className={keyClass}>↑</kbd><kbd className={keyClass}>↓</kbd><kbd className={keyClass}>←</kbd><kbd className={keyClass}>→</kbd></dt><dd>Move between cells</dd></div>
                <div><dt><kbd className={keyClass}>{category === 'alphabet' ? 'A–P' : '1–9'}</kbd></dt><dd>{category === 'alphabet' ? 'Enter an allowed letter' : 'Enter a number; use the keypad for larger symbol sets'}</dd></div>
                <div><dt><kbd className={keyClass}>Del</kbd></dt><dd>Erase your entry</dd></div>
                <div><dt><kbd className={keyClass}>Ctrl / ⌘</kbd><kbd className={keyClass}>Z</kbd></dt><dd>Undo the last move</dd></div>
            </dl>
        </section>

        <section id="faq" className="learn-faq tw:scroll-mt-6 tw:mt-12 tw:sm:mt-[74px]" aria-labelledby="faq-heading">
            <div className={sectionHeader}><div><span className={kicker}>GOOD QUESTIONS</span><h2 id="faq-heading" className={sectionTitle}>{data.name} Sudoku, explained.</h2></div><p className="tw:text-[13px] tw:text-(--muted)">A few things you might be wondering.</p></div>
            {data.faqs.map((faq, index) => <details className="learn-faq-item tw:group tw:border-b tw:border-solid tw:border-(--panel-border)" key={faq.question} open={index === 0}>
                <summary className="tw:flex tw:cursor-pointer tw:list-none tw:items-center tw:justify-between tw:gap-6 tw:py-[21px] tw:text-[15px] tw:leading-relaxed tw:font-medium tw:[&::-webkit-details-marker]:hidden">{faq.question}<span className="tw:relative tw:size-3 tw:shrink-0" aria-hidden="true"><span className="tw:absolute tw:top-1.5 tw:left-0 tw:h-px tw:w-2.5 tw:bg-(--muted-2)" /><span className="tw:absolute tw:top-1.5 tw:left-0 tw:h-px tw:w-2.5 tw:rotate-90 tw:bg-(--muted-2) tw:group-open:rotate-0" /></span></summary>
                <p className="tw:max-w-[790px] tw:pr-7 tw:pb-[23px] tw:text-sm tw:leading-[1.85] tw:text-(--muted)">{faq.answer}</p>
            </details>)}
        </section>

        <section id="explore" className="learn-explore tw:scroll-mt-6 tw:mt-12 tw:sm:mt-[72px]" aria-labelledby="explore-heading">
            <div className={sectionHeader}><div><span className={kicker}>SAME LOVE OF LOGIC. A NEW PERSPECTIVE.</span><h2 id="explore-heading" className={sectionTitle}>Find your next kind of Sudoku.</h2></div></div>
            <div className="learn-variant-grid tw:grid tw:grid-cols-2 tw:gap-3 tw:sm:grid-cols-3">
                {(Object.keys(LEARNING_CONTENT) as Category[]).map(key => <Link className={`learn-variant-link tw:flex tw:flex-col tw:gap-2.5 tw:rounded-[10px] tw:border tw:border-solid tw:bg-(--panel-bg) tw:p-[18px] tw:text-[13px] tw:leading-[1.65] tw:text-(--muted) tw:no-underline tw:hover:border-(--accent) tw:hover:bg-(--panel-bg) tw:sm:p-[22px] ${key === category ? 'learn-variant-link--current tw:border-(--accent)' : 'tw:border-(--panel-border)'}`} key={key} href={`/${key}`} scroll={false} prefetch={true}>
                    <span className="tw:flex tw:items-center tw:justify-between tw:text-[15px] tw:font-semibold tw:text-(--text)">{LEARNING_CONTENT[key].name}<span className="tw:text-(--accent)" aria-hidden="true">↗</span></span><span>{VARIANT_TAGLINES[key]}</span>
                </Link>)}
            </div>
        </section>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    </article>;
}
