import type { LearningContentByCategory } from '../types';

/** French guide copy for all six variants. */
export const frContent: LearningContentByCategory = {
    classic: {
        name: 'Classique',
        title: 'Jouer au Sudoku classique : règles et guide illustré',
        description: 'Jouez au Sudoku classique en ligne et apprenez à le résoudre. Lignes, colonnes et blocs surlignés, conseils pour débuter, repères et réponses aux questions fréquentes.',
        intro: 'Un défi tranquille avec un objectif clair : remplir la grille par la logique. Dans un Sudoku 9×9 classique, chaque ligne, chaque colonne et chaque bloc 3×3 contient les chiffres de 1 à 9 exactement une fois. Partez des indices déjà présents, puis déduisez votre prochain coup de ce qui manque.',
        rule: 'Un exemplaire de chaque chiffre par ligne, colonne et bloc. Les indices de départ ne bougent pas.',
        lessons: [
            { title: 'Lisez une ligne de gauche à droite', mode: 'row', legend: 'Une ligne complète', caption: 'La ligne bleue contient 1 à 9. La case claire la complète avec le 5.', text: 'Commencez par une ligne presque complète. Notez les chiffres présents et comparez-les à la série 1–9. S’il ne manque qu’un seul chiffre, il va dans la case vide. Dans l’exemple, toute la première ligne est surlignée pour que vous puissiez la suivre de gauche à droite.', tip: 'Ici, 1, 2, 3, 4, 6, 7, 8 et 9 ne laissent qu’une possibilité : le 5.' },
            { title: 'Regardez la colonne vers le bas', mode: 'column', legend: 'Une colonne complète', caption: 'Suivez la colonne surlignée de haut en bas. Son chiffre manquant est le 9.', text: 'La même règle s’applique verticalement. Un chiffre ne peut pas se répéter dans une colonne, même si les cases appartiennent à des blocs différents. Avant d’écrire un chiffre, vérifiez toute sa colonne et sa ligne : ce qui tient dans un sens peut être exclu par l’autre.', tip: 'Balayez les neuf cases, pas seulement les trois cases du bloc en cours.' },
            { title: 'Ajoutez le bloc 3×3 à l’analyse', mode: 'box', legend: 'Un bloc 3×3', caption: 'Le bloc central est un groupe de neuf cases. Chaque chiffre y apparaît une fois.', text: 'Des traits plus épais divisent une grille 9×9 en neuf blocs 3×3. Chaque bloc a aussi besoin de la série complète 1–9. Combinez la règle du bloc avec celles de la ligne et de la colonne : la bonne valeur doit respecter les trois groupes à la fois.', tip: 'Utilisez les notes dès que plusieurs chiffres restent possibles.' },
        ],
        facts: [
            { value: '81', label: 'Cases d’une grille standard', detail: 'Neuf lignes multipliées par neuf colonnes.' },
            { value: '27', label: 'Groupes à vérifier', detail: 'Neuf lignes, neuf colonnes et neuf blocs.' },
            { value: '45', label: 'Somme d’une unité complète', detail: 'Les chiffres de 1 à 9 totalisent 45.' },
        ],
        faqs: [
            { question: 'Faut-il faire des maths pour résoudre un Sudoku classique ?', answer: 'Aucun calcul n’est nécessaire. Les chiffres sont des symboles et le puzzle se résout en vérifiant où chaque symbole peut apparaître sans se répéter.' },
            { question: 'Quel est le meilleur premier coup pour débuter ?', answer: 'Cherchez une ligne, une colonne ou un bloc avec une seule case vide. S’il n’y en a pas, choisissez un groupe presque complet et éliminez les candidats grâce aux lignes et colonnes qui le traversent.' },
            { question: 'Peut-on jouer sur des grilles plus petites ou plus grandes ?', answer: 'Oui. Le Sudoku classique de Sudokuzz propose des grilles 4×4, 6×6, 9×9, 12×12 et 16×16. Les symboles et les dimensions des blocs changent avec la taille choisie.' },
        ],
    },
    killer: {
        name: 'Killer',
        title: 'Jouer au Sudoku Killer : règles des cages et conseils',
        description: 'Découvrez le Sudoku Killer avec des sommes de cages illustrées, des cases surlignées et des exemples de lignes et de blocs. Jouez en ligne : combinaisons, règles et conseils.',
        intro: 'Le Sudoku Killer associe les règles habituelles de lignes, de colonnes et de blocs à de petits groupes de cases appelés cages. Chaque cage possède un total cible. Ses valeurs doivent l’atteindre sans répéter de chiffre à l’intérieur de la cage. Logique de placement et additions simples permettent ainsi de réduire les possibilités.',
        rule: 'Respectez les règles du Sudoku classique, atteignez chaque total de cage et ne répétez jamais un chiffre dans une cage.',
        lessons: [
            { title: 'Lisez le petit nombre d’une cage', mode: 'cage', legend: 'Une cage de deux cases', caption: 'Les cases encadrées forment une cage de total 3 : 1 + 2.', text: 'Un contour en pointillés délimite les cases d’une même cage. Le petit nombre inscrit dans sa première case est le total à atteindre, pas une valeur de cette case. Ici, deux cases totalisent 3 : elles contiennent donc 1 et 2. Leur ordre dépend du reste de la grille.', tip: 'Une cage peut franchir la limite d’un bloc. Suivez son contour plutôt que les traits plus épais des blocs.' },
            { title: 'Trouvez les combinaisons avant les positions', mode: 'cage-combinations', legend: 'Une cage de total 10', caption: 'Cette cage de deux cases totalise 10. La disposition montrée est 9 + 1.', text: 'Pour une cage de deux cases totalisant 10, les paires possibles sont 1 et 9, 2 et 8, 3 et 7 ou 4 et 6. La paire 5 et 5 est exclue, car un chiffre ne peut pas se répéter dans une cage. Vérifiez les lignes et colonnes qui la traversent pour savoir quelle paire tient vraiment.', tip: 'Séparez la recherche des combinaisons de la question de la position de chaque chiffre.' },
            { title: 'Reliez les cages aux règles du Sudoku', mode: 'cage-peers', legend: 'Une cage et ses groupes croisés', caption: 'La cage est encadrée ; sa ligne et son bloc apportent des contraintes supplémentaires.', text: 'Un total correct ne suffit pas. Chaque valeur doit aussi respecter sa ligne, sa colonne et son bloc. Sur une grille 9×9, toute ligne, colonne ou tout bloc complet totalise 45. Quand des cages occupent presque tout un de ces groupes, soustraire leurs totaux révèle parfois le reste.', tip: 'N’utilisez le total 45 que pour une unité complète 1–9. Une cage partielle peut la dépasser.' },
        ],
        facts: [
            { value: '45', label: 'Le total de 1 à 9', detail: 'Utile quand des cages partagent une ligne, une colonne ou un bloc complet.' },
            { value: '3', label: 'Plus petit total à deux cases', detail: 'Avec des chiffres distincts, la paire est 1 et 2.' },
            { value: '17', label: 'Plus grand total à deux cases', detail: 'Sur une grille 9×9, la paire est 8 et 9.' },
        ],
        faqs: [
            { question: 'Un chiffre peut-il se répéter dans une cage de Sudoku Killer ?', answer: 'Non. Même si la somme restait correcte, les chiffres d’une même cage doivent être distincts. Les règles de ligne, de colonne et de bloc s’appliquent toujours.' },
            { question: 'Le total de la cage compte-t-il comme un chiffre de la grille ?', answer: 'Non. Le petit total est un indice pour tout le groupe encadré. Vous inscrivez toujours un chiffre normal dans chacune de ses cases.' },
            { question: 'Pourquoi ce Sudoku Killer contient-il des indices de départ ?', answer: 'Sudokuzz associe les cages à des chiffres fixes. Ces indices aident à découvrir la variante, tandis que les règles de total et de non-répétition restent actives.' },
        ],
    },
    diagonal: {
        name: 'Diagonale',
        title: 'Jouer au Sudoku diagonal : les règles du Sudoku X',
        description: 'Jouez au Sudoku diagonal et découvrez le Sudoku X avec des grilles surlignées. Comprenez les deux diagonales, la case centrale, les règles classiques et des conseils.',
        intro: 'Le Sudoku diagonal, aussi appelé Sudoku X, ajoute deux règles au puzzle classique. Les deux diagonales qui relient les coins doivent contenir la série complète de symboles sans répétition. Le X surligné vous offre deux groupes supplémentaires lorsque lignes, colonnes et blocs ne suffisent plus.',
        rule: 'Chaque ligne, chaque colonne, chaque bloc et chacune des deux diagonales principales contient 1 à 9 une seule fois.',
        lessons: [
            { title: 'Suivez la première diagonale', mode: 'diagonal', legend: 'Du coin haut gauche au coin bas droit', caption: 'La diagonale principale va du coin supérieur gauche au coin inférieur droit.', text: 'Suivez les cases surlignées d’un coin au coin opposé. Sur une grille 9×9, ces neuf cases doivent contenir 1 à 9 exactement une fois. Un chiffre déjà présent sur cette ligne ne peut plus y apparaître, même si les cases appartiennent à des blocs différents.', tip: 'Seule la diagonale complète d’un coin à l’autre est un groupe supplémentaire, pas chaque ligne oblique.' },
            { title: 'Vérifiez l’autre branche du X', mode: 'anti-diagonal', legend: 'Du coin haut droit au coin bas gauche', caption: 'La seconde diagonale est un groupe distinct avec sa propre série 1–9.', text: 'L’autre diagonale va du coin supérieur droit au coin inférieur gauche. Traitez-la comme un groupe à part entière, et non comme la moitié d’une région de dix-huit cases. Un même chiffre peut apparaître une fois sur chaque diagonale, à condition de respecter les règles habituelles du Sudoku.', tip: 'Pour une case donnée, ne vérifiez que la ou les diagonales qui la traversent réellement.' },
            { title: 'Utilisez le centre comme point de rencontre', mode: 'diagonal-peers', legend: 'Le centre appartient aux deux', caption: 'La case centrale claire est partagée par les deux diagonales de cette grille 9×9.', text: 'Sur une grille de taille impaire comme 9×9, les deux diagonales principales se croisent au centre. Cette case doit satisfaire sa ligne, sa colonne, son bloc et les deux diagonales. Éliminer des candidats dans ces cinq groupes y débloque souvent la suite. Les autres cases diagonales n’appartiennent en général qu’à une branche du X.', tip: 'Les grilles de taille paire n’ont pas de case centrale commune aux deux diagonales.' },
        ],
        facts: [
            { value: '2', label: 'Groupes supplémentaires', detail: 'Deux diagonales qui partagent une case centrale.' },
            { value: '9', label: 'Cases par diagonale', detail: 'Sur une grille de 9×9.' },
            { value: '1', label: 'Case commune', detail: 'Sur les grilles impaires, le centre appartient aux deux diagonales.' },
        ],
        faqs: [
            { question: 'Le Sudoku diagonal est-il plus difficile que le classique ?', answer: 'Il garde la même structure de base mais ajoute deux groupes. Ces contraintes peuvent faciliter la résolution, car davantage de candidats sont éliminés.' },
            { question: 'Les règles des diagonales concernent-elles toutes les lignes obliques ?', answer: 'Non. Seules les deux diagonales continues d’un coin à l’autre sont des groupes supplémentaires.' },
            { question: 'Peut-on jouer au Sudoku X dans toutes les tailles de grille ?', answer: 'Sudokuzz propose le Sudoku diagonal en 4×4, 6×6, 9×9 et 16×16. Les tailles paires n’ont pas de case centrale commune.' },
        ],
    },
    alphabet: {
        name: 'Lettres',
        title: 'Jouer au Sudoku des lettres : règles et exemples',
        description: 'Découvrez le Sudoku des lettres avec des lignes, colonnes et blocs surlignés. Jouez au Sudoku A–I en ligne et explorez les jeux de symboles, conseils et questions fréquentes.',
        intro: 'Le Sudoku des lettres remplace les chiffres par des lettres tout en gardant la même logique de placement. Sur une grille 9×9, utilisez A à I pour que chaque ligne, chaque colonne et chaque bloc 3×3 contienne chaque lettre une seule fois. Aucun mot à écrire : les lettres sont des symboles, comme les chiffres du Sudoku classique.',
        rule: 'Chaque lettre autorisée apparaît une fois par ligne, colonne et bloc. Ni calcul ni orthographe ne sont nécessaires.',
        lessons: [
            { title: 'Complétez une ligne de lettres', mode: 'letters-row', legend: 'A à I sur la ligne', caption: 'La première ligne utilise A à I une seule fois. La case claire complète la série avec E.', text: 'Comparez les lettres d’une ligne avec la série complète affichée sur le clavier. Sur une grille 9×9, la série est A, B, C, D, E, F, G, H et I. S’il ne manque qu’une lettre, elle est imposée. La ligne surlignée montre un exemple terminé.', tip: 'Considérez les lettres comme neuf jetons différents : ils n’ont pas à former un mot.' },
            { title: 'Vérifiez la série verticale', mode: 'letters-column', legend: 'Une lettre de chaque, verticalement', caption: 'La colonne bleue contient A à I sans répétition. Sa case claire est I.', text: 'Avant d’écrire une lettre, regardez toute la colonne. Une lettre absente de la ligne peut déjà figurer dans la colonne, ce qui l’exclut pour cette case. Combiner les vérifications horizontales et verticales évite les erreurs de débutant les plus fréquentes.', tip: 'Utilisez le clavier de lettres à l’écran ou tapez directement la lettre au clavier.' },
            { title: 'Complétez le bloc, pas un mot caché', mode: 'letters-box', legend: 'Un bloc de lettres complet', caption: 'Le bloc 3×3 encadré a besoin des neuf lettres, comme un bloc de chiffres.', text: 'Chaque bloc à bordure épaisse a besoin d’un exemplaire de chaque lettre autorisée. Appuyez-vous sur les lettres déjà présentes, puis vérifiez la ligne et la colonne de la case vide. Les autres tailles changent la série : A à D en 4×4, A à F en 6×6 et A à P en 16×16.', tip: 'Sur les grandes grilles de lettres, H et N sont aussi des touches de saisie. Utilisez les boutons pour les indices et les notes.' },
        ],
        facts: [
            { value: 'A à I', label: 'La série en 9×9', detail: 'Neuf lettres remplacent neuf chiffres.' },
            { value: '0', label: 'Mots à écrire', detail: 'Le Sudoku des lettres est un puzzle de placement, pas une chasse aux mots.' },
            { value: 'A à P', label: 'La série en 16×16', detail: 'Les grandes grilles demandent seize lettres distinctes.' },
        ],
        faqs: [
            { question: 'Le Sudoku des lettres est-il différent du Sudoku avec des chiffres ?', answer: 'Seuls les symboles changent : les règles de ligne, de colonne et de bloc restent identiques. En remplaçant chaque lettre de façon cohérente par un chiffre, on obtient un puzzle de placement équivalent.' },
            { question: 'Les lettres doivent-elles former un mot ?', answer: 'Non. Le but est d’utiliser chaque lettre autorisée une fois par ligne, colonne et bloc. L’ordre alphabétique et le sens des mots n’ajoutent aucune règle.' },
            { question: 'Quelles lettres utilise-t-on sur une petite grille ?', answer: 'Une grille 4×4 utilise A à D, une grille 6×6 A à F. En 9×9, ce sont A à I, et en 16×16 A à P.' },
        ],
    },
    windoku: {
        name: 'Windoku',
        title: 'Jouer au Windoku : règles du Sudoku fenêtre',
        description: 'Découvrez le Windoku avec ses fenêtres surlignées, lignes, colonnes et blocs. Jouez au Sudoku fenêtre en ligne et comprenez ses groupes supplémentaires grâce à des exemples.',
        intro: 'Le Windoku ajoute des fenêtres ombrées à une grille de Sudoku classique. Sur la grille standard 9×9, quatre fenêtres 3×3 supplémentaires doivent chacune contenir les chiffres 1 à 9 une seule fois. Ces régions sont décalées par rapport aux blocs habituels : une même case peut donc relier plusieurs ensembles de contraintes.',
        rule: 'Gardez les règles de ligne, de colonne et de bloc, et placez 1 à 9 une fois dans chaque fenêtre 3×3 surlignée.',
        lessons: [
            { title: 'Repérez les quatre fenêtres supplémentaires', mode: 'windows', legend: 'Quatre groupes 3×3 en plus', caption: 'Les quatre fenêtres surlignées se situent entre les limites des blocs habituels.', text: 'Les fenêtres ombrées sont de vrais groupes, pas une décoration. Sur une grille 9×9, elles occupent les lignes 2 à 4 et 6 à 8, associées aux colonnes 2 à 4 et 6 à 8. Chaque fenêtre doit contenir la série complète 1–9. Gardez ces régions décalées distinctes des neuf blocs classiques.', tip: 'Un bloc normal suit les traits épais de la grille ; une fenêtre suit sa zone surlignée.' },
            { title: 'Résolvez une fenêtre à la fois', mode: 'window', legend: 'La fenêtre en haut à gauche', caption: 'Cette fenêtre contient neuf chiffres différents. Analysez-la comme une unité.', text: 'Choisissez une fenêtre comportant plusieurs valeurs connues. Déterminez les chiffres manquants, puis vérifiez les positions possibles dans la fenêtre. Chaque candidat doit aussi respecter la ligne, la colonne et le bloc de la case. Un chiffre peut apparaître une fois dans chacune des quatre fenêtres, comme dans chaque bloc.', tip: 'Ne traitez pas toutes les cases surlignées comme un seul grand groupe. Chaque fenêtre a sa propre règle de non-répétition.' },
            { title: 'Servez-vous du chevauchement pour éliminer', mode: 'window-peers', legend: 'Une fenêtre et ses voisines', caption: 'La case claire appartient à la fenêtre bleue et aux groupes de Sudoku qui la croisent.', text: 'Une case de fenêtre appartient à une ligne, une colonne, un bloc standard et une fenêtre supplémentaire. Vérifiez les quatre avant d’écrire un chiffre. Si un chiffre n’a qu’une position possible dans une fenêtre, cette case est imposée, même si sa ligne ou son bloc garde plusieurs cases vides.', tip: 'Alternez entre blocs et fenêtres quand un type de groupe cesse de donner de nouvelles informations.' },
        ],
        facts: [
            { value: '4', label: 'Fenêtres supplémentaires en 9×9', detail: 'Chaque fenêtre ajoute un groupe à symboles tous différents.' },
            { value: '36', label: 'Cases de fenêtres en 9×9', detail: 'Quatre fenêtres distinctes de neuf cases chacune.' },
            { value: '31', label: 'Groupes au total en 9×9', detail: 'Les 27 groupes habituels du Sudoku plus quatre fenêtres.' },
        ],
        faqs: [
            { question: 'Les fenêtres ombrées du Windoku sont-elles les mêmes que les blocs ?', answer: 'Non. Les blocs habituels suivent les traits plus épais. Les fenêtres du Windoku sont des régions décalées supplémentaires qui traversent certaines de ces limites.' },
            { question: 'Un même chiffre peut-il apparaître dans deux fenêtres ?', answer: 'Oui, à condition que ses placements respectent toutes les autres contraintes du Sudoku. Chaque fenêtre doit contenir 1 à 9 une fois ; les quatre fenêtres sont des groupes séparés.' },
            { question: 'En quoi la grille Windoku 16×16 est-elle différente ?', answer: 'Sudokuzz utilise des blocs standard 4×4 et neuf fenêtres 4×4 surlignées pour sa grille Windoku 16×16. Chaque ligne, colonne, bloc et fenêtre a besoin des seize symboles une fois.' },
        ],
    },
    samurai: {
        name: 'Samouraï',
        title: 'Jouer au Sudoku Samouraï : règles des cinq grilles',
        description: 'Découvrez le Sudoku Samouraï avec des plateaux à cinq grilles illustrés et des chevauchements surlignés. Comprenez les cases partagées, les règles locales et les conseils.',
        intro: 'Le Sudoku Samouraï réunit cinq grilles 9×9 en un seul puzzle : quatre grilles dans les coins et une grille centrale. Un bloc 3×3 de chaque grille de coin chevauche un bloc du centre. Ces cases partagées portent la même valeur dans les deux grilles, ce qui permet à une déduction d’aider à résoudre une autre partie du puzzle.',
        rule: 'Résolvez les cinq grilles avec les règles du Sudoku classique. Chaque case de chevauchement est une seule valeur partagée, pas deux cases indépendantes.',
        lessons: [
            { title: 'Comprenez l’assemblage des cinq grilles', mode: 'samurai-layout', legend: 'Quatre coins et un centre', caption: 'La grille centrale relie quatre grilles de coin grâce à des blocs 3×3 partagés.', text: 'Voyez le plateau comme cinq Sudokus familiers reliés par leurs coins. Chaque grille 9×9 a ses propres lignes, colonnes et blocs. Les espaces vides entre les grilles ne sont pas jouables. Aucune règle 1–9 ne s’applique sur toute la largeur du plateau assemblé.', tip: 'Repérez les limites d’une grille 9×9 avant de vérifier une ligne ou une colonne.' },
            { title: 'Traitez les chevauchements comme un espace partagé', mode: 'samurai-overlap', legend: 'Quatre blocs partagés', caption: 'Les blocs violets appartiennent à deux grilles. La case claire est une valeur partagée.', text: 'Chaque chevauchement surligné est un bloc 3×3 complet utilisé à la fois par une grille de coin et par le centre. Un chiffre placé là doit respecter les lignes et colonnes concernées des deux grilles. Dans le plateau jouable ci-dessus, modifier une de ces cases met automatiquement à jour la position correspondante.', tip: 'Un chiffre imposé par une grille élimine immédiatement des candidats dans l’autre.' },
            { title: 'Résolvez localement, puis transmettez', mode: 'samurai-local', legend: 'Une grille à la fois', caption: 'À l’intérieur de chacune des cinq grilles, les règles habituelles du 9×9 s’appliquent.', text: 'Commencez par une ligne, une colonne ou un bloc presque complet dans la grille qui offre le coup le plus clair. Dès qu’une case partagée est résolue, cherchez de nouvelles déductions dans la grille voisine. Répétez entre les coins et le centre jusqu’à ce que les cinq grilles soient complètes.', tip: 'Utilisez Tab pour passer d’une grille à l’autre, ou cliquez directement sur la partie du plateau Samouraï à travailler.' },
        ],
        facts: [
            { value: '5', label: 'Grilles de Sudoku reliées', detail: 'Quatre grilles de coin entourent une grille centrale.' },
            { value: '4', label: 'Blocs 3×3 partagés', detail: 'Chaque grille de coin chevauche le centre une fois.' },
            { value: '369', label: 'Cases jouables distinctes', detail: 'Cinq fois 81 cases, moins quatre blocs partagés de neuf cases.' },
        ],
        faqs: [
            { question: 'Combien de cases compte un Sudoku Samouraï ?', answer: 'Un puzzle Samouraï standard de cinq grilles a 369 cases jouables distinctes. Les cinq grilles 9×9 totalisent 405 positions, mais quatre blocs 3×3 chevauchants ne comptent qu’une fois.' },
            { question: 'Une ligne complète du grand plateau doit-elle contenir 1 à 9 ?', answer: 'Non. Les contraintes de ligne et de colonne s’appliquent à l’intérieur de chaque grille 9×9. La disposition multi-grilles n’est pas un seul immense Sudoku classique.' },
            { question: 'Peut-on résoudre les cinq grilles séparément ?', answer: 'Chaque grille suit les règles du Sudoku classique, mais les valeurs partagées doivent concorder. Utilisez les déductions des blocs communs pour transférer l’information entre les grilles.' },
        ],
    },
};
