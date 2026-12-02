export function scrollProgress(position: number, pageHeight: number, viewport: number) {
  const distance = pageHeight - viewport;
  return distance > 0 ? Math.min(1, Math.max(0, position / distance)) : 0;
}

export function sceneProgress(top: number, height: number, viewport: number) {
  return Math.min(1, Math.max(0, (viewport * .75 - top) / Math.max(1, height + viewport * .25)));
}

export function startScrollExperience({sectionIds, onSectionChange}: {
  sectionIds: readonly string[];
  onSectionChange: (id: string) => void;
}) {
  const root = document.documentElement;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = window.matchMedia('(min-width: 941px) and (pointer: fine)');
  const progress = document.getElementById('scroll-progress-fill');
  const topLink = document.getElementById('scroll-top');
  const navbar = document.querySelector('.navbar');
  const main = document.getElementById('main');
  const selector = '.reveal, [data-scroll-reveal]';
  const registered = new WeakSet<HTMLElement>();
  const floats = new Set<HTMLElement>(), visibleFloats = new Set<HTMLElement>();
  const scenes = new Set<HTMLElement>(), visibleScenes = new Set<HTMLElement>();
  let sections: {id: string; top: number}[] = [];
  let frame = 0, needsMeasure = true, active = '', stopped = false;
  const show = (element: Element) => element.classList.add('revealed');

  const revealObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {show(entry.target);revealObserver?.unobserve(entry.target);}
    });
  }, {threshold: .06, rootMargin: '0px 0px -5% 0px'});
  const depthObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) visibleFloats.add(entry.target as HTMLElement);
      else visibleFloats.delete(entry.target as HTMLElement);
    });
    schedule();
  }, {rootMargin: '100px 0px'});
  const sceneObserver = typeof IntersectionObserver === 'undefined' ? null : new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting)visibleScenes.add(entry.target as HTMLElement);
      else visibleScenes.delete(entry.target as HTMLElement);
    });
    schedule();
  }, {rootMargin:'100px 0px'});

  function register(element: HTMLElement) {
    if (registered.has(element)) return;
    registered.add(element);
    const delay = Math.min(2, Math.max(0, Number(element.dataset.scrollDelay) || 0));
    element.style.setProperty('--reveal-delay', `${delay * 85}ms`);
    if (reduced.matches || !revealObserver || element.classList.contains('revealed')) show(element);
    else revealObserver.observe(element);
  }
  function scan(scope: ParentNode) {
    if (scope instanceof HTMLElement && scope.matches(selector)) register(scope);
    scope.querySelectorAll<HTMLElement>(selector).forEach(register);
    const elements = [...scope.querySelectorAll<HTMLElement>('[data-scroll-float]')];
    if (scope instanceof HTMLElement && scope.hasAttribute('data-scroll-float')) elements.push(scope);
    elements.forEach(element => {
      if (floats.has(element)) return;
      floats.add(element);depthObserver?.observe(element);
    });
    const sceneElements=[...scope.querySelectorAll<HTMLElement>('[data-scroll-scene]')];
    if(scope instanceof HTMLElement && scope.hasAttribute('data-scroll-scene'))sceneElements.push(scope);
    sceneElements.forEach(element=>{
      if(scenes.has(element))return;
      scenes.add(element);
      if(sceneObserver)sceneObserver.observe(element);else visibleScenes.add(element);
    });
  }
  function measure() {
    sections = sectionIds.flatMap(id => {
      const element = document.getElementById(id);
      return element ? [{id, top: element.getBoundingClientRect().top + window.scrollY}] : [];
    });
    needsMeasure = false;
  }
  function paint() {
    frame = 0;
    if (stopped || document.hidden) return;
    if (needsMeasure) measure();
    const y = window.scrollY, height = window.innerHeight;
    const completed = scrollProgress(y, root.scrollHeight, height);
    if (progress) progress.style.transform = `scaleX(${completed})`;
    navbar?.classList.toggle('is-scrolled', y > 24);
    topLink?.setAttribute('data-visible', String(y > 650));
    const marker = y + height * .32;
    let current = sections[0]?.id || 'home';
    for (const section of sections) if (section.top <= marker) current = section.id;
    if (completed >= .995 && y > 0) current = sections.at(-1)?.id || current;
    if (active !== current) {active = current;onSectionChange(current);}
    if(!reduced.matches){
      const updates=[...visibleScenes].filter(element=>element.isConnected).map(element=>{
        const rect=element.getBoundingClientRect();
        return {element,progress:sceneProgress(rect.top,rect.height,height)};
      });
      updates.forEach(({element,progress})=>element.style.setProperty('--scene-progress',progress.toFixed(4)));
    }
    if (!reduced.matches && desktop.matches) {
      // Read geometry first, then write transforms, avoiding alternating layout reads/writes.
      const shifts = [...visibleFloats].filter(element => element.isConnected).map(element => {
        const rect = (element.parentElement || element).getBoundingClientRect();
        const strength = Math.min(.1, Math.max(-.1, Number(element.dataset.scrollFloat) || 0));
        return {element, shift: Math.max(-24, Math.min(24, (height * .5 - rect.top - rect.height * .5) * strength))};
      });
      shifts.forEach(({element, shift}) => element.style.setProperty('--scroll-shift', `${shift.toFixed(2)}px`));
    }
  }
  function schedule() {
    if (!stopped && !document.hidden && !frame) frame = window.requestAnimationFrame(paint);
  }
  function remeasure() {needsMeasure = true;schedule();}
  function preferences() {
    root.classList.toggle('scroll-depth-active', !reduced.matches && desktop.matches);
    if (reduced.matches) {revealObserver?.disconnect();document.querySelectorAll(selector).forEach(show);}
    floats.forEach(element => element.style.removeProperty('--scroll-shift'));
    scenes.forEach(element=>element.style.setProperty('--scene-progress',reduced.matches?'1':'0'));
    remeasure();
  }
  function focus(event: FocusEvent) {
    if (!(event.target instanceof Element)) return;
    let element: Element | null = event.target.closest(selector);
    while (element) {show(element);element = element.parentElement?.closest(selector) || null;}
  }
  function visibility() {
    if (document.hidden && frame) {window.cancelAnimationFrame(frame);frame = 0;}
    else remeasure();
  }
  const mutations = typeof MutationObserver === 'undefined' ? null : new MutationObserver(entries => {
    entries.forEach(entry => entry.addedNodes.forEach(node => {if (node instanceof HTMLElement) scan(node);}));
    // Discard references to visual nodes replaced by tabs or project filters.
    floats.forEach(element => {if (!element.isConnected) {depthObserver?.unobserve(element);floats.delete(element);visibleFloats.delete(element);}});
    scenes.forEach(element=>{if(!element.isConnected){sceneObserver?.unobserve(element);scenes.delete(element);visibleScenes.delete(element);}});
    remeasure();
  });
  const resize = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(remeasure);
  scan(document);
  root.classList.add('motion-ready', 'scroll-experience');
  preferences();
  if (main) {mutations?.observe(main, {childList: true, subtree: true});resize?.observe(main);}
  window.addEventListener('scroll', schedule, {passive: true});
  window.addEventListener('resize', remeasure, {passive: true});
  window.addEventListener('load', remeasure);
  window.addEventListener('hashchange', remeasure);
  document.addEventListener('focusin', focus);
  document.addEventListener('visibilitychange', visibility);
  reduced.addEventListener('change', preferences);
  desktop.addEventListener('change', preferences);
  return () => {
    stopped = true;
    if (frame) window.cancelAnimationFrame(frame);
    revealObserver?.disconnect();depthObserver?.disconnect();sceneObserver?.disconnect();mutations?.disconnect();resize?.disconnect();
    window.removeEventListener('scroll', schedule);window.removeEventListener('resize', remeasure);
    window.removeEventListener('load', remeasure);window.removeEventListener('hashchange', remeasure);
    document.removeEventListener('focusin', focus);document.removeEventListener('visibilitychange', visibility);
    reduced.removeEventListener('change', preferences);desktop.removeEventListener('change', preferences);
    floats.forEach(element => element.style.removeProperty('--scroll-shift'));
    scenes.forEach(element=>element.style.removeProperty('--scene-progress'));
    root.classList.remove('motion-ready', 'scroll-experience', 'scroll-depth-active');
  };
}
