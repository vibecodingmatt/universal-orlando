import{t as e}from"./preload-helper-CUvUBS2P.js";function t(e){let t=document.createElement(`button`);return t.type=`button`,t.className=`album-postcard`,t.textContent=`Postcard`,t.setAttribute(`aria-label`,`Preview postcard or save original photo of `+e.title),t.setAttribute(`aria-haspopup`,`dialog`),t.onclick=()=>n(e),t}function n(t){let n=document.createElement(`dialog`);n.className=`album-preview`,n.setAttribute(`aria-label`,`Save photo of `+t.title),n.innerHTML=`
    <header>
      <div role="group" aria-label="Print style">
        <button type="button" data-style="postcard" aria-pressed="true">Postcard</button>
        <button type="button" data-style="original" aria-pressed="false">Original</button>
      </div>
      <button type="button" class="album-close" aria-label="Back to album" autofocus>×</button>
    </header>
    <div class="album-paper">
      <p role="status">Preparing your postcard…</p>
      <img hidden alt="">
    </div>
    <a class="album-save" target="_blank" rel="noopener" hidden></a>
    <small>On a phone, you can also press and hold the picture to save it.</small>`;let r=n.querySelector(`[data-style="postcard"]`),i=n.querySelector(`[data-style="original"]`),a=n.querySelector(`img`),o=n.querySelector(`a`),s=n.querySelector(`p`),c=t.title.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`orlando`,l=``,u=!0;function d(e){u=e,r.setAttribute(`aria-pressed`,String(e)),i.setAttribute(`aria-pressed`,String(!e));let n=e?l:t.url;s.hidden=!!n,a.hidden=o.hidden=!n,n&&(a.alt=t.title+(e?` travel postcard`:` photo`),a.src=o.href=n,o.download=c+(e?`-postcard.jpg`:t.url.startsWith(`data:image/png`)?`.png`:`.jpg`),o.textContent=e?`Save postcard`:`Save original`)}r.onclick=()=>d(!0),i.onclick=()=>d(!1),n.querySelector(`.album-close`).onclick=()=>n.close(),n.onkeydown=e=>e.stopPropagation(),n.onkeyup=e=>e.stopPropagation(),n.onclose=()=>{l&&URL.revokeObjectURL(l),a.removeAttribute(`src`),n.remove()},document.body.append(n),n.showModal(),e(async()=>{let{makePostcard:e}=await import(`./postcard-art-Bs30TljR.js`);return{makePostcard:e}},[]).then(async({makePostcard:e})=>{if(!n.open)return;let r=await e(t);n.open&&(l=URL.createObjectURL(r),u&&d(!0))}).catch(()=>{s.textContent=`The postcard couldn’t be made. Choose Original to save your photo.`})}export{t};