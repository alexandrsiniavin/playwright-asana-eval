import { Page, Locator, expect} from "@playwright/test";

export class BoardPage {
    constructor(private page: Page) {}

    projectButtom(name: string): Locator{
        return this.page.getByRole('button', {name: new RegExp(name, 'i')});
    }

    async openProject(name: string){
        await this.projectButtom(name).click();
        // Header H1 matches current project
        await expect(this.page.getByRole('heading', {name, level: 1})).toBeVisible()
    }

    /***
     * Column root is the parent if its <h2> heading ("To do (2)", "In Progress (1)")
     * We match by the visible column name and the go to the column container.
     */
    columnRoot(columnName: string): Locator {
        const h2 = this.page.getByRole('heading', {level: 2, name: new RegExp(`^${columnName}\\b`, 'i')});
        return h2.locator('..');
    }

    /**
     * Returns a locator for the card with givem title *within* a given column.
     * Cards have <h3> with the task title.
    */
   cardInColumn(columnName: string, title: string): Locator {
    const col = this.columnRoot(columnName);
    return col.getByRole('heading', {level: 3, name: title}).locator('..')
   }

   /**
   * Tags live inside the first "flex flex-wrap gap-2" group in the card.
   * We read only those spans to avoid author/date spans further down.
   */
   async readTagsFromCard(card: Locator): Promise<string[]> {
    const tagGroup = card.locator('div.flex.flex-wrap');
    const tags = await tagGroup.first().locator('span').allTextContents();
    return tags.map(t => t.trim()).filter(Boolean);
   }

}