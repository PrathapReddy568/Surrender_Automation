import { Page, Locator } from "@playwright/test";

export class dropdown {

  static async selectFromVirtualDropdown(Page: Page,dropdown: Locator,valueToSelect: string) {
    // Open dropdown
    await dropdown.click();
    const ScrollContainer=Page.locator("//div[@class='rc-virtual-list-holder']").last();
    //Locator for Options
    const options = Page.locator("//div[contains(@class,'ant-select-item ant-select-item-option')]");

    const MAX_SCROLLS = 100;
    let isFound = false;

    for (let i = 0; i < MAX_SCROLLS; i++) {
      const count = await options.count();
      //console.log(count);

      for (let j = 0; j < count; j++) {
        const option = options.nth(j);
        const title = await option.getAttribute("title");
        //console.log(title)
        if (title?.trim() === valueToSelect.trim()) {
          await option.scrollIntoViewIfNeeded();
          await option.click();
          isFound = true;
          break;
        }
      
      }

      if (isFound) break;

      //Scroll down inside dropdown
      await ScrollContainer.evaluate(el=>{el.scrollTop+=200;});
      //await page.keyboard.press('ArrowDown');
      //await page.mouse.wheel(0, 300);
      await Page.waitForTimeout(300);
    
          

    }

    if (!isFound) {
      throw new Error(`Dropdown value "${valueToSelect}" not found`);
    }
  }
}
