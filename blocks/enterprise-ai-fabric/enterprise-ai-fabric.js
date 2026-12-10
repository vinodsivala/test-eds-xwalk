/**
 * Enterprise AI Fabric block
 */

/**
 * Creates an SVG feature icon.
 * @param {string} type Icon type.
 * @returns {SVGElement} SVG icon.
 */
function createFeatureIcon(type) {
  const svgNS = 'http://www.w3.org/2000/svg';

  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', '0 0 48 48');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2.5');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');

  if (type === 'rocket') {
    const paths = [
      'M27 7 C34 5 41 7 41 7 C41 7 43 14 39 22 L25 36 L16 27 Z',
      'M16 27 L10 28 L7 37 L17 34',
      'M25 36 L24 42 L33 39 L34 33',
      'M17 34 C10 35 8 40 8 40',
      'M30 17 A3 3 0 1 0 36 17 A3 3 0 1 0 30 17',
    ];

    paths.forEach((pathData) => {
      const path = document.createElementNS(svgNS, 'path');
      path.setAttribute('d', pathData);
      svg.append(path);
    });
  } else {
    const lines = [
      [24, 24, 24, 7],
      [24, 24, 9, 13],
      [24, 24, 39, 13],
      [24, 24, 9, 35],
      [24, 24, 39, 35],
      [24, 24, 24, 41],
      [9, 13, 9, 35],
      [39, 13, 39, 35],
      [9, 13, 39, 35],
      [39, 13, 9, 35],
    ];

    lines.forEach((coordinates) => {
      const line = document.createElementNS(svgNS, 'line');
      line.setAttribute('x1', coordinates[0]);
      line.setAttribute('y1', coordinates[1]);
      line.setAttribute('x2', coordinates[2]);
      line.setAttribute('y2', coordinates[3]);
      svg.append(line);
    });

    [
      [24, 7],
      [9, 13],
      [39, 13],
      [24, 24],
      [9, 35],
      [39, 35],
      [24, 41],
    ].forEach(([cx, cy]) => {
      const circle = document.createElementNS(svgNS, 'circle');
      circle.setAttribute('cx', cx);
      circle.setAttribute('cy', cy);
      circle.setAttribute('r', '2.5');
      svg.append(circle);
    });
  }

  return svg;
}

/**
 * Highlights AI FABRIC in the heading.
 * @param {Element} heading Heading element.
 */
function highlightHeading(heading) {
  if (!heading) return;

  const text = heading.textContent.trim();
  const match = text.match(/AI\s+FABRIC/i);

  if (!match) return;

  const start = match.index;
  const end = start + match[0].length;

  heading.textContent = '';

  heading.append(document.createTextNode(text.slice(0, start)));

  const highlight = document.createElement('span');
  highlight.className = 'heading-highlight';
  highlight.textContent = text.slice(start, end);

  heading.append(highlight);
  heading.append(document.createTextNode(text.slice(end)));
}

/**
 * Decorates the Enterprise AI Fabric block.
 * @param {Element} block The block element.
 */
export default function decorate(block) {
  // Read authored content before changing the block.
  const picture = block.querySelector('picture');
  const image = picture || block.querySelector('img');

  const heading = block.querySelector('h1, h2, h3');

  const descriptions = Array.from(block.querySelectorAll('p'));

  const cta = block.querySelector('a');

  // Create the main layout.
  const hero = document.createElement('div');
  hero.className = 'enterprise-ai-fabric-container';

  // LEFT CONTENT
  const content = document.createElement('div');
  content.className = 'enterprise-ai-fabric-content';

  // Heading
  if (heading) {
    heading.classList.add('enterprise-ai-fabric-title');
    highlightHeading(heading);
    content.append(heading);
  }

  // Feature descriptions
  const featureList = document.createElement('div');
  featureList.className = 'enterprise-ai-fabric-features';

  descriptions.slice(0, 2).forEach((description, index) => {
    const feature = document.createElement('div');
    feature.className = 'enterprise-ai-feature';

    const iconWrapper = document.createElement('div');
    iconWrapper.className = 'enterprise-ai-feature-icon';

    iconWrapper.append(
      createFeatureIcon(index === 0 ? 'rocket' : 'network'),
    );

    const textWrapper = document.createElement('div');
    textWrapper.className = 'enterprise-ai-feature-text';

    description.classList.add('enterprise-ai-feature-description');
    textWrapper.append(description);

    feature.append(iconWrapper, textWrapper);
    featureList.append(feature);
  });

  content.append(featureList);

  // CTA button
  if (cta) {
    cta.classList.add('enterprise-ai-fabric-button');
    content.append(cta);
  }

  // RIGHT IMAGE
  const visual = document.createElement('div');
  visual.className = 'enterprise-ai-fabric-visual';

  if (image) {
    image.classList.add('enterprise-ai-fabric-image');
    visual.append(image);
  }

  // Final layout
  hero.append(content, visual);

  block.replaceChildren(hero);
}
