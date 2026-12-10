export default function decorate(block) {
  const cols = [...block.firstElementChild.children];

  // Existing functionality: identify number of columns
  block.classList.add(`columns-${cols.length}-cols`);

  // Existing functionality: identify image columns
  [...block.children].forEach((row) => {
    [...row.children].forEach((col) => {
      const pic = col.querySelector(':scope > div > picture')
        || col.querySelector('picture');

      if (pic) {
        const picWrapper = pic.closest('div');

        if (picWrapper && picWrapper.children.length === 1) {
          picWrapper.classList.add('columns-img-col');
        }
      }
    });
  });

  // New functionality: detect Enterprise AI Fabric section
  const section = block.closest('.section');

  if (section?.classList.contains('ai-fabric')) {
    // Check whether this Columns block is nested
    const parentColumns = block.parentElement.closest('.columns');

    if (parentColumns) {
      block.classList.add('ai-fabric-feature-columns');
    } else {
      block.classList.add('ai-fabric-main-columns');
    }
  }
}
