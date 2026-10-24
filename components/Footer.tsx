import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="footer-inner">
                <div className="footer-brand">Sudokuzz</div>
                <nav className="footer-nav">
                    <Link href="/">Home</Link>
                    <Link href="/classic">Classic</Link>
                    <Link href="/killer">Killer</Link>
                    <Link href="/diagonal">Diagonal</Link>
                    <Link href="/alphabet">Alphabet</Link>
                    <Link href="/windoku">Windoku</Link>
                    <Link href="/samurai">Samurai</Link>
                </nav>
                <div className="footer-note">
                    Sudokuzz &middot; {new Date().getFullYear()} &middot; A little focus. A fresh perspective.
                </div>
            </div>
        </footer>
    );
}
