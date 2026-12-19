import{o as e}from"./prefetch-BZqEW5GQ.js";var t=4,n=46,r=20,i=70,a=78,o=12,s=a,c=90,l=48e6,u={main:[4,`Setting the scene`],renderer:[6,`Lighting the park`],terrain:[8,`Discovering familiar landmarks`],landmarks:[10,`Setting the landmarks`],library:[12,`Bringing the park to life`],manifest:[14,`Mapping the streets`],collision:[16,`Getting every path ready`],cpuReady:[18,`Bringing the park to life`],settled:[i,`Adding the finishing touches`]},d=[[``,`Orlando After Dark`],[`proton`,`Stay Puft Showdown`],[`dragon`,`Fire over Diagon Alley`],[`putt`,`Hollywood Drive-In Golf`],[`motorbike`,`Riding Hagrid’s`]];function f(e,t,n){let r=e.querySelector(`.loading-gallery`),i=r.querySelector(`.loading-deck`),a=r.querySelector(`.loading-window`),o=r.querySelector(`strong`),s=r.querySelector(`b`),c=matchMedia(`(prefers-reduced-motion: reduce), (prefers-reduced-data: reduce)`),l=navigator.connection,u,f,p=0,m=0,h=!1;function g(){f&&(f.onload=f.onerror=null,f.removeAttribute(`src`),f=void 0,m=p,r.removeAttribute(`aria-busy`))}function _(){clearTimeout(u),u=void 0,g()}function v(){h||(h=!0,_(),o.setAttribute(`aria-live`,`polite`))}function y(){return!h&&!n.aborted&&e.dataset.state===`loading`&&!document.hidden&&!c.matches&&!l?.saveData&&t.naturalWidth>0}function b(){y()&&!f&&u===void 0&&(u=setTimeout(()=>{u=void 0,y()&&S(1)},3e3))}function x(){document.hidden||!h&&!y()?_():b()}function S(t){if(e.dataset.state!==`loading`||n.aborted)return;let c=m;g(),m=(c+d.length+t)%d.length;let[l,u]=d[m],h=c=>{e.dataset.state!==`loading`||n.aborted||(f=void 0,r.removeAttribute(`aria-busy`),a.querySelector(`.loading-render`)?.remove(),c&&a.append(c),p=m,o.textContent=u,s.textContent=String(p+1).padStart(2,`0`),i.dataset.turn=t>0?`next`:`prev`,b())};if(!l){h();return}let _=f=new Image;_.className=`loading-render`,_.dataset.photo=l,_.alt=``,_.decoding=`async`,_.draggable=!1,_.fetchPriority=`low`,r.setAttribute(`aria-busy`,`true`),_.onload=()=>{_===f&&h(_)},_.onerror=()=>{_!==f||n.aborted||(f=void 0,r.removeAttribute(`aria-busy`),v())},_.src=`/universal-orlando/loading/postcard-${l}.webp`}t.addEventListener(`load`,b,{signal:n,once:!0}),document.addEventListener(`visibilitychange`,x,{signal:n}),c.addEventListener(`change`,x,{signal:n}),l?.addEventListener?.(`change`,x,{signal:n}),n.addEventListener(`abort`,_,{once:!0}),i.addEventListener(`animationend`,e=>{e.target===i&&delete i.dataset.turn},{signal:n}),r.addEventListener(`focusin`,v,{signal:n}),r.addEventListener(`pointerdown`,v,{signal:n}),r.querySelectorAll(`button`).forEach((e,t)=>e.addEventListener(`click`,e=>{e.stopPropagation(),v(),S(t?1:-1)},{signal:n}));let C;return i.addEventListener(`pointerdown`,e=>{e.isPrimary&&e.button===0&&(i.setPointerCapture(e.pointerId),C=[e.clientX,e.clientY])},{signal:n}),i.addEventListener(`pointercancel`,()=>{C=void 0},{signal:n}),i.addEventListener(`pointerup`,e=>{if(!C||!e.isPrimary)return;let t=e.clientX-C[0],n=e.clientY-C[1];C=void 0,Math.abs(t)>32&&Math.abs(t)>Math.abs(n)&&S(t<0?1:-1)},{signal:n}),e=>{v(),S(e)}}var p=class{el;bar;progress;text;number;abort=new AbortController;turns=new AbortController;reduce=matchMedia(`(prefers-reduced-motion: reduce)`);previousFocus=document.activeElement instanceof HTMLElement?document.activeElement:null;state=`loading`;percent=2;cleanupTimer;patienceTimer;netTimer;detailed=!1;unpacked=0;glideTo=0;get active(){return this.state!==`removed`}constructor(e){this.el=document.createElement(`div`),this.el.id=`loading`,this.el.dataset.state=`loading`,this.el.setAttribute(`role`,`region`),this.el.setAttribute(`aria-label`,`Loading Universal Orlando`),this.el.setAttribute(`aria-busy`,`true`),this.el.tabIndex=-1,this.el.innerHTML=`
      <div class="loading-horizon" aria-hidden="true">
        <picture>
          <source media="(orientation: portrait)">
          <img alt="" decoding="async" draggable="false">
        </picture>
        <i></i><i></i><i></i>
      </div>
      <main class="loading-composition">
        <div class="loading-title">
          <header class="loading-masthead">A fan-made 3D experience</header>
          <h1 class="loading-hero" aria-label="Universal Orlando">
            <svg viewBox="0 0 510 190" aria-hidden="true" fill-rule="evenodd">
              <defs>
                <linearGradient id="ld-ivory" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".65" stop-color="#fff6e1"/><stop offset="1" stop-color="#f2d8a8"/></linearGradient>
                <linearGradient id="ld-gold" x2="0" y2="1"><stop stop-color="#fff3be"/><stop offset=".46" stop-color="#ffce74"/><stop offset="1" stop-color="#ed9633"/></linearGradient>
                <path id="ld-r" d="M0 80V0H31Q53 0 53 22V26Q53 40 43 45L56 80H37L26 50H18V80ZM18 15V35H27Q35 35 35 26V23Q35 15 27 15Z"/>
                <path id="ld-a" d="M0 80 18 0H42L60 80H41L38 64H21L18 80ZM24 49H35L30 18Z"/>
                <path id="ld-l" d="M0 0H18V64H46V80H0Z"/>
                <path id="ld-n" d="M0 80V0H17L39 44V0H56V80H39L17 37V80Z"/>
                <path id="ld-o" d="M0 26Q0 0 28 0T56 26V54Q56 80 28 80T0 54ZM18 26V54Q18 65 28 65T38 54V26Q38 15 28 15T18 26Z"/>
              </defs>
              <g fill="url(#ld-ivory)">
                <path d="M0 0H18V54Q18 65 28 65T38 54V0H56V54Q56 80 28 80T0 54Z"/>
                <use href="#ld-n" x="65"/>
                <path d="M131 0H149V80H131ZM157 0H176L187 58L198 0H217L199 80H175ZM225 0H272V15H243V31H268V46H243V65H272V80H225Z"/>
                <use href="#ld-r" x="281"/>
                <path d="M395 23H377Q377 14 369 14T361 21Q361 26 373 31Q396 40 396 56Q396 80 369 80T342 55H360Q360 66 369 66T378 58Q378 52 365 47Q343 39 343 22Q343 0 369 0T395 23Z"/>
                <use href="#ld-a" x="398"/><use href="#ld-l" x="464"/>
              </g>
              <g fill="url(#ld-gold)" transform="translate(0 90) scale(1.1888 1.25)">
                <use href="#ld-o"/><use href="#ld-r" x="64"/><use href="#ld-l" x="127"/><use href="#ld-a" x="176"/><use href="#ld-n" x="242"/>
                <path d="M307 0H333Q364 0 364 27V53Q364 80 333 80H307ZM325 15V65H332Q346 65 346 52V28Q346 15 332 15Z"/>
                <use href="#ld-o" x="373"/>
              </g>
            </svg>
          </h1>
          <p class="loading-tagline">Walk the streets. Fly over the parks.</p>
        </div>
        <section class="loading-arrival" aria-label="Loading the park">
          <div class="loading-label">
            <span class="loading-status" role="status" aria-live="polite" aria-atomic="true">Setting the scene</span>
            <span class="loading-count" aria-hidden="true">02<span>%</span></span>
          </div>
          <div class="loading-track" role="progressbar" aria-label="Park preparation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="2" aria-valuetext="Setting the scene"><div class="loading-fill"></div></div>
          <p class="loading-patience">Loading the park…</p>
          <div class="loading-recovery" hidden>
            <p class="loading-error-detail"></p>
            <button type="button">Try again</button>
            <button type="button" class="loading-lighter" hidden>Try lighter graphics</button>
          </div>
        </section>
        <section class="loading-gallery" aria-label="Postcards from Orlando">
          <div class="loading-deck">
            <div class="loading-card">
              <div class="loading-window">
                <picture class="loading-scene" aria-hidden="true">
                  <source media="(orientation: portrait)">
                  <img alt="" decoding="async" fetchpriority="high" draggable="false">
                </picture>
              </div>
              <div class="loading-caption">
                <strong aria-live="off" aria-atomic="true">Orlando After Dark</strong>
                <svg viewBox="0 0 104 60" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6">
                  <path d="M1 20C18 9 34 30 52 19M1 27C18 16 34 37 52 26M1 34C18 23 34 44 52 33M1 41C18 30 34 51 52 40"/>
                  <circle cx="74" cy="30" r="28"/><circle cx="74" cy="30" r="24" stroke-dasharray="1.8 1.7"/>
                  <circle cx="74" cy="30" r="17"/><ellipse cx="74" cy="30" rx="7.5" ry="17"/>
                  <path d="M57 30H91M59 22Q74 25 89 22M59 38Q74 35 89 38"/>
                </svg>
              </div>
            </div>
          </div>
          <div class="loading-nav">
            <button type="button" aria-label="Previous postcard"><i></i></button>
            <span>Postcard <b>01</b> / 05</span>
            <button type="button" aria-label="Next postcard"><i></i></button>
          </div>
        </section>
      </main>
      <footer class="loading-footer">Unofficial fan project · Not affiliated with Universal Destinations &amp; Experiences</footer>`,this.bar=this.el.querySelector(`.loading-fill`),this.progress=this.el.querySelector(`.loading-track`),this.text=this.el.querySelector(`.loading-status`),this.number=this.el.querySelector(`.loading-count`),e.append(this.el),document.getElementById(`loading-boot`)?.remove(),this.el.focus({preventScroll:!0});let t=this.abort.signal,n=this.el.querySelector(`.loading-scene img`),r=f(this.el,n,this.turns.signal);n.addEventListener(`error`,()=>{this.el.dataset.art=`unavailable`},{once:!0,signal:t});let i=this.el.querySelector(`.loading-horizon img`);i.addEventListener(`error`,()=>{this.el.dataset.sky=`unavailable`},{once:!0,signal:t});let a=`/universal-orlando/loading/`;this.el.querySelector(`.loading-scene source`).srcset=a+`adventure-portrait-v2.webp`,n.src=a+`adventure-wide-v2.webp`,this.el.querySelector(`.loading-horizon source`).srcset=a+`lagoon-portrait-v1.webp`,i.src=a+`lagoon-wide-v1.webp`,window.addEventListener(`keydown`,e=>{if(!(e.ctrlKey||e.metaKey||e.altKey||/^F\d+$/.test(e.code))){if(e.key===`Tab`){e.preventDefault();let t=this.state===`error`?[...this.el.querySelectorAll(`.loading-recovery button:not([hidden])`)]:this.state===`loading`?[...this.el.querySelectorAll(`.loading-nav button`)]:[],n=t.indexOf(e.target);(t[e.shiftKey?(n<=0?t.length:n)-1:(n+1)%Math.max(1,t.length)]??this.el).focus({preventScroll:!0})}(e.code===`Enter`||e.code===`Space`)&&e.target instanceof HTMLButtonElement&&this.el.contains(e.target)&&(e.preventDefault(),e.repeat||e.target.click()),(e.key===`ArrowLeft`||e.key===`ArrowRight`)&&(e.preventDefault(),e.repeat||r(e.key===`ArrowLeft`?-1:1)),e.stopImmediatePropagation()}},{capture:!0,signal:t}),this.el.querySelector(`.loading-recovery button`).addEventListener(`click`,()=>location.reload(),{signal:t}),this.el.querySelector(`.loading-lighter`).addEventListener(`click`,()=>{let e=new URL(location.href);e.searchParams.set(`profile`,`safe`),location.assign(e.href)},{signal:t}),this.reduce.addEventListener(`change`,()=>{this.reduce.matches&&this.state===`leaving`&&this.remove()},{signal:t}),this.patienceTimer=setTimeout(()=>{this.state===`loading`&&!this.detailed&&(this.el.querySelector(`.loading-patience`).textContent=`Still loading the park…`)},45e3),this.netTimer=setInterval(()=>this.download(),200)}download(){if(this.state!==`loading`||this.percent>=i||!e.files)return;let a=Math.max(e.plannedBytes,e.planComplete?1:l),o=Math.min(e.receivedBytes,a),s=e.filesDone<e.files;this.set(Math.min(69,t+o/a*n+r*this.unpacked),this.text.textContent??``);let c=e=>(e/1e6).toFixed(+(e<1e7));this.detail(s?`Downloading the park: ${c(o)} of ${c(a)} MB`:`Downloaded. Unpacking the park…`)}unpack(e){Number.isFinite(e)&&(this.unpacked=Math.max(this.unpacked,Math.min(1,e)))}note(e){this.state===`loading`&&(this.el.querySelector(`.loading-tagline`).textContent=e,this.el.dataset.note=`1`)}detail(e){if(this.state!==`loading`)return;this.detailed=!0;let t=this.el.querySelector(`.loading-patience`);t.textContent!==e&&(t.textContent=e)}stage(e){if(this.state!==`loading`)return;let t=u[e];t&&(this.set(t[0],t[1]),e===`settled`&&(this.detail(`Building the shaders for this device…`),this.reduce.matches||(this.glideTo=a,this.bar.style.transition=`transform ${o}s cubic-bezier(.08,.7,.25,1)`,this.bar.style.transform=`scaleX(${a/100})`)))}compiling(e,t){if(this.state!==`loading`)return;let n=Number.isFinite(e)&&Number.isFinite(t)&&t>0?Math.max(0,Math.min(1,e/t)):0;this.set(s+((this.holdAhead?c:98)-s)*n,`Adding the finishing touches`),t>0&&this.detail(`Compiling shaders: ${Math.min(e,t)} of ${t}`)}holdAhead=!1;placing(e,t,n){if(this.state!==`loading`)return;let r=Math.max(t>0?e/t:0,Math.min(1,Math.max(0,n)));this.set(c+9*r,`Placing nearby attractions`),this.detail(t>0?`Placing nearby attractions: ${Math.min(e,t)} of ${t} places ready`:`Placing nearby attractions…`)}done(){this.state===`loading`&&(this.state=`leaving`,this.turns.abort(),clearTimeout(this.patienceTimer),clearInterval(this.netTimer),this.set(100,`Welcome to your adventure`),this.el.setAttribute(`aria-busy`,`false`),this.el.dataset.state=`leaving`,this.reduce.matches?this.remove():(this.el.addEventListener(`animationend`,e=>{e.target===this.el&&e.animationName===`loading-reveal`&&this.remove()},{signal:this.abort.signal}),this.cleanupTimer=setTimeout(()=>this.remove(),1100)))}fail(e){if(this.state!==`loading`)return;this.state=`error`,this.turns.abort(),clearTimeout(this.patienceTimer),clearInterval(this.netTimer),this.el.dataset.state=`error`,this.el.setAttribute(`aria-busy`,`false`),this.text.textContent=`Loading stopped.`,this.el.querySelector(`.loading-tagline`).textContent=`Let’s try again.`,this.el.querySelector(`.loading-recovery`).hidden=!1,delete this.el.dataset.note;let t=!1;try{t=matchMedia(`(pointer: coarse)`).matches}catch{}let n=new URLSearchParams(location.search).get(`profile`)===`safe`||/\(safe profile\b/.test(e);this.el.querySelector(`.loading-lighter`).hidden=!t||n,this.el.querySelector(`.loading-error-detail`).textContent=e,this.el.querySelector(`.loading-patience`).textContent=`The park could not finish loading. Please reload to try again.`,this.progress.setAttribute(`aria-valuetext`,`Loading failed`),this.el.querySelector(`.loading-recovery button`).focus({preventScroll:!0})}set(e,t){let n=Math.max(this.percent,Math.min(100,Math.round(e)));(n!==this.percent||this.text.textContent!==t)&&(this.percent=n,this.percent>=this.glideTo&&(this.glideTo&&(this.glideTo=0,this.bar.style.transition=``),this.bar.style.transform=`scaleX(${this.percent/100})`),this.number.firstChild.textContent=String(this.percent).padStart(2,`0`),this.progress.setAttribute(`aria-valuenow`,String(this.percent)),this.progress.setAttribute(`aria-valuetext`,`${t}. ${this.percent} percent of preparation milestones.`),this.text.textContent!==t&&(this.text.textContent=t))}remove(){if(this.state===`removed`)return;this.state=`removed`,clearTimeout(this.cleanupTimer),clearTimeout(this.patienceTimer),clearInterval(this.netTimer),this.abort.abort(),this.el.querySelector(`.loading-gallery`)?.remove();let e=this.el.contains(document.activeElement);this.el.remove(),this.el.replaceChildren(),e&&this.previousFocus?.isConnected&&this.previousFocus.focus({preventScroll:!0})}},m=null;function h(e){return m??=new p(e)}export{h as t};