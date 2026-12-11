# Fabricius Learn

Open `dist/index.html` or run `node preview.cjs` and visit <http://127.0.0.1:4173/>. From the lesson menu choose **Read order**, **Translating**, or **Museums**.

## Group design rationale

**Stage 5.** Learners choose a direction across a row and a sequence for the two signs inside its frame. The checker compares the direction with the birds’ facing edge and the sequence with the signs’ vertical positions. Each choice receives its own feedback, so a learner can keep one judgment and revise the other. For example, choosing right to left and water before sun on the right-facing row produces: “Direction matches. The beaks point to the right edge, where this row begins. Recheck the stack. You chose water first, but the sun is above it.” Switching rows reverses the birds while leaving the stack unchanged.

**Stage 6.** Learners choose a meaning for the outlined sign. The checker evaluates only the selected meaning. Choosing Water produces: “Water fits the ripples beside the outlined sign. Look again at the outlined sign with a loop and crossbar.” This response distinguishes recognizing a nearby sign from identifying the target. There is no partial score or evaluation of a written explanation.

**Stage 7.** Choose a museum to explore two inscriptions. Every pair begins with reading direction and ends with a sign in context. Each reveal adds evidence to the photograph already on screen. The activity collects no answer or grade. Back to museums returns focus to the same museum, and reopening it starts with both original photographs.

## Photographs, interpretation and reuse

The six photographs are stored locally. Annotation coordinates refer to the displayed photograph, and the same framing is used on both sides.

| Museum | Reading direction | Sign function |
| --- | --- | --- |
| The Met | [Stela of the Steward Mentuwoser, 12.184](https://www.metmuseum.org/art/collection/search/544320). The date begins at the right of the uppermost line. A right-facing bird gives the starting edge. | [Scarab Inscribed with Hieroglyphs, 20.1.23](https://www.metmuseum.org/art/collection/search/545701). The ankh contributes life to a protective grouping with the djed-pillar and paired wedjat-eyes. |
| Victoria and Albert Museum | [Shabti, C.61-1915](https://collections.vam.ac.uk/item/O5407/). The catalogue describes vertical columns running down the body. The activity isolates the middle visible column below the arms. | [Fragment of a kohl jar, C.408-1917](https://collections.vam.ac.uk/item/O340477/). The cartouche encloses royal-name signs. The catalogue identifies Amenhotep III and one of his wives, with the wife's identity uncertain. |
| Egyptian Museum, Cairo | [Tetisheri Stela, CG 34002](https://egyptianmuseumcairo.eg/artefacts/stela-of-the-king-ahmose/). The selected line is the first horizontal line beneath the mirrored offering scene. Its bird faces right. | [Narmer Palette](https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/). The catfish and chisel write the king's name in its palace-shaped frame. [Amy Calvert's object analysis](https://smarthistory.org/palette-of-king-narmer/) identifies both signs. |

- **The Met.** The [stela photograph](https://images.metmuseum.org/CRDImages/eg/original/DP322064.jpg) and [scarab photograph](https://images.metmuseum.org/CRDImages/eg/web-large/20.1.23_EGDP018792.jpg) are [Open Access under CC0](https://www.metmuseum.org/hubs/open-access). Both are cropped, and the scarab is rotated upright.
- **Victoria and Albert Museum.** © Victoria and Albert Museum, London. The [shabti photograph](https://framemark.vam.ac.uk/collections/2008BR9528/full/!768,768/0/default.jpg) and [jar photograph](https://framemark.vam.ac.uk/collections/2017KN4193/full/!768,768/0/default.jpg) are reproduced for this non-commercial teaching module under [section 3 of the V&A website terms](https://www.vam.ac.uk/info/va-websites-terms-conditions/). Each image file is unchanged at 768 pixels on its longest side. CSS frames the detail and a separate SVG supplies reversible teaching marks. These photographs are not open-licensed. The terms limit non-commercial website use to five years from first publication. Review permission before continued publication after that period, commercial use, or reuse outside those terms.
- **Egyptian Museum.** The [Tetisheri photograph detail](https://commons.wikimedia.org/wiki/File:Stela_of_Ahmose_Honouring_Tetisheri_(Egyptian_Museum_CG_34002)_d2.jpg) is by Paul James Cowie, with an earlier detail by JMCC1, under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). We cropped it further and added overlays. The [Narmer Palette detail](https://commons.wikimedia.org/wiki/File:Narmer_Palette_verso_serekh.png) is marked public domain. Annotations are separate from the photograph.

## Browser checks

With Playwright and Chromium available, run `node tests/learner.cjs`. Set `CHROME_PATH` for a separate Chromium executable, `NODE_PATH` for an external Playwright installation, or `BASE_URL` to test a running preview. The suite checks both row orientations, all partial and complete outcomes, progression, all meaning choices, photo loading, overlay alignment, source destinations, and reversible mouse, keyboard, and emulated-touch interaction.
