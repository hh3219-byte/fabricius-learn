const museums = [
  {
    name: 'The Met', city: 'New York',
    objects: [
      {
        name: 'Stela of the Steward Mentuwoser',
        date: 'ca. 1944 BCE · Painted limestone',
        description: 'The inscription records how King Senwosret I honored his steward. Look along the top row for the cartouche enclosing the king’s throne name.',
        image: 'https://collectionapi.metmuseum.org/api/collection/v1/iiif/544320/1348422/main-image',
        source: 'https://www.metmuseum.org/art/collection/search/544320'
      },
      {
        name: 'The Temple of Dendur',
        date: 'Completed by 10 CE · Sandstone',
        description: 'On the temple walls, the king makes offerings to deities. Look for the ankh, the sign for life, in the hands of the gods.',
        image: 'https://collectionapi.metmuseum.org/api/collection/v1/iiif/547802/1223802/main-image',
        source: 'https://www.metmuseum.org/art/collection/search/547802'
      }
    ]
  },
  {
    name: 'V&A', city: 'London',
    objects: [
      {
        name: 'Painted funerary panel',
        date: '1st century CE · Painted cartonnage',
        description: 'This painted linen and plaster panel once lay over a mummified body. Find the winged scarab, a symbol of the morning sun and rebirth.',
        image: 'https://framemark.vam.ac.uk/collections/2025PB3880/full/!900,900/0/default.jpg',
        source: 'https://collections.vam.ac.uk/item/O368718/',
        credit: 'Victoria and Albert Museum, London · 2197-1900'
      },
      {
        name: 'Silk sleeve panel from Akhmim',
        date: '6th century CE · Woven silk',
        description: 'Horsemen and a Greek inscription share space on this Egyptian textile. Compare its woven letters with the signs carved into stone in the other collections.',
        image: 'https://framemark.vam.ac.uk/collections/2006AV9088/full/!900,900/0/default.jpg',
        source: 'https://collections.vam.ac.uk/item/O315428/',
        credit: 'Victoria and Albert Museum, London · 303-1887'
      }
    ]
  },
  {
    name: 'Egyptian Museum', city: 'Cairo',
    objects: [
      {
        name: 'Narmer Palette',
        date: 'ca. 3000 BCE · Siltstone',
        description: 'This ceremonial palette bears some of the earliest known hieroglyphs. At the top, find Narmer’s name in the rectangular frame between two bovine heads.',
        image: 'https://egyptianmuseumcairo.eg/wp-content/uploads/2025/03/WhatsApp_Image_2025-03-13_at_11.55.06_775721ef-removebg-preview-1-1.png',
        source: 'https://egyptianmuseumcairo.eg/artefacts/narmer-palette-collection/'
      },
      {
        name: 'Statue of Hetepdief',
        date: 'ca. 2730–2590 BCE · Red granite',
        description: 'This kneeling figure represents a funerary priest. The names of three early Egyptian kings are carved on the back of his shoulder.',
        image: 'https://egyptianmuseumcairo.eg/wp-content/uploads/2021/03/Hetepdjef.jpg',
        source: 'https://egyptianmuseumcairo.eg/artefacts/statue-of-hetepdief-2/'
      }
    ]
  }
];
