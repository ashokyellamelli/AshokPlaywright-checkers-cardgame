import { test, expect, request } from '@playwright/test';

test('Automate blackjack card game between two players', async ({ request }) => {
  // Step 1: Confirm site is up
  const statusRes = await request.get('https://deckofcardsapi.com/');
  expect(statusRes.status()).toBe(200);

  // Step 2–3: Get a new deck and shuffle it
  const deckRes = await request.get('https://deckofcardsapi.com/api/deck/new/shuffle/?deck_count=1');
  const { deck_id } = await deckRes.json();

  // Step 4-5: Draw 6 cards (3 for each player)
  const drawRes = await request.get(`https://deckofcardsapi.com/api/deck/${deck_id}/draw/?count=6`);
  const { cards } = await drawRes.json();

  const player1 = cards.slice(0, 3);
  const player2 = cards.slice(3, 6);

  // Step 6: Check whether either has blackjack
  const hasBlackjack = (hand: any[]) => {
    const values = hand.map(card => card.value);
    const faceTo10 = ['KING', 'QUEEN', 'JACK'];
    const hasAce = values.includes('ACE');
    const has10 = values.includes('10') || values.some(v => faceTo10.includes(v));
    return hasAce && has10;
  };

  // Step 7: If either has, log result
  if (hasBlackjack(player1)) {
    console.log('Player 1 has blackjack:', player1.map((c: { code: any; }) => c.code).join(', '));
  } else if (hasBlackjack(player2)) {
    console.log('Player 2 has blackjack:', player2.map((c: { code: any; }) => c.code).join(', '));
  } else {
    console.log('No player has blackjack.');
  }
});