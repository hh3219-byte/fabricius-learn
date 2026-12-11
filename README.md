# Fabricius Learn

Open `dist/index.html` or run `node preview.cjs` and visit <http://127.0.0.1:4173/>. From the lesson menu choose **Read order**, **Translating**, or **Museums**.

## Group design rationale

**Stage 5.** Learners choose a direction across a row and a sequence for the two signs inside its frame. The checker compares the direction with the birds’ facing edge and the sequence with the signs’ vertical positions. Each choice receives its own feedback, so a learner can keep one judgment and revise the other. For example, choosing right to left and water before sun on the right-facing row produces: “Direction matches. The beaks point to the right edge, where this row begins. Recheck the stack. You chose water first, but the sun is above it.” Switching rows reverses the birds while leaving the stack unchanged.

**Stage 6.** Learners choose a meaning for the outlined sign. The checker evaluates only the selected meaning. Choosing Water produces: “Water fits the ripples beside the outlined sign. Look again at the outlined sign with a loop and crossbar.” This response distinguishes recognizing a nearby sign from identifying the target. There is no partial score or evaluation of a written explanation.

**Final activity.** Two ungraded photographs ask learners to apply the same skills to carved signs. Revealing the clues adds outlines to the photograph already on screen. Returning to the original removes the evidence marks while retaining the target on the second card. The stable crop lets learners compare their own observation with a specific carving. The second reveal circles the pillar and the paired eyes. The two cards lead directly to the three museum collections. No answer is collected and viewing either side does not award progress.

## Photographs and interpretation

Both locally stored details come from [The Met Open Access collection (CC0)](https://www.metmuseum.org/hubs/open-access). The overlays are part of the interface.

- [Stela of the Steward Mentuwoser, 12.184](https://www.metmuseum.org/art/collection/search/544320). The museum identifies the date at the right end of the uppermost line. The first card marks that starting edge, outlines a bird facing it, and traces the reading direction with a leftward arrow. [Source photograph](https://images.metmuseum.org/CRDImages/eg/original/DP322064.jpg), cropped to the first two lines.
- [Scarab Inscribed with Hieroglyphs, 20.1.23](https://www.metmuseum.org/art/collection/search/545701). The museum identifies the ankh, djed-pillar, and paired wedjat-eyes and describes the protective role of the composition. [Source photograph](https://images.metmuseum.org/CRDImages/eg/web-large/20.1.23_EGDP018792.jpg), cropped and rotated to display the ankhs upright.

## Browser checks

With Playwright and Chromium available, run `node tests/learner.cjs`. Set `CHROME_PATH` for a separate Chromium executable, `NODE_PATH` for an external Playwright installation, or `BASE_URL` to test a running preview. The suite checks both row orientations, all partial and complete outcomes, progression, all meaning choices, photo loading, overlay alignment, source destinations, and reversible mouse, keyboard, and emulated-touch interaction.
