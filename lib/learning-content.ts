import type { Category } from '@/components/Hero';

export type DiagramMode = 'row' | 'column' | 'box' | 'cage' | 'cage-combinations' | 'cage-peers' | 'diagonal' | 'anti-diagonal' | 'diagonal-peers' | 'letters-row' | 'letters-column' | 'letters-box' | 'windows' | 'window' | 'window-peers' | 'samurai-layout' | 'samurai-overlap' | 'samurai-local';
export type Lesson = { title: string; text: string; tip: string; mode: DiagramMode; caption: string; legend: string };
export type LearningContent = {
    name: string; title: string; description: string; intro: string;
    rule: string; lessons: Lesson[]; facts: { value: string; label: string; detail: string }[];
    faqs: { question: string; answer: string }[];
};

export const LEARNING_CONTENT: Record<Category, LearningContent> = {
    classic: {
        name: 'Classic', title: 'How to Play Classic Sudoku: Rules & Illustrated Guide',
        description: 'Play Classic Sudoku online and learn how to solve it. See highlighted rows, columns, and boxes, beginner tips, Sudoku facts, and answers to common questions.',
        intro: 'A quiet challenge with one clear goal: complete the grid using logic. In a standard 9×9 Sudoku, every row, column, and 3×3 box must contain the numbers 1–9 exactly once. Start with the clues already on the board, then use what is missing to find your next move.',
        rule: 'One of each number in every row, column, and box. Given clues stay fixed.',
        lessons: [
            { title: 'Read across a row', mode: 'row', legend: 'One complete row', caption: 'The green row contains 1–9. The bright cell completes it with 5.', text: 'Start with a row that is nearly complete. List the digits it already contains and compare them with 1–9. If only one digit is missing, that digit belongs in the empty cell. The example highlights the entire first row so you can follow it from left to right.', tip: 'Here, 1, 2, 3, 4, 6, 7, 8, and 9 leave just one possibility: 5.' },
            { title: 'Look down the column', mode: 'column', legend: 'One complete column', caption: 'Follow the highlighted column vertically. Its missing number is 9.', text: 'The same rule works from top to bottom. A digit cannot repeat anywhere in a column, even when the cells are in different boxes. Before placing a number, check its full column as well as its row. A number that fits one direction may be ruled out by the other.', tip: 'Scan all nine cells, not just the three cells inside the current box.' },
            { title: 'Bring the 3×3 box into the picture', mode: 'box', legend: 'One 3×3 box', caption: 'The center box is one group of nine cells. Each digit appears once.', text: 'Thicker lines divide a 9×9 board into nine 3×3 boxes. Every box also needs a complete set of 1–9. Combine the box rule with the row and column rules: the correct value for a cell must satisfy all three groups at the same time.', tip: 'Use Notes to record candidates when more than one number still fits.' },
        ],
        facts: [
            { value: '81', label: 'Cells in a standard grid', detail: 'Nine rows multiplied by nine columns.' },
            { value: '27', label: 'Groups to check', detail: 'Nine rows, nine columns, and nine boxes.' },
            { value: '45', label: 'Sum of a complete unit', detail: 'The digits 1 through 9 add up to 45.' },
        ],
        faqs: [
            { question: 'Do I need mathematics to solve Classic Sudoku?', answer: 'No arithmetic is required for Classic Sudoku. The digits are symbols, and the puzzle is solved by checking where each symbol can appear without repeating.' },
            { question: 'What is the best first move for a beginner?', answer: 'Look for a row, column, or box with only one empty cell. If none exists, choose a nearly complete group and use the intersecting rows and columns to eliminate candidates.' },
            { question: 'Can I play smaller or larger Sudoku grids?', answer: 'Yes. Classic Sudoku on Sudokuzz supports 4×4, 6×6, 9×9, 12×12, and 16×16 boards. The symbol set and rectangular box dimensions change with the selected size.' },
        ],
    },
    killer: {
        name: 'Killer', title: 'How to Play Killer Sudoku: Cage Rules & Solving Tips',
        description: 'Learn Killer Sudoku with illustrated cage sums, highlighted cells, and row and box examples. Play online and discover combinations, rules, tips, and useful facts.',
        intro: 'Killer Sudoku combines the familiar row, column, and box rules with small groups of cells called cages. Each cage has a target sum. Its entries must add up to that total without repeating a digit inside the cage. Use both placement logic and simple addition to narrow the possibilities.',
        rule: 'Follow Classic Sudoku rules, match every cage sum, and never repeat a digit within a cage.',
        lessons: [
            { title: 'Read the small number in a cage', mode: 'cage', legend: 'A two-cell cage', caption: 'The outlined cells form a cage with a total of 3: 1 + 2.', text: 'A dashed outline marks the cells that belong to one cage. The small number in its first cell is the target total, not an entry for that cell. In this example, two cells add up to 3, so they must contain 1 and 2. Their order still depends on the rest of the board.', tip: 'A cage can cross a box boundary. Follow its outline rather than the thicker box lines.' },
            { title: 'Find combinations before positions', mode: 'cage-combinations', legend: 'A cage totaling 10', caption: 'This two-cell cage totals 10. The shown placement is 9 + 1.', text: 'For a two-cell cage totaling 10, the possible unordered pairs are 1 and 9, 2 and 8, 3 and 7, or 4 and 6. The pair 5 and 5 is not allowed because a digit cannot repeat in a cage. Check the crossing rows and columns to decide which pair can actually fit.', tip: 'Keep the possible combinations separate from the question of which cell gets which digit.' },
            { title: 'Connect cages with the Sudoku rules', mode: 'cage-peers', legend: 'Cage and intersecting groups', caption: 'The cage is outlined; its intersecting row and box provide extra constraints.', text: 'A correct sum alone is not enough. Every cage entry must also fit its row, column, and box. On a 9×9 board, any complete row, column, or box totals 45. When cages cover most of one of these groups, subtracting their sums can sometimes reveal what remains.', tip: 'Use the 45 total only for a complete 1–9 unit. A partial cage may extend outside that unit.' },
        ],
        facts: [
            { value: '45', label: 'The 1–9 total', detail: 'Useful when cages partition a complete row, column, or box.' },
            { value: '3', label: 'Smallest two-cell sum', detail: 'With distinct positive digits, the pair is 1 and 2.' },
            { value: '17', label: 'Largest two-cell sum', detail: 'On a 9×9 board, the pair must be 8 and 9.' },
        ],
        faqs: [
            { question: 'Can a digit repeat inside a Killer Sudoku cage?', answer: 'No. Even if repeating a digit would produce the right sum, the digits in a single cage must be distinct. Row, column, and box rules still apply.' },
            { question: 'Does the cage sum count as a number in the grid?', answer: 'No. The small cage total is a clue for the whole outlined group. You still enter one regular digit in each of its cells.' },
            { question: 'Why does this Killer Sudoku include given digits?', answer: 'Sudokuzz uses cages together with fixed starting digits. These clues help you learn the variant while the cage-sum and no-repeat rules remain in effect.' },
        ],
    },
    diagonal: {
        name: 'Diagonal', title: 'How to Play Diagonal Sudoku: Sudoku X Rules Explained',
        description: 'Play Diagonal Sudoku and learn Sudoku X with highlighted diagonal boards. Understand both diagonals, their center cell, classic rules, and beginner solving tips.',
        intro: 'Diagonal Sudoku, also called Sudoku X, adds two extra rules to the classic puzzle. Both corner-to-corner diagonals must contain the complete symbol set without repeats. The highlighted X gives you two more groups to use when rows, columns, and boxes are not enough.',
        rule: 'Every row, column, box, and each of the two main diagonals must contain 1–9 once.',
        lessons: [
            { title: 'Follow the first diagonal', mode: 'diagonal', legend: 'Top-left to bottom-right', caption: 'The main diagonal runs from the top-left corner to the bottom-right.', text: 'Trace the highlighted cells from one corner to the opposite corner. On a 9×9 board, these nine cells must contain 1–9 exactly once. A digit already present on this line cannot appear again anywhere along it, even when the cells are in different boxes.', tip: 'Only the full corner-to-corner diagonal is an extra group, not every slanted line.' },
            { title: 'Check the other arm of the X', mode: 'anti-diagonal', legend: 'Top-right to bottom-left', caption: 'The second diagonal is a separate group with its own complete set of 1–9.', text: 'The opposite diagonal runs from the top-right corner to the bottom-left. Treat it as its own group, not as part of one combined 18-cell region. The same digit can appear once on each diagonal, provided its placements also satisfy the normal Sudoku rules.', tip: 'When considering a cell, check only the extra diagonal or diagonals that actually pass through it.' },
            { title: 'Use the center as a meeting point', mode: 'diagonal-peers', legend: 'The center belongs to both', caption: 'The bright center cell is shared by both diagonals on this 9×9 board.', text: 'On an odd-sized board such as 9×9, both main diagonals meet in the center cell. This cell must satisfy its row, column, box, and both diagonals. Eliminating candidates from all five groups can make the center especially useful. Other diagonal cells usually belong to only one arm of the X.', tip: 'Even-sized boards have no single center cell shared by both diagonals.' },
        ],
        facts: [
            { value: '+2', label: 'Extra all-different groups', detail: 'One for each corner-to-corner diagonal.' },
            { value: '17', label: 'Distinct diagonal cells', detail: 'On a 9×9 board, the two diagonals share the center.' },
            { value: 'X', label: 'Another familiar name', detail: 'Sudoku X refers to the shape of the two extra diagonals.' },
        ],
        faqs: [
            { question: 'Do all diagonal lines need different numbers?', answer: 'No. Only the two main diagonals running from corner to opposite corner are extra groups. Other slanted lines have no special no-repeat rule.' },
            { question: 'Do normal Sudoku rules still apply in Sudoku X?', answer: 'Yes. Each row, column, and box must still contain the full symbol set without repeats. The diagonal constraints are additional rules, not replacements.' },
            { question: 'Is Diagonal Sudoku always harder than Classic Sudoku?', answer: 'Not necessarily. The extra constraints can rule out candidates and create useful deductions. Difficulty depends on the starting clues and the reasoning needed to complete the particular puzzle.' },
        ],
    },
    alphabet: {
        name: 'Alphabet', title: 'How to Play Alphabet Sudoku (Wordoku): Letter Sudoku Rules',
        description: 'Learn Alphabet Sudoku with highlighted letter rows, columns, and boxes. Play A–I Sudoku online and explore symbol sets, beginner tips, and common questions.',
        intro: 'Alphabet Sudoku replaces numbers with letters while keeping the same placement logic. On a 9×9 board, use A–I so that each row, column, and 3×3 box contains every letter exactly once. You do not need to spell words: letters act as symbols, just as digits do in Classic Sudoku.',
        rule: 'Place every allowed letter once in each row, column, and box. No spelling or arithmetic is required.',
        lessons: [
            { title: 'Complete a row of letters', mode: 'letters-row', legend: 'A–I across the row', caption: 'The first row uses A–I exactly once. The bright cell completes the set with E.', text: 'Compare the letters in a row with the full symbol set displayed on the keypad. On a 9×9 board the set is A, B, C, D, E, F, G, H, and I. If a row has all but one of these letters, the missing letter is forced. The highlighted row shows a completed example.', tip: 'Think of letters as nine different tokens. Their positions do not need to form a word.' },
            { title: 'Check the vertical letter set', mode: 'letters-column', legend: 'One of each letter vertically', caption: 'The green column contains A–I without repeats. Its bright cell is I.', text: 'Before entering a letter, look down the entire column. A letter that is missing from the row may already appear in its column, which rules it out for that cell. Combining horizontal and vertical checks prevents the most common beginner mistakes.', tip: 'Use the on-screen letter keypad or type the letter directly on your keyboard.' },
            { title: 'Finish the box, not a hidden word', mode: 'letters-box', legend: 'A complete letter box', caption: 'The outlined 3×3 box needs all nine letters, just like a number Sudoku box.', text: 'Each thick-bordered box needs one copy of every allowed letter. Use the letters already present in that box, then check the crossing row and column of an empty cell. On other board sizes the symbol set changes: A–D for 4×4, A–F for 6×6, and A–P for 16×16.', tip: 'On larger alphabet boards, H and N are letter inputs. Use the toolbar buttons for hints and notes.' },
        ],
        facts: [
            { value: 'A–I', label: 'The 9×9 symbol set', detail: 'Nine letters stand in for nine digits.' },
            { value: '0', label: 'Words you need to spell', detail: 'Alphabet Sudoku is a placement puzzle, not a word search.' },
            { value: 'A–P', label: 'The 16×16 symbol set', detail: 'Larger boards need sixteen distinct letters.' },
        ],
        faqs: [
            { question: 'Is Alphabet Sudoku different from number Sudoku?', answer: 'The symbols differ, but the core row, column, and box rules are the same. Replacing every letter consistently with a digit produces an equivalent placement puzzle.' },
            { question: 'Do the letters have to spell a word?', answer: 'No. The goal is to use each allowed letter exactly once in every row, column, and box. Alphabet order and word meaning do not impose extra rules.' },
            { question: 'Which letters are used on a small board?', answer: 'A 4×4 board uses A–D and a 6×6 board uses A–F. A 9×9 board uses A–I, while a 16×16 board uses A–P.' },
        ],
    },
    windoku: {
        name: 'Windoku', title: 'How to Play Windoku (Hyper Sudoku): Window Rules & Examples',
        description: 'Learn Windoku with highlighted window regions, rows, columns, and boxes. Play Window Sudoku online and understand its extra groups with illustrated examples.',
        intro: 'Windoku adds shaded window regions to a Classic Sudoku board. On the standard 9×9 puzzle, four extra 3×3 windows each need the digits 1–9 exactly once. These regions are offset from the normal boxes, so a single cell can connect several different sets of constraints.',
        rule: 'Keep the standard row, column, and box rules, and use 1–9 once in each highlighted 3×3 window.',
        lessons: [
            { title: 'Find the four extra windows', mode: 'windows', legend: 'Four additional 3×3 groups', caption: 'The four highlighted windows sit between the regular box boundaries.', text: 'The shaded windows are extra groups, not decorations. On a 9×9 board they occupy rows 2–4 and 6–8, paired with columns 2–4 and 6–8. Each window must contain a complete set of 1–9. Keep these offset regions separate from the nine regular boxes.', tip: 'A normal box follows thick grid lines; a window follows its highlighted area.' },
            { title: 'Solve one window at a time', mode: 'window', legend: 'The top-left window', caption: 'This single window contains nine different digits. Check it as one unit.', text: 'Choose a window with several known values. Work out which digits are missing, then check the possible positions inside that window. Each candidate must also fit the cell’s row, column, and normal box. A digit can appear once in each of the four different windows, just as it can appear once in different boxes.', tip: 'Do not treat all highlighted cells as one giant group. Each window has its own no-repeat rule.' },
            { title: 'Use the overlap to eliminate candidates', mode: 'window-peers', legend: 'A window and its neighbors', caption: 'The bright cell belongs to the green window and the intersecting Sudoku groups.', text: 'A window cell belongs to a row, a column, a standard box, and an extra window. Check all four before placing a digit. If a digit has only one possible position in a window, that cell is forced even when its row or box still has several empty spaces.', tip: 'Switch between regular boxes and windows when one type of group stops giving new information.' },
        ],
        facts: [
            { value: '4', label: 'Extra windows on 9×9', detail: 'Each window adds one all-different group.' },
            { value: '36', label: 'Window cells on 9×9', detail: 'Four separate windows contain nine cells each.' },
            { value: '31', label: 'Total groups on 9×9', detail: 'The usual 27 Sudoku groups plus four windows.' },
        ],
        faqs: [
            { question: 'Are the shaded Windoku windows the same as regular boxes?', answer: 'No. Regular boxes follow the thicker grid lines. Windoku windows are additional offset regions that cross some of those box boundaries.' },
            { question: 'Can the same number appear in two different windows?', answer: 'Yes, provided its placements obey all the other Sudoku constraints. Each individual window must contain 1–9 once; the four windows are separate groups.' },
            { question: 'How does the 16×16 Windoku board differ?', answer: 'Sudokuzz uses 4×4 standard boxes and nine highlighted 4×4 windows on its 16×16 Windoku board. Every row, column, standard box, and window needs all sixteen symbols once.' },
        ],
    },
    samurai: {
        name: 'Samurai', title: 'How to Play Samurai Sudoku: Five-Grid Rules & Guide',
        description: 'Learn Samurai Sudoku with illustrated five-grid boards and highlighted overlaps. Understand shared cells, local Sudoku rules, solving tips, and grid facts.',
        intro: 'Samurai Sudoku joins five 9×9 grids into one larger puzzle: four corner grids and one central grid. A 3×3 box from each corner grid overlaps a box in the center. These shared cells must have the same values in both grids, allowing one deduction to help solve another part of the puzzle.',
        rule: 'Solve all five grids with Classic Sudoku rules. Every overlapping cell is one shared entry, not two independent cells.',
        lessons: [
            { title: 'See how the five grids fit together', mode: 'samurai-layout', legend: 'Four corners and a center', caption: 'The central grid links four corner grids through shared 3×3 boxes.', text: 'Think of the board as five familiar Sudoku puzzles connected at their corners. Each 9×9 grid has its own rows, columns, and boxes. Blank gaps between the grids are not playable cells. You do not apply a single 1–9 rule across the full width of the combined board.', tip: 'Identify the boundaries of one 9×9 grid before checking a row or column.' },
            { title: 'Treat the overlaps as shared space', mode: 'samurai-overlap', legend: 'Four shared boxes', caption: 'Purple boxes belong to two grids at once. The bright cell is a shared entry.', text: 'Each highlighted overlap is a full 3×3 box used by both a corner grid and the center. A digit placed there must satisfy the relevant rows and columns of both grids. In the playable board above, changing one of these cells updates its matching position automatically.', tip: 'A number forced by one grid can eliminate candidates in the other grid immediately.' },
            { title: 'Solve locally, then pass information along', mode: 'samurai-local', legend: 'One grid at a time', caption: 'Inside any one of the five grids, the ordinary 9×9 Sudoku rules still apply.', text: 'Start with a nearly complete row, column, or box in whichever grid offers the clearest move. Once you solve a shared cell, inspect the neighboring grid for new deductions. Repeat this process between the corner grids and the center until all five are complete.', tip: 'Use Tab to cycle between grids, or click directly on the part of the Samurai board you want to work on.' },
        ],
        facts: [
            { value: '5', label: 'Connected Sudoku grids', detail: 'Four corner grids surround one central grid.' },
            { value: '4', label: 'Shared 3×3 boxes', detail: 'Each corner grid overlaps the center once.' },
            { value: '369', label: 'Distinct playable cells', detail: 'Five times 81 cells, minus four shared boxes of nine.' },
        ],
        faqs: [
            { question: 'How many cells does a Samurai Sudoku have?', answer: 'A standard five-grid Samurai puzzle has 369 distinct playable cells. The five 9×9 grids contain 405 cell positions, but four overlapping 3×3 boxes count only once.' },
            { question: 'Must a full row across the large Samurai board contain 1–9?', answer: 'No. Row and column constraints apply within each individual 9×9 grid. The complete multi-grid layout is not one giant Classic Sudoku grid.' },
            { question: 'Can I solve the five grids independently?', answer: 'Each grid follows Classic Sudoku rules, but overlapping entries must agree. Use deductions from the shared boxes to transfer information between grids rather than treating their shared cells as independent values.' },
        ],
    },
};
