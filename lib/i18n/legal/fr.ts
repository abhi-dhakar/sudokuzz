import type { LegalContent } from './types';

/** Copie française des pages statiques (À propos, Confidentialité, Conditions, Cookies, Contact). */
export const frLegal: LegalContent = {
    pages: {
        about: {
            title: 'À propos — L’équipe derrière Sudokuzz | Sudokuzz',
            description:
                'Découvrez Sudokuzz : un jeu de Sudoku en ligne gratuit avec six variantes, des règles illustrées et des indices. Qui nous sommes, ce que nous créons et pourquoi nous aimons la grille.',
            heading: 'À propos de Sudokuzz',
            intro:
                'Sudokuzz est un jeu de Sudoku en ligne gratuit fondé sur une idée simple : un peu de concentration et un regard neuf font beaucoup. Nous transformons la grille classique 9×9 en six variantes jouables et accompagnons chaque puzzle de règles illustrées, pour jouer et apprendre en même temps.',
            sections: [
                {
                    heading: 'Ce qu’est Sudokuzz',
                    paragraphs: [
                        'Sudokuzz est un jeu de Sudoku directement dans le navigateur. Rien à installer, aucun compte à créer : ouvrez le site, choisissez une variante et remplissez les cellules. Votre puzzle, le minuteur et les réglages restent sur votre appareil, donc une partie en cours survit à un rechargement de la page.',
                        'Le site existe en cinq langues — anglais, allemand, français, espagnol et japonais — avec les mêmes puzzles, règles et raccourcis dans chaque langue.',
                    ],
                },
                {
                    heading: 'Six variantes, un même état d’esprit',
                    paragraphs: [
                        'Classique, Killer, Diagonale, Lettres, Windoku et Samouraï : chaque variante conserve la logique lignes-colonnes-boîtes et ajoute une idée neuve — sommes de cages, diagonales, lettres, fenêtres supplémentaires ou cinq grilles qui se chevauchent.',
                        'Chaque variante existe en quatre niveaux de difficulté et en tailles de grille de 4×4 à 16×16, avec notes, annuler/rétablir, indices et minuteur. Le guide illustré sous chaque grille explique les règles à l’aide d’exemples surlignés.',
                    ],
                },
                {
                    heading: 'Notre façon de construire',
                    paragraphs: [
                        'Nous gardons le jeu rapide et respectueux de la vie privée : les puzzles sont générés et vérifiés localement dans votre navigateur, et aucune donnée personnelle n’est nécessaire pour jouer. Le site est open source, et nous ne mesurons l’usage qu’avec des cookies analytiques anonymes — et uniquement si vous les acceptez.',
                    ],
                },
                {
                    heading: 'Pour qui c’est fait',
                    paragraphs: [
                        'Pour tous les amateurs de jeux de logique : les débutants qui apprennent la première règle, les habitués qui aiguisent leur œil pour les candidats uniques, et les experts qui cherchent leur prochain défi sur le plateau Samouraï. Si vous pouvez toucher une cellule, vous pouvez jouer.',
                    ],
                },
            ],
        },
        privacy: {
            title: 'Politique de confidentialité — Comment Sudokuzz traite vos données | Sudokuzz',
            description:
                'Lisez la politique de confidentialité de Sudokuzz : ce que nous collectons (uniquement des cookies analytiques anonymes avec votre consentement), ce que nous ne collectons jamais et comment contrôler vos données.',
            heading: 'Politique de confidentialité',
            intro:
                'Cette politique de confidentialité explique quelles informations Sudokuzz collecte, pourquoi, et quel contrôle vous avez dessus. En résumé : vous pouvez jouer à tout le jeu sans nous donner de données personnelles, et les seuls cookies que nous utilisons sont des cookies analytiques anonymes qui ne se chargent qu’avec votre accord.',
            sections: [
                {
                    heading: 'Ce que nous ne collectons jamais',
                    paragraphs: [
                        'Sudokuzz n’a pas de comptes, donc nous ne demandons jamais votre nom, votre adresse e-mail ni votre mot de passe pour jouer. Les puzzles sont générés et résolus dans votre navigateur, et votre progression, le minuteur, vos notes et vos réglages ne sont stockés que dans le stockage local de votre navigateur, sur votre appareil.',
                        'Si vous utilisez le formulaire de contact, le message que vous écrivez nous est transmis par notre prestataire de formulaires (Web3Forms) uniquement pour que nous puissions vous répondre. Nous ne le vendons ni ne le partageons.',
                    ],
                },
                {
                    heading: 'Cookies et analyses',
                    paragraphs: [
                        'Avec votre consentement, nous chargeons Google Analytics 4 en mode consentement, qui utilise des cookies analytiques pour mesurer de façon anonyme le jeu et la fréquentation — par exemple quelles variantes sont jouées et où les joueurs bloquent. Sans consentement, aucun cookie analytique n’est déposé et aucun script de suivi ne s’exécute.',
                        'Vous pouvez modifier votre choix à tout moment via le lien « Paramètres des cookies » dans le pied de page. Votre choix est stocké localement dans votre navigateur.',
                    ],
                },
                {
                    heading: 'Publicité',
                    paragraphs: [
                        'Les indices et les chances d’erreur supplémentaires peuvent être débloqués via des annonces récompensées de notre réseau de sponsors. Les partenaires publicitaires peuvent déposer leurs propres cookies lorsqu’une annonce est affichée ; ceux-ci sont régis par la politique du partenaire, pas par Sudokuzz. Vous pouvez refuser les cookies analytiques à tout moment, et il est toujours possible de jouer sans regarder de publicité.',
                    ],
                },
                {
                    heading: 'Durée de conservation des données',
                    paragraphs: [
                        'Les données analytiques anonymes sont conservées par Google Analytics selon ses propres paramètres de rétention (14 mois par défaut) et ne sont jamais liées à votre identité. Les données de jeu locales restent sur votre appareil jusqu’à ce que vous vidiez le stockage de votre navigateur.',
                    ],
                },
                {
                    heading: 'Vos droits et contact',
                    paragraphs: [
                        'Selon votre lieu de résidence (y compris l’UE/EEE, le Royaume-Uni et d’autres régions aux lois similaires), vous pouvez disposer d’un droit d’accès, de rectification ou de suppression des données personnelles que nous détenons, ainsi que du droit de retirer votre consentement à tout moment. Pour exercer ces droits ou pour toute question de confidentialité, utilisez le formulaire de notre page « Nous contacter ».',
                    ],
                },
            ],
        },
        terms: {
            title: 'Conditions d’utilisation — Les règles d’utilisation de Sudokuzz | Sudokuzz',
            description:
                'Les conditions d’utilisation de Sudokuzz : utilisation loyale du jeu gratuit, absence de comptes et de garanties, publicités et services de tiers, et évolutions du site.',
            heading: 'Conditions d’utilisation',
            intro:
                'Ces conditions régissent votre utilisation du site Sudokuzz. En jouant sur Sudokuzz, vous les acceptez. Si une partie de ces conditions ne vous convient pas, veuillez ne pas utiliser le site.',
            sections: [
                {
                    heading: 'Utiliser le jeu',
                    paragraphs: [
                        'Sudokuzz est proposé gratuitement pour un divertissement personnel et non commercial. Vous pouvez jouer, apprendre et partager des liens vers le site librement. Vous acceptez de ne pas faire un usage abusif du site — par exemple en tentant de le perturber, de l’aspirer à grande échelle ou de l’utiliser à des fins illégales.',
                    ],
                },
                {
                    heading: 'Pas de comptes, pas de garanties',
                    paragraphs: [
                        'Le site est fourni « tel quel » et « tel que disponible », sans garantie d’aucune sorte, expresse ou implicite. Nous ne promettons pas que le site sera toujours disponible, ininterrompu ou sans erreur, et la progression enregistrée dans votre navigateur peut être perdue si vous effacez ses données.',
                    ],
                },
                {
                    heading: 'Propriété intellectuelle',
                    paragraphs: [
                        'Le nom Sudokuzz, le logo, le design et les textes originaux appartiennent au propriétaire du site et sont protégés par le droit applicable. Les puzzles de Sudoku eux-mêmes sont des objets mathématiques qui n’appartiennent à personne ; vous pouvez en profiter librement.',
                    ],
                },
                {
                    heading: 'Services de tiers',
                    paragraphs: [
                        'Certaines fonctionnalités reposent sur des tiers : Google Analytics (mesure d’usage anonyme, uniquement avec votre consentement), les annonces récompensées de notre réseau de sponsors et Web3Forms pour la livraison des messages du formulaire de contact. Ces services sont régis par leurs propres conditions et politiques de confidentialité, que nous vous invitons à lire.',
                    ],
                },
                {
                    heading: 'Modifications de ces conditions',
                    paragraphs: [
                        'Nous pouvons mettre à jour ces conditions de temps en temps. La version en vigueur est toujours publiée sur cette page, et la date « dernière mise à jour » ci-dessous indique quand elle a changé. En continuant à utiliser le site après une modification, vous acceptez les conditions mises à jour.',
                        'Dernière mise à jour : 10 novembre 2026.',
                    ],
                },
            ],
        },
        cookies: {
            title: 'Politique de cookies — Les cookies utilisés par Sudokuzz | Sudokuzz',
            description:
                'Politique de cookies de Sudokuzz : les seuls cookies propriétaires sont des cookies Google Analytics optionnels avec consentement, plus le stockage local pour votre partie. Gérez-les à tout moment.',
            heading: 'Politique de cookies',
            intro:
                'Cette politique de cookies explique quels cookies et technologies similaires Sudokuzz utilise, pourquoi, et comment vous pouvez les contrôler. Sudokuzz la garde volontairement courte : aucun cookie publicitaire à nous, aucun suivi intersite, et des analyses uniquement avec votre consentement.',
            sections: [
                {
                    heading: 'Les cookies que nous utilisons',
                    paragraphs: [
                        'Cookies analytiques (Google Analytics 4) : déposés uniquement après que vous avez cliqué sur « Accepter les analyses » dans la bannière de consentement, ils servent à compter les pages vues et les événements de jeu de façon anonyme afin d’améliorer le site. Ils sont supprimés si vous choisissez « Refuser » ou si vous retirez votre consentement plus tard.',
                        'Stockage local (pas des cookies) : votre choix de thème, le style du plateau, la progression de la partie, le minuteur et votre consentement aux cookies sont stockés dans le stockage local de votre navigateur pour que le jeu se souvienne de vos réglages. Ces données ne quittent jamais votre appareil.',
                    ],
                },
                {
                    heading: 'Cookies de tiers',
                    paragraphs: [
                        'Lorsqu’une annonce récompensée est affichée, le partenaire publicitaire peut déposer ses propres cookies pour mesurer et limiter la diffusion des annonces. Ceux-ci sont régis par la politique du partenaire. Si vous refusez le consentement analytique, aucun cookie analytique n’est déposé, mais le partenaire peut utiliser des cookies strictement nécessaires lorsque vous choisissez volontairement de regarder une annonce récompensée.',
                    ],
                },
                {
                    heading: 'Gérer les cookies',
                    paragraphs: [
                        'Vous pouvez modifier votre choix analytique à tout moment via le lien « Paramètres des cookies » dans le pied de page, qui rouvre la bannière de consentement. Vous pouvez aussi vider les cookies et le stockage local dans les réglages de votre navigateur ; le jeu continuera de fonctionner, simplement avec les réglages par défaut et sans consentement.',
                    ],
                },
            ],
        },
        contact: {
            title: 'Nous contacter — Écrivez à l’équipe Sudokuzz | Sudokuzz',
            description:
                'Contactez l’équipe Sudokuzz : signalez un bug, posez une question sur le jeu, la confidentialité ou la publicité, ou envoyez vos commentaires. Utilisez le formulaire — les messages passent par Web3Forms.',
            heading: 'Nous contacter',
            intro:
                'Questions, signalements de bugs, commentaires ou demandes liées à la vie privée — nous serions ravis de vous lire. Envoyez-nous un message via le formulaire ci-dessous et nous vous répondrons dès que possible.',
            sections: [
                {
                    heading: 'Ce qu’il faut inclure',
                    paragraphs: [
                        'Pour un signalement de bug, indiquez la variante, la taille de la grille et la difficulté, ce que vous attendiez et ce qui s’est passé à la place. Pour une question de confidentialité, précisez la page ou la fonction concernée. Plus vous donnerez de détails, plus nous pourrons vous aider vite.',
                    ],
                },
                {
                    heading: 'Traitement de votre message',
                    paragraphs: [
                        'Le formulaire est transmis par Web3Forms, un service de formulaires tiers, afin que nous recevions votre message par e-mail. Seuls les champs que vous remplissez sont envoyés, et nous utilisons votre adresse e-mail uniquement pour vous répondre. Consultez notre Politique de confidentialité pour plus de détails.',
                    ],
                },
                {
                    heading: 'Délai de réponse',
                    paragraphs: [
                        'Nous sommes une petite équipe : comptez quelques jours ouvrés pour une réponse. Les signalements de bugs qui bloquent un puzzle sont traités en priorité.',
                    ],
                },
            ],
        },
    },
    contactForm: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'ex. Alex',
        emailLabel: 'Adresse e-mail',
        emailPlaceholder: 'vous@exemple.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'ex. Bug sur le Sudoku Killer',
        messageLabel: 'Message',
        messagePlaceholder: 'Dites-nous ce qui s’est passé ou ce que vous souhaitez savoir…',
        submit: 'Envoyer le message',
        sending: 'Envoi en cours…',
        requiredNote: 'Le nom, l’e-mail et le message sont obligatoires.',
        successTitle: 'Message envoyé !',
        successBody: 'Merci de nous avoir contactés — nous répondrons à votre e-mail dès que possible.',
        errorTitle: 'Une erreur est survenue',
        errorBody: 'Votre message n’a pas pu être envoyé. Veuillez réessayer dans un moment ou vérifier que tous les champs obligatoires sont remplis.',
    },
};
