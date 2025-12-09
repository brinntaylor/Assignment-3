document.addEventListener('DOMContentLoaded', () => {
	const button = document.querySelector('.click-button');
	const display = document.querySelector('.diamond-diamond-lucky');
	const counter = document.querySelector('.click-count');
	const after100 = document.querySelector('.after-100');
	const after200 = document.querySelector('.after-200');
	const after300 = document.querySelector('.after-300');

	if (!button || !display) return;

	const emojiPool = ['💎', '🍀', '🍒', '💰', '🎰', '⭐'];
	const TRIPLE_CHANCE = 0.0001; // 0.01%
	const PAIR_DIAMOND_CHANCE = 0.35; // 35% chance to set diamond (may form a pair)
	const CHANGE_CHANCE = 0.8;    // 80%
	let clickCount = 0;
	let clickTotal = 0;
	let shown100 = false;
	let shown200 = false;
	let shown300 = false;

	const randomDifferent = (excludes = []) => {
		const pool = emojiPool.filter(e => !excludes.includes(e));
		return pool[Math.floor(Math.random() * pool.length)] || emojiPool[0];
	};

	button.addEventListener('click', () => {
		const chars = Array.from(display.textContent || '💎💎🍀');
		const targetIndex = clickCount % 3; // 0 -> first, 1 -> second, 2 -> third
		const others = chars.filter((_, i) => i !== targetIndex);
		const current = chars[targetIndex];

		// Only change the targeted emoji; others remain as-is.
		if (Math.random() < TRIPLE_CHANCE && others[0] === others[1]) {
			// Rare 0.01% chance to form a triple without touching other positions.
			chars[targetIndex] = others[0];
		} else if (Math.random() < PAIR_DIAMOND_CHANCE) {
			// 35% aim for a diamond at this slot; avoid accidental triple when other two are diamonds.
			const othersAreDiamond = others.every(o => o === '💎');
			if (othersAreDiamond) {
				chars[targetIndex] = randomDifferent(['💎', ...new Set(others)]);
			} else {
				chars[targetIndex] = '💎';
			}
		} else if (Math.random() < CHANGE_CHANCE) {
			// 80%: change to a different emoji, avoiding current and the other two to reduce triples.
			const excludes = [...new Set([chars[targetIndex], ...others])];
			chars[targetIndex] = randomDifferent(excludes);
		} // else: leave the emoji unchanged

		// Bias against leaving the same emoji so clicks feel responsive.
		if (chars[targetIndex] === current && Math.random() < 0.95) {
			const excludes = [...new Set([current, ...others])];
			chars[targetIndex] = randomDifferent(excludes);
		}

		display.textContent = chars.join('');
		clickTotal += 1;
		if (counter) {
			const milestone = clickTotal % 100 === 0 ? '🎉' : '';
			counter.textContent = `Clicks: ${clickTotal}${milestone}`;
		}
		if (after100 && !shown100 && clickTotal >= 100) {
			after100.hidden = false;
			shown100 = true;
		}
		if (after200 && !shown200 && clickTotal >= 200) {
			after200.hidden = false;
			shown200 = true;
		}
		if (after300 && !shown300 && clickTotal >= 300) {
			after300.hidden = false;
			shown300 = true;
		}
		clickCount = (clickCount + 1) % 3; // cycle 0 -> 1 -> 2 -> repeat
	});
});
