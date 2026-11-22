import Link from 'next/link';
import { CATEGORIES, localePath, type Locale } from '@/lib/i18n/config';
import { getDictionary, getLearningContent } from '@/lib/i18n';
import { faqItemsJsonLd, serializeJsonLd, websiteJsonLd } from '@/lib/i18n/jsonld';

const homeCopy: Record<Locale, { comparison: string; learning: string; faq: string; faqs: { question: string; answer: string }[] }> = {
    en: { comparison: 'Compare all six Sudoku variants', learning: 'One learning hub, six ways to think', faq: 'Sudokuzz platform FAQs', faqs: [
        { question: 'Is Sudokuzz free to play?', answer: 'Yes. Every puzzle variant, grid size, difficulty, note tool and illustrated guide is available in the browser without an account.' },
        { question: 'Which Sudoku variant should a beginner choose?', answer: 'Start with Classic Sudoku to learn rows, columns and boxes. Then try Diagonal or Windoku before moving to cage-based Killer Sudoku or the five-grid Samurai layout.' },
        { question: 'Can I play Sudokuzz in different languages?', answer: 'Yes. The complete game and learning guides are available in English, German, French, Spanish and Japanese.' },
    ] },
    de: { comparison: 'Alle sechs Sudoku-Varianten vergleichen', learning: 'Ein Lernbereich, sechs Denkweisen', faq: 'Häufige Fragen zu Sudokuzz', faqs: [
        { question: 'Ist Sudokuzz kostenlos spielbar?', answer: 'Ja. Alle Varianten, Rastergrößen, Schwierigkeitsgrade, Notizen und illustrierten Anleitungen sind ohne Konto im Browser verfügbar.' },
        { question: 'Welche Sudoku-Variante eignet sich für Anfänger?', answer: 'Beginne mit Classic Sudoku und lerne Reihen, Spalten und Blöcke. Probiere danach Diagonal oder Windoku, bevor du Killer oder Samurai spielst.' },
        { question: 'Kann ich Sudokuzz in verschiedenen Sprachen spielen?', answer: 'Ja. Das vollständige Spiel und die Lernanleitungen gibt es auf Englisch, Deutsch, Französisch, Spanisch und Japanisch.' },
    ] },
    fr: { comparison: 'Comparer les six variantes de Sudoku', learning: 'Un espace d’apprentissage, six façons de réfléchir', faq: 'Questions fréquentes sur Sudokuzz', faqs: [
        { question: 'Sudokuzz est-il gratuit ?', answer: 'Oui. Toutes les variantes, tailles, difficultés, notes et guides illustrés sont accessibles dans le navigateur sans compte.' },
        { question: 'Quelle variante choisir pour débuter ?', answer: 'Commencez par le Sudoku classique pour apprendre les lignes, colonnes et blocs. Essayez ensuite Diagonal ou Windoku avant Killer ou Samurai.' },
        { question: 'Puis-je jouer à Sudokuzz en plusieurs langues ?', answer: 'Oui. Le jeu complet et les guides sont disponibles en anglais, allemand, français, espagnol et japonais.' },
    ] },
    es: { comparison: 'Compara las seis variantes de Sudoku', learning: 'Un centro de aprendizaje, seis formas de pensar', faq: 'Preguntas frecuentes sobre Sudokuzz', faqs: [
        { question: '¿Sudokuzz es gratis?', answer: 'Sí. Todas las variantes, tamaños, dificultades, notas y guías ilustradas están disponibles en el navegador sin crear una cuenta.' },
        { question: '¿Qué variante debería elegir un principiante?', answer: 'Empieza con Sudoku clásico para aprender filas, columnas y cajas. Después prueba Diagonal o Windoku antes de Killer o Samurai.' },
        { question: '¿Puedo jugar a Sudokuzz en varios idiomas?', answer: 'Sí. El juego completo y las guías están disponibles en inglés, alemán, francés, español y japonés.' },
    ] },
    ja: { comparison: '6種類の数独を比較', learning: 'ひとつの学習ハブ、6つの考え方', faq: 'Sudokuzz よくある質問', faqs: [
        { question: 'Sudokuzz は無料で遊べますか？', answer: 'はい。すべての種類、盤面サイズ、難易度、メモ機能、図解ガイドをアカウントなしでブラウザから利用できます。' },
        { question: '初心者にはどの数独がおすすめですか？', answer: 'まずクラシック数独で行・列・ブロックを学び、次に対角線やウィンドウ、そしてキラーやサムライへ進むのがおすすめです。' },
        { question: 'Sudokuzz は複数の言語に対応していますか？', answer: 'はい。ゲームと学習ガイドは英語、ドイツ語、フランス語、スペイン語、日本語に対応しています。' },
    ] },
};

export default function HomeContent({ locale }: { locale: Locale }) {
    const dict = getDictionary(locale);
    const content = getLearningContent(locale);
    const copy = homeCopy[locale];
    return <article className="tw:text-(--text)" aria-labelledby="home-title">
        <header className="tw:max-w-[900px]">
            <span className="tw:text-[11px] tw:font-bold tw:tracking-[1.8px] tw:text-(--muted)">{dict.guide.overline}</span>
            <h1 id="home-title" className="tw:mt-4 tw:text-[34px] tw:leading-[1.2] tw:font-semibold tw:tracking-[-1px] tw:sm:text-[46px]">{dict.guide.homeHeading} <span className="tw:text-(--muted)">{dict.guide.homeHeadingSub}</span></h1>
            <p className="tw:mt-6 tw:text-base tw:leading-[1.9] tw:text-(--muted)">{dict.guide.homeIntro}</p>
        </header>

        <section className="tw:mt-14" aria-labelledby="compare-heading">
            <h2 id="compare-heading" className="tw:text-[28px] tw:font-semibold tw:tracking-[-.7px]">{copy.comparison}</h2>
            <div className="tw:mt-7 tw:grid tw:grid-cols-1 tw:gap-4 tw:sm:grid-cols-2 tw:lg:grid-cols-3">
                {CATEGORIES.map((category) => <article key={category} className="tw:flex tw:flex-col tw:rounded-2xl tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-5">
                    <h3 className="tw:text-xl tw:font-semibold">{content[category].name}</h3>
                    <p className="tw:mt-3 tw:flex-1 tw:text-sm tw:leading-[1.75] tw:text-(--muted)">{content[category].rule}</p>
                    <Link className="tw:mt-5 tw:text-sm tw:font-semibold tw:text-(--accent) tw:no-underline" href={localePath(locale, `/${category}`)}>{dict.guide.taglines[category]} →</Link>
                </article>)}
            </div>
        </section>

        <section className="tw:mt-16 tw:rounded-2xl tw:border tw:border-(--panel-border) tw:bg-(--panel-bg) tw:p-6 tw:sm:p-8" aria-labelledby="learn-heading">
            <h2 id="learn-heading" className="tw:text-[28px] tw:font-semibold tw:tracking-[-.7px]">{copy.learning}</h2>
            <p className="tw:mt-4 tw:max-w-[800px] tw:text-[15px] tw:leading-[1.85] tw:text-(--muted)">{dict.meta.siteDescription}</p>
        </section>

        <section className="tw:mt-16" aria-labelledby="home-faq-heading">
            <h2 id="home-faq-heading" className="tw:text-[28px] tw:font-semibold tw:tracking-[-.7px]">{copy.faq}</h2>
            <div className="tw:mt-5">{copy.faqs.map((faq, index) => <details key={faq.question} open={index === 0} className="tw:border-b tw:border-(--panel-border)"><summary className="tw:cursor-pointer tw:py-5 tw:text-[15px] tw:font-medium">{faq.question}</summary><p className="tw:max-w-[800px] tw:pb-5 tw:text-sm tw:leading-[1.85] tw:text-(--muted)">{faq.answer}</p></details>)}</div>
        </section>
        {[websiteJsonLd(locale), faqItemsJsonLd(copy.faqs)].map((block, index) => <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(block) }} />)}
    </article>;
}
