(() => {
  const root = document.documentElement;
  const theme = document.getElementById('theme');
  const language = document.getElementById('language');
  function read(name) { try {return localStorage.getItem('zy-'+name)} catch {return null} }
  function save(name, value) { try {localStorage.setItem('zy-'+name, value)} catch {} }
  function labels(){
    const zh = root.lang==='zh', dark = root.dataset.theme==='dark';
    document.title = zh ? '早期论文 · 于泽' : 'Earlier publications · Ze Yu';
    document.querySelector('meta[name="description"]').content=zh?'于泽的早期期刊论文。':'Earlier journal articles by Ze Yu.';
    document.querySelector('nav').setAttribute('aria-label',zh?'主导航':'Main navigation');
    theme.setAttribute('aria-label',zh?(dark?'使用浅色模式':'使用深色模式'):(dark?'Use light mode':'Use dark mode'));
    theme.querySelector('use').setAttribute('href',dark?'#sun':'#moon');
    language.textContent = zh?'EN':'中文';
    language.setAttribute('aria-label',zh?'Switch to English':'切换到中文');
  }
  function restore(){
    root.lang = read('language')==='zh'?'zh':'en';
    root.dataset.theme = read('theme')==='dark'?'dark':'light';
    labels();
  }
  restore();
  addEventListener('pageshow',event=>{if(event.persisted)restore()});
  language.addEventListener('click',()=>{
    root.lang=root.lang==='en'?'zh':'en';
    save('language',root.lang);
    labels();
  });
  theme.addEventListener('click',()=>{
    root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
    save('theme',root.dataset.theme);
    labels();
  });
})();
