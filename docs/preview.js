(() => {
  'use strict';
  const source = 'assets/paper/figure7-gradcam.jpeg';
  const groups = {early:117, middle:676, late:1227, alex:1830, vgg:1985};
  const ratios = [2,4,8,16,32];
  const conditions = ['Full face','Eyes masked','Nose masked','Mouth masked'];
  const selection = {pretraining:'face', model:'late', reduction:16};
  const cropX = (model, reduction) => groups[model] + ((model === 'alex' || model === 'vgg') ? 0 : Math.max(0,ratios.indexOf(reduction))*101.4);
  const cropY = (pretraining, index) => (pretraining === 'face' ? 76 : 541) + index*101.25;
  function crop(model, reduction, pretraining, index, className) {
    const frame = document.createElement('div');
    frame.className = className;
    const img = document.createElement('img');
    img.src = source; img.width = 2125; img.height = 1027;
    img.alt = `Figure 7 Grad-CAM: ${pretraining} pretraining, ${model}, ${conditions[index].toLowerCase()}`;
    img.style.left = `${-cropX(model,reduction)/101*100}%`;
    img.style.top = `${-cropY(pretraining,index)/101*100}%`;
    img.addEventListener('error', () => { frame.textContent = 'Image unavailable. Open Figure 7 below.'; });
    frame.append(img);
    return frame;
  }
  const grid = document.getElementById('comparison-grid');
  const label = document.getElementById('explorer-label');
  const controls = [...document.querySelectorAll('.control-set button')];
  function renderExplorer() {
    if (!grid || !label) return;
    const {pretraining, model, reduction} = selection;
    const baseline = model === 'alex' || model === 'vgg';
    controls.forEach(button => {
      button.setAttribute('aria-pressed', String(String(selection[button.dataset.group]) === button.dataset.value));
      if (button.dataset.group === 'reduction') button.disabled = baseline;
    });
    const names = {early:'early SE insertion',middle:'middle SE insertion',late:'late SE insertion',alex:'AlexNet',vgg:'VGG16'};
    label.textContent = `${pretraining === 'face' ? 'Face' : 'Object'}-pretrained · ${names[model]}${baseline ? '' : ` · R = ${reduction}`}`;
    grid.replaceChildren(...conditions.map((condition,index) => {
      const article = document.createElement('article'); article.className = 'compare-card';
      const h = document.createElement('h3'); h.textContent = condition;
      article.append(h,crop(model,reduction,pretraining,index,'paper-crop'));
      return article;
    }));
  }
  controls.forEach(button => button.addEventListener('click', () => {
    const group = button.dataset.group;
    selection[group] = group === 'reduction' ? Number(button.dataset.value) : button.dataset.value;
    renderExplorer();
  }));
  renderExplorer();
  const stage = document.getElementById('hero-stage');
  const face = document.getElementById('stage-face');
  const object = document.getElementById('stage-object');
  const title = document.getElementById('stage-condition');
  if (!stage || !face || !object || !title) return;
  let index = 0, timer = null, visible = true, hovered = false;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  function drawStage() {
    title.textContent = conditions[index];
    for (const [frame, pretraining] of [[face,'face'],[object,'object']]) {
      const img = frame.querySelector('img'); if (!img) continue;
      img.style.left = `${-cropX('late',16)/101*100}%`;
      img.style.top = `${-cropY(pretraining,index)/101*100}%`;
      img.alt = `Figure 7: ${pretraining} pretraining, late SE, R16, ${conditions[index]}`;
      if (!reducedMotion.matches && frame.animate) frame.animate([{opacity:.6},{opacity:1}],{duration:180});
    }
  }
  function sync() {
    clearInterval(timer); timer=null;
    if (!visible || document.hidden || reducedMotion.matches || hovered) return;
    timer=setInterval(()=>{index=(index+1)%4;drawStage();},1600);
  }
  stage.tabIndex=0;
  stage.setAttribute('aria-label','Animated masking conditions. Focus or hover to hold the current frame.');
  stage.addEventListener('mouseenter',()=>{hovered=true;sync();});
  stage.addEventListener('mouseleave',()=>{hovered=stage.matches(':focus-within');sync();});
  stage.addEventListener('focusin',()=>{hovered=true;sync();});
  stage.addEventListener('focusout',()=>{hovered=stage.matches(':hover');sync();});
  document.addEventListener('visibilitychange',sync);
  reducedMotion.addEventListener?.('change',sync);
  if ('IntersectionObserver' in window) new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync();},{threshold:.1}).observe(stage);
  drawStage();sync();
})();

// Fit each complete equation to its line without a separate scrolling surface.
(() => {
  const bodies = [...document.querySelectorAll('.formula-body')];
  function fit(body) {
    const math = body.querySelector('math');
    if (!math || !body.clientWidth) return;
    math.style.transform = 'none';
    const width = math.scrollWidth;
    const height = math.getBoundingClientRect().height;
    const scale = Math.min(1, body.clientWidth / Math.max(1, width));
    math.style.transform = `scale(${scale})`;
    body.style.height = `${Math.ceil(height * scale) + 12}px`;
  }
  const update = () => bodies.forEach(fit);
  if ('ResizeObserver' in window) {
    let lastWidth = window.innerWidth;
    const observer = new ResizeObserver(() => {
      if (lastWidth !== window.innerWidth) { lastWidth = window.innerWidth; update(); }
    });
    observer.observe(document.documentElement);
  }
  window.addEventListener('resize', update);
  document.fonts?.ready.then(update);
  update();
})();
