import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BOUND_ATTR = 'data-whisper-ready';

function splitTextNodesIntoWords(root: HTMLElement): HTMLElement[] {
  const words: HTMLElement[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const textNodes: Text[] = [];

  let current = walker.nextNode();
  while (current) {
    if (current.nodeType === Node.TEXT_NODE && current.nodeValue && current.nodeValue.trim().length > 0) {
      textNodes.push(current as Text);
    }
    current = walker.nextNode();
  }

  textNodes.forEach((textNode) => {
    const raw = textNode.nodeValue || '';
    const tokens = raw.split(/(\s+)/);
    const frag = document.createDocumentFragment();

    tokens.forEach((token) => {
      if (!token) return;
      if (/^\s+$/.test(token)) {
        frag.appendChild(document.createTextNode(' '));
      } else {
        const span = document.createElement('span');
        span.setAttribute('data-whisper-word', '');
        span.className = 'inline-block will-change-transform';
        span.textContent = token;
        words.push(span);
        frag.appendChild(span);
      }
    });

    textNode.parentNode?.replaceChild(frag, textNode);
  });

  return words;
}

export function initWhisperText(isLangSwitch = false) {
  const prefersReduced =
    window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches === true;
  if (prefersReduced) return;

  const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
  const startX = isRtl ? 14 : -14;

  const headings = Array.from(document.querySelectorAll<HTMLElement>('[data-whisper]'));
  headings.forEach((el) => {
    if (!isLangSwitch && el.getAttribute(BOUND_ATTR) === 'true') return;
    el.setAttribute(BOUND_ATTR, 'true');

    // Avoid duplicating spans if re-running without text replacement
    if (el.querySelector('[data-whisper-word]')) return;

    const words = splitTextNodesIntoWords(el);
    if (words.length === 0) return;

    gsap.killTweensOf(words);
    gsap.set(words, { opacity: 0, x: startX, y: 6 });

    gsap.to(words, {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 0.45,
      ease: 'power2.out',
      stagger: 0.065,
      clearProps: 'willChange',
      scrollTrigger: {
        trigger: el,
        start: 'top 92%',
        toggleActions: 'play none none none',
        once: true,
      },
    });
  });

  if (isLangSwitch) {
    ScrollTrigger.refresh();
  }
}
