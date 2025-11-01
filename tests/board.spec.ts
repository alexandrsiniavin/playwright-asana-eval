import {test, expect} from '../fixtures/auth';
import { BoardPage} from '../pages/board.page';
import scenarios from '../data/scenarios.json';
import { expectTagsEqualUnordered} from '../utils/assertions';

test.describe('Board verification (data-driven)', () => {
    for (const s of scenarios){
        test(`[${s.project}] ${s.column} -> "${s.title}" (tags: ${s.tags.join(', ')})`, async ({page, login}) => {
            await login();

            const board = new BoardPage(page);
            await board.openProject(s.project);

            // Columns is present
            await expect(board.columnRoot(s.column)).toBeVisible();

            // Card exists in that column
            const card = board.cardInColumn(s.column, s.title);
            await expect(card).toBeVisible();

            const actualTags = await board.readTagsFromCard(card);
            expectTagsEqualUnordered(actualTags, s.tags);
        })
    }
})