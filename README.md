# Fabricius Learn

Open `dist/index.html` or run `node preview.cjs` and visit <http://127.0.0.1:4173/>. From the lesson menu choose **Read order**, **Translating**, or **Museums**.

## Group design rationale

**Stage 5.** Learners choose a direction across a row and a sequence for the two signs inside its frame. The checker compares the direction with the birds’ facing edge and the sequence with the signs’ vertical positions. Each choice receives its own feedback, so a learner can keep one judgment and revise the other. For example, choosing right to left and water before sun on the right-facing row produces: “Direction matches. The beaks point to the right edge, where this row begins. Recheck the stack. You chose water first, but the sun is above it.” Switching rows reverses the birds while leaving the stack unchanged.

**Stage 6.** Learners choose a meaning for the outlined sign. The checker evaluates only the selected meaning. Choosing Water produces: “Water fits the ripples beside the outlined sign. Look again at the outlined sign with a loop and crossbar.” This response distinguishes recognizing a nearby sign from identifying the target. There is no partial score or evaluation of a written explanation.

**Final activity.** Two ungraded photographs ask learners to apply the same skills to carved signs. Revealing the clues adds outlines to the photograph already on screen. Returning to the original removes the evidence marks while retaining the target on the second card. The stable crop lets learners compare their own observation with a specific carving. On the Narmer Palette the second reveal circles the chisel below the catfish. The two cards lead directly to the three museum collections. No answer is collected and viewing either side does not award progress.

## Photographs and interpretation

Both photographs are stored locally. The overlays are part of the interface.

- [Stela of the Steward Mentuwoser, 12.184](https://www.metmuseum.org/art/collection/search/544320). The photograph is from The Met Open Access (CC0). The museum identifies the date at the right end of the uppermost line. The first card marks that starting edge, outlines a bird facing it, and traces the reading direction with a leftward arrow. [Source photograph](https://images.metmuseum.org/CRDImages/eg/original/DP322064.jpg), cropped to the first two lines.
- [Narmer Palette, Egyptian Museum, Cairo](https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/). The catfish and chisel write the royal name inside its palace-shaped frame, as explained by [Egyptologist Amy Calvert at Smarthistory](https://smarthistory.org/palette-of-king-narmer/). The [photographic detail](https://commons.wikimedia.org/wiki/File:Narmer_Palette_verso_serekh.png) is marked public domain. The front outlines the fish and the reveal circles the chisel.

## Browser checks

With Playwright and Chromium available, run `node tests/learner.cjs`. Set `CHROME_PATH` for a separate Chromium executable, `NODE_PATH` for an external Playwright installation, or `BASE_URL` to test a running preview. The suite checks both row orientations, all partial and complete outcomes, progression, all meaning choices, photo loading, overlay alignment, source destinations, and reversible mouse, keyboard, and emulated-touch interaction.
