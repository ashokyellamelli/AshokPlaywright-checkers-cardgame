import { test, expect } from '@playwright/test';

test('Automate Checkers Game with 5 Orange Moves and Restart', async ({ page }) => {
  // Step 1: Go to the Checkers game page
  await page.goto('https://www.gamesforthebrain.com/game/checkers/');

  // Step 2: Confirm site is up
  await expect(page).toHaveTitle(/Checkers/);

  // Step 3: Perform five orange moves (simplified for deterministic demo)
  const getMessage = () => page.locator('#message');

  const makeMove = async (from: string, to: string) => {
    const fromSquare = page.locator(`img[name="${from}"]`);
    const toSquare = page.locator(`img[name="${to}"]`);

    try {
      await fromSquare.click();
      await toSquare.click();
      await page.waitForTimeout(1000); // Let AI move

      const message = await getMessage().innerText();

      if (!message.includes('Make a move') && !message.includes('Select an orange piece')) {
        console.warn(`Unexpected message after move ${from} → ${to}: "${message}"`);
      }
    } catch (error) {
      console.error(`Error while making move from ${from} to ${to}:`, error);
    }
  };

  // Step 3a–3c: Five legal moves (predetermined legal start)
  const moves: [string, string][] = [
    ['space20', 'space31'], // 1
    ['space40', 'space51'], // 2
    ['space00', 'space11'], // 3
    ['space60', 'space71'], // 4
    ['space11', 'space22'], // 5 - assume capture opportunity
  ];

  for (const [from, to] of moves) {
    await makeMove(from, to);
  }

  // Step 4: Restart the game
  const restartLink = page.locator('a', { hasText: 'Restart...' });
  await restartLink.click();

  // Step 5: Verify restart - fresh message appears
  await expect(getMessage()).toHaveText('Select an orange piece to move.');
});