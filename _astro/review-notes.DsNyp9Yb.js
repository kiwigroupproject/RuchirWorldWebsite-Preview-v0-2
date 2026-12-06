var e=`rn-notes-v1`,t=`rn-mode`,n=`__page`,r=`rn-drafts-v1`,i=(document.documentElement.dataset.previewBase??``).replace(/\/$/,``),a=document.documentElement.dataset.previewVersion??`preview`,o=()=>{let e=location.pathname;return i&&e.startsWith(i)&&(e=e.slice(i.length)),e=e.replace(/\/index\.html$/,``).replace(/\/+$/,``),e||`/`},s=()=>{try{let t=JSON.parse(localStorage.getItem(e)??``);if(t&&Array.isArray(t.notes))return{reviewer:t.reviewer??``,notes:t.notes}}catch{}return{reviewer:``,notes:[]}},c=s(),l=()=>{try{localStorage.setItem(e,JSON.stringify(c))}catch{}};window.addEventListener(`storage`,t=>{t.key===e&&(c=s(),B())});var u=()=>{try{return JSON.parse(localStorage.getItem(r)??`{}`)||{}}catch{return{}}},d=(e,t)=>{let n=u();t.trim()?n[e]=t:delete n[e];try{localStorage.setItem(r,JSON.stringify(n))}catch{}},f=[],p=e=>e.replace(/\s+/g,` `).trim(),m=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40);function h(){let e=[],t=new Map,n=(n,r,i)=>{let a=(t.get(r)??0)+1;t.set(r,a),e.push({key:a>1?`${r}-${a}`:r,label:p(i).slice(0,60)||r,el:n})},r=document.querySelector(`body > header, body header`);r&&n(r,`header`,`Header & navigation`);let i=0;document.querySelectorAll(`main section`).forEach(e=>{i++;let t=e.getAttribute(`aria-labelledby`),r=(t?document.getElementById(t):null)?.textContent||e.getAttribute(`aria-label`)||e.querySelector(`h1,h2,h3`)?.textContent||``,a=t&&m(t)||r&&m(r)||`section-${i}`;n(e,a,r||`Section ${i}`)});let a=document.querySelector(`body > footer, body footer`);a&&n(a,`footer`,`Footer`),f=e}var g=document.createElement(`div`);g.id=`rn-host`,g.style.cssText=`position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000;`;var _=g.attachShadow({mode:`open`}),v=document.createElement(`style`);v.textContent=`
.rn-outline{outline:3px solid #f59e0b!important;outline-offset:-3px!important}
.rn-flash{animation:rn-flash 2.4s ease-out}
@keyframes rn-flash{0%,60%{outline:4px solid #f59e0b;outline-offset:-4px;background-color:rgba(245,158,11,.12)}100%{outline:4px solid transparent}}
`,_.innerHTML=`
<style>
:host{all:initial}
*{box-sizing:border-box;font-family:Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
button{font:inherit;cursor:pointer}
.fab{position:fixed;left:14px;bottom:14px;display:flex;gap:8px;align-items:center;z-index:5}
.btn{border:0;border-radius:999px;padding:10px 16px;font-weight:600;font-size:14px;background:#0b1f3a;color:#fff;box-shadow:0 4px 14px rgba(0,0,0,.3)}
.btn.on{background:#f59e0b;color:#1a1200}
.btn.sec{background:#fff;color:#0b1f3a;border:1px solid #cbd5e1;box-shadow:none}
.btn.sm{padding:6px 12px;font-size:13px;box-shadow:none}
.btn.danger{background:#fff;color:#b91c1c;border:1px solid #fecaca;box-shadow:none}
.badge{display:inline-block;min-width:20px;padding:0 6px;margin-left:6px;border-radius:999px;background:#fff;color:#0b1f3a;font-size:12px;line-height:20px;text-align:center}
.pin{position:absolute;border:0;border-radius:999px;padding:5px 11px;font-size:12px;font-weight:700;background:rgba(11,31,58,.92);color:#fff;box-shadow:0 2px 8px rgba(0,0,0,.35);white-space:nowrap}
.pin.has{background:#f59e0b;color:#1a1200}
.pin:hover,.pin:focus-visible{outline:2px solid #fff;outline-offset:1px}
.scrim{position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:6}
.panel{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);background:#fff;color:#0f172a;z-index:7;display:flex;flex-direction:column;box-shadow:-8px 0 30px rgba(0,0,0,.3)}
.panel header{padding:14px 16px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;gap:8px}
.panel h2{margin:0;font-size:17px}
.body{flex:1;overflow:auto;padding:12px 16px}
.foot{padding:12px 16px;border-top:1px solid #e2e8f0;display:flex;flex-wrap:wrap;gap:8px}
.row{display:flex;gap:8px;align-items:center;margin-bottom:10px;font-size:13px}
.row input{flex:1;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;font-size:14px}
.pg{margin:16px 0 6px;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;color:#475569}
.note{border:1px solid #e2e8f0;border-left:4px solid #f59e0b;border-radius:8px;padding:10px 12px;margin-bottom:8px;font-size:14px}
.note.done{border-left-color:#16a34a;opacity:.65}
.note .meta{font-size:12px;color:#64748b;margin-bottom:4px}
.note .txt{white-space:pre-wrap;word-break:break-word}
.note .acts{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.empty{color:#64748b;font-size:14px;padding:20px 0;text-align:center}
.modal{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(480px,calc(100vw - 24px));max-height:calc(100vh - 24px);overflow:auto;background:#fff;color:#0f172a;border-radius:14px;padding:16px;z-index:8;box-shadow:0 20px 50px rgba(0,0,0,.4)}
.modal h3{margin:0 0 2px;font-size:16px}
.modal .sub{font-size:12px;color:#64748b;margin-bottom:10px}
textarea{width:100%;min-height:96px;padding:10px;border:1px solid #cbd5e1;border-radius:8px;font-size:15px;resize:vertical}
.mact{display:flex;gap:8px;justify-content:flex-end;margin-top:10px}
.toast{position:fixed;left:50%;bottom:70px;transform:translateX(-50%);background:#0f172a;color:#fff;padding:8px 14px;border-radius:8px;font-size:13px;z-index:9}
@media (max-width:640px){.modal{top:auto;bottom:0;left:0;transform:none;width:100%;border-radius:14px 14px 0 0}}
@media print{*{display:none!important}}
</style>
<div id="pins"></div>
<div class="fab">
  <button class="btn" id="mode" aria-pressed="false">Add notes</button>
  <button class="btn sec" id="open">Notes<span class="badge" id="count">0</span></button>
</div>
<div id="layer"></div>
`;var y=e=>_.getElementById(e),b=y(`pins`),x=y(`layer`),S=y(`mode`),C=sessionStorage.getItem(t)===`1`,w=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),T=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),E=e=>{let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,_.appendChild(t),setTimeout(()=>t.remove(),2200)};function D(){if(b.innerHTML=``,!C)return;let e=o(),t=window.scrollY,n=window.scrollX,r=document.documentElement.clientWidth;f.forEach((i,a)=>{let o=i.el.getBoundingClientRect();if(o.height<8)return;let s=c.notes.filter(t=>t.page===e&&t.section===i.key).length,l=document.createElement(`button`);l.className=`pin`+(s?` has`:``),l.textContent=s?`${s} note${s>1?`s`:``}`:`+ Note`,l.setAttribute(`aria-label`,`Add or view notes for ${i.label}`),l.dataset.i=String(a);let u=Math.max(o.top+t+10,8),d=Math.min(o.right+n,r)-12;l.style.top=`${u}px`,l.style.left=`${i.key===`header`&&r>900?305:Math.max(d-84,8)}px`,i.key===`header`&&(l.style.top=`14px`),l.addEventListener(`mouseenter`,()=>i.el.classList.add(`rn-outline`)),l.addEventListener(`mouseleave`,()=>i.el.classList.remove(`rn-outline`)),l.addEventListener(`focus`,()=>i.el.classList.add(`rn-outline`)),l.addEventListener(`blur`,()=>i.el.classList.remove(`rn-outline`)),l.addEventListener(`click`,()=>j(i.key,i.label)),b.appendChild(l)})}var O=0,k=()=>{cancelAnimationFrame(O),O=requestAnimationFrame(D)};function A(){x.innerHTML=``,f.forEach(e=>e.el.classList.remove(`rn-outline`))}_.addEventListener(`keydown`,e=>{e.key===`Escape`&&A()});function j(e,t){A();let n=o(),r=c.notes.filter(t=>t.page===n&&t.section===e);x.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Notes for ${w(t)}">
      <h3>${w(t)}</h3>
      <div class="sub">${w(document.title)} · ${w(n)}</div>
      ${r.map(e=>M(e,!1)).join(``)}
      <textarea id="txt" placeholder="What should change here? (e.g. replace photo, change wording, move this up)"></textarea>
      <div class="mact"><button class="btn sec sm" id="cancel">Close</button><button class="btn sm" id="saveNote">Save note</button></div>
    </div>`;let i=_.getElementById(`txt`),a=`${n}|${e}`;i.value=u()[a]??``,i.addEventListener(`input`,()=>d(a,i.value)),i.focus(),_.getElementById(`scrim`).addEventListener(`click`,()=>{if(i.value.trim())return E(`Draft kept. Press Save note, or Close to keep it for later`);A()}),_.getElementById(`cancel`).addEventListener(`click`,A),_.getElementById(`saveNote`).addEventListener(`click`,()=>{let r=i.value.trim();if(!r)return i.focus();c.notes.push({id:T(),page:n,pageTitle:document.title.replace(/\s*\|.*$/,``),section:e,sectionLabel:t,text:r,done:!1,by:c.reviewer,ts:Date.now()}),l(),d(a,``),A(),B(),E(`Note saved`)}),N(()=>j(e,t))}var M=(e,t)=>`
  <div class="note ${e.done?`done`:``}" data-id="${e.id}">
    <div class="meta">${t?`<b>${w(e.sectionLabel)}</b> · `:``}${w(e.by||`Reviewer`)} · ${new Date(e.ts).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`})}${e.done?` · done`:``}</div>
    <div class="txt">${w(e.text)}</div>
    <div class="acts">
      ${t?`<button class="btn sec sm" data-act="go">Go to section</button>`:``}
      <button class="btn sec sm" data-act="done">${e.done?`Reopen`:`Mark done`}</button>
      <button class="btn danger sm" data-act="del">Delete</button>
    </div>
  </div>`;function N(e){_.querySelectorAll(`.note`).forEach(t=>{let n=c.notes.find(e=>e.id===t.dataset.id);n&&t.querySelectorAll(`[data-act]`).forEach(t=>t.addEventListener(`click`,()=>{let r=t.dataset.act;if(r===`done`)n.done=!n.done;else if(r===`del`){if(!confirm(`Delete this note?`))return;c.notes=c.notes.filter(e=>e.id!==n.id)}else if(r===`go`)return P(n);l(),B(),e()}))})}function P(e){if(A(),e.page===o())return F(e.section);let t=i+(e.page===`/`?`/`:e.page)+`#rn=`+encodeURIComponent(e.section);location.href=t}function F(e){let t=f.find(t=>t.key===e),r=e===n?null:t?.el;if(!r)return window.scrollTo({top:0,behavior:`smooth`});let i=r.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(i,0),behavior:`smooth`}),r.classList.remove(`rn-flash`),r.offsetWidth,r.classList.add(`rn-flash`),setTimeout(()=>r.classList.remove(`rn-flash`),2500)}var I=(e,t)=>e.page.localeCompare(t.page)||e.ts-t.ts;function L(){let e=new Map;[...c.notes].sort(I).forEach(t=>e.set(t.page,[...e.get(t.page)??[],t]));let t=[`# Website review notes (${a})`,``];return t.push(`Reviewer: ${c.reviewer||`-`} | Exported: ${new Date().toLocaleString(`en-IN`)} | ${c.notes.length} notes (${c.notes.filter(e=>!e.done).length} open)`,``),e.forEach((e,n)=>{t.push(`## ${e[0].pageTitle} (${n})`,``),e.forEach(e=>{let n=e.by?` _(${e.by})_`:``;t.push(`- [${e.done?`x`:` `}] **${e.sectionLabel}** [${e.section}]${n}: ${e.text.replace(/\n+/g,` / `)}`)}),t.push(``)}),t.join(`
`)}function R(e,t,n){let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),2e3)}function z(){A();let e=[...c.notes].sort(I),t=``,r=``;e.forEach(e=>{e.page!==r&&(r=e.page,t+=`<div class="pg">${w(e.pageTitle)} <span style="text-transform:none;font-weight:400">(${w(e.page)})</span></div>`),t+=M(e,!0)}),x.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <aside class="panel" role="dialog" aria-modal="true" aria-label="All review notes">
      <header><h2>Review notes (${c.notes.length})</h2><button class="btn sec sm" id="cancel">Close</button></header>
      <div class="body">
        <div class="row"><label for="who">Reviewer</label><input id="who" placeholder="Your name" value="${w(c.reviewer)}"></div>
        <div class="row"><button class="btn sec sm" id="pageNote">+ Note for this whole page</button></div>
        ${t||`<div class="empty">No notes yet. Tap <b>Add notes</b>, then <b>+ Note</b> on any section.</div>`}
      </div>
      <div class="foot">
        <button class="btn sm" id="copy">Copy as Markdown</button>
        <button class="btn sec sm" id="dlmd">Download .md</button>
        <button class="btn sec sm" id="dljson">Download JSON</button>
        <button class="btn sec sm" id="imp">Import JSON</button>
        <button class="btn danger sm" id="clear">Clear all</button>
        <input type="file" id="file" accept="application/json" hidden>
      </div>
    </aside>`;let i=new Date().toISOString().slice(0,10);_.getElementById(`scrim`).addEventListener(`click`,A),_.getElementById(`cancel`).addEventListener(`click`,A),_.getElementById(`who`).addEventListener(`input`,e=>{c.reviewer=e.target.value,l()}),_.getElementById(`pageNote`).addEventListener(`click`,()=>j(n,`Whole page`)),_.getElementById(`copy`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(L()),E(`Copied: paste it into chat or email`)}catch{R(`review-notes-${i}.md`,L(),`text/markdown`)}}),_.getElementById(`dlmd`).addEventListener(`click`,()=>R(`review-notes-${i}.md`,L(),`text/markdown`)),_.getElementById(`dljson`).addEventListener(`click`,()=>R(`review-notes-${i}.json`,JSON.stringify(c,null,2),`application/json`));let a=_.getElementById(`file`);_.getElementById(`imp`).addEventListener(`click`,()=>a.click()),a.addEventListener(`change`,async()=>{try{let e=JSON.parse(await a.files[0].text()),t=new Set(c.notes.map(e=>e.id)),n=e.notes.filter(e=>e&&e.id&&!t.has(e.id));c.notes.push(...n),l(),B(),z(),E(`Imported ${n.length} notes`)}catch{E(`That file could not be read`)}}),_.getElementById(`clear`).addEventListener(`click`,()=>{c.notes.length&&confirm(`Delete ALL notes on this device? Export first if you need them.`)&&(c.notes=[],l(),B(),z())}),N(z)}function B(){y(`count`).textContent=String(c.notes.length),S.classList.toggle(`on`,C),S.setAttribute(`aria-pressed`,String(C)),S.textContent=C?`Notes mode: ON`:`Add notes`,D()}S.addEventListener(`click`,()=>{C=!C,sessionStorage.setItem(t,C?`1`:`0`),B(),C&&E(`Tap "+ Note" on any section`)}),y(`open`).addEventListener(`click`,z);function V(){h(),document.head.appendChild(v),document.documentElement.appendChild(g),B(),window.addEventListener(`resize`,k),window.addEventListener(`load`,k),new ResizeObserver(k).observe(document.body),setTimeout(k,600),setTimeout(k,1800);let e=location.hash.match(/rn=([^&]+)/);e&&setTimeout(()=>F(decodeURIComponent(e[1])),400)}V();