var e=`rn-notes-v1`,t=`rn-mode`,n=`__page`,r=(document.documentElement.dataset.previewBase??``).replace(/\/$/,``),i=document.documentElement.dataset.previewVersion??`preview`,a=()=>{let e=location.pathname;return r&&e.startsWith(r)&&(e=e.slice(r.length)),e=e.replace(/\/index\.html$/,``).replace(/\/+$/,``),e||`/`},o=()=>{try{let t=JSON.parse(localStorage.getItem(e)??``);if(t&&Array.isArray(t.notes))return{reviewer:t.reviewer??``,notes:t.notes}}catch{}return{reviewer:``,notes:[]}},s=o(),c=()=>{try{localStorage.setItem(e,JSON.stringify(s))}catch{}};window.addEventListener(`storage`,t=>{t.key===e&&(s=o(),L())});var l=[],u=e=>e.replace(/\s+/g,` `).trim(),d=e=>e.toLowerCase().replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``).slice(0,40);function f(){let e=[],t=new Map,n=(n,r,i)=>{let a=(t.get(r)??0)+1;t.set(r,a),e.push({key:a>1?`${r}-${a}`:r,label:u(i).slice(0,60)||r,el:n})},r=document.querySelector(`body > header, body header`);r&&n(r,`header`,`Header & navigation`);let i=0;document.querySelectorAll(`main section`).forEach(e=>{i++;let t=e.getAttribute(`aria-labelledby`),r=(t?document.getElementById(t):null)?.textContent||e.getAttribute(`aria-label`)||e.querySelector(`h1,h2,h3`)?.textContent||``,a=t&&d(t)||r&&d(r)||`section-${i}`;n(e,a,r||`Section ${i}`)});let a=document.querySelector(`body > footer, body footer`);a&&n(a,`footer`,`Footer`),l=e}var p=document.createElement(`div`);p.id=`rn-host`,p.style.cssText=`position:absolute;top:0;left:0;width:0;height:0;z-index:2147483000;`;var m=p.attachShadow({mode:`open`}),h=document.createElement(`style`);h.textContent=`
.rn-outline{outline:3px solid #f59e0b!important;outline-offset:-3px!important}
.rn-flash{animation:rn-flash 2.4s ease-out}
@keyframes rn-flash{0%,60%{outline:4px solid #f59e0b;outline-offset:-4px;background-color:rgba(245,158,11,.12)}100%{outline:4px solid transparent}}
`,m.innerHTML=`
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
`;var g=e=>m.getElementById(e),_=g(`pins`),v=g(`layer`),y=g(`mode`),b=sessionStorage.getItem(t)===`1`,x=e=>e.replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),S=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),C=e=>{let t=document.createElement(`div`);t.className=`toast`,t.textContent=e,m.appendChild(t),setTimeout(()=>t.remove(),2200)};function w(){if(_.innerHTML=``,!b)return;let e=a(),t=window.scrollY,n=window.scrollX,r=document.documentElement.clientWidth;l.forEach((i,a)=>{let o=i.el.getBoundingClientRect();if(o.height<8)return;let c=s.notes.filter(t=>t.page===e&&t.section===i.key).length,l=document.createElement(`button`);l.className=`pin`+(c?` has`:``),l.textContent=c?`${c} note${c>1?`s`:``}`:`+ Note`,l.setAttribute(`aria-label`,`Add or view notes for ${i.label}`),l.dataset.i=String(a);let u=Math.max(o.top+t+10,8),d=Math.min(o.right+n,r)-12;l.style.top=`${u}px`,l.style.left=`${i.key===`header`&&r>900?305:Math.max(d-84,8)}px`,i.key===`header`&&(l.style.top=`14px`),l.addEventListener(`mouseenter`,()=>i.el.classList.add(`rn-outline`)),l.addEventListener(`mouseleave`,()=>i.el.classList.remove(`rn-outline`)),l.addEventListener(`focus`,()=>i.el.classList.add(`rn-outline`)),l.addEventListener(`blur`,()=>i.el.classList.remove(`rn-outline`)),l.addEventListener(`click`,()=>O(i.key,i.label)),_.appendChild(l)})}var T=0,E=()=>{cancelAnimationFrame(T),T=requestAnimationFrame(w)};function D(){v.innerHTML=``,l.forEach(e=>e.el.classList.remove(`rn-outline`))}m.addEventListener(`keydown`,e=>{e.key===`Escape`&&D()});function O(e,t){D();let n=a(),r=s.notes.filter(t=>t.page===n&&t.section===e);v.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <div class="modal" role="dialog" aria-modal="true" aria-label="Notes for ${x(t)}">
      <h3>${x(t)}</h3>
      <div class="sub">${x(document.title)} · ${x(n)}</div>
      ${r.map(e=>k(e,!1)).join(``)}
      <textarea id="txt" placeholder="What should change here? (e.g. replace photo, change wording, move this up)"></textarea>
      <div class="mact"><button class="btn sec sm" id="cancel">Close</button><button class="btn sm" id="saveNote">Save note</button></div>
    </div>`;let i=m.getElementById(`txt`);i.focus(),m.getElementById(`scrim`).addEventListener(`click`,D),m.getElementById(`cancel`).addEventListener(`click`,D),m.getElementById(`saveNote`).addEventListener(`click`,()=>{let r=i.value.trim();if(!r)return i.focus();s.notes.push({id:S(),page:n,pageTitle:document.title.replace(/\s*\|.*$/,``),section:e,sectionLabel:t,text:r,done:!1,by:s.reviewer,ts:Date.now()}),c(),D(),L(),C(`Note saved`)}),A(()=>O(e,t))}var k=(e,t)=>`
  <div class="note ${e.done?`done`:``}" data-id="${e.id}">
    <div class="meta">${t?`<b>${x(e.sectionLabel)}</b> · `:``}${x(e.by||`Reviewer`)} · ${new Date(e.ts).toLocaleString(`en-IN`,{dateStyle:`medium`,timeStyle:`short`})}${e.done?` · done`:``}</div>
    <div class="txt">${x(e.text)}</div>
    <div class="acts">
      ${t?`<button class="btn sec sm" data-act="go">Go to section</button>`:``}
      <button class="btn sec sm" data-act="done">${e.done?`Reopen`:`Mark done`}</button>
      <button class="btn danger sm" data-act="del">Delete</button>
    </div>
  </div>`;function A(e){m.querySelectorAll(`.note`).forEach(t=>{let n=s.notes.find(e=>e.id===t.dataset.id);n&&t.querySelectorAll(`[data-act]`).forEach(t=>t.addEventListener(`click`,()=>{let r=t.dataset.act;if(r===`done`)n.done=!n.done;else if(r===`del`){if(!confirm(`Delete this note?`))return;s.notes=s.notes.filter(e=>e.id!==n.id)}else if(r===`go`)return j(n);c(),L(),e()}))})}function j(e){if(D(),e.page===a())return M(e.section);let t=r+(e.page===`/`?`/`:e.page)+`#rn=`+encodeURIComponent(e.section);location.href=t}function M(e){let t=l.find(t=>t.key===e),r=e===n?null:t?.el;if(!r)return window.scrollTo({top:0,behavior:`smooth`});let i=r.getBoundingClientRect().top+window.scrollY-90;window.scrollTo({top:Math.max(i,0),behavior:`smooth`}),r.classList.remove(`rn-flash`),r.offsetWidth,r.classList.add(`rn-flash`),setTimeout(()=>r.classList.remove(`rn-flash`),2500)}var N=(e,t)=>e.page.localeCompare(t.page)||e.ts-t.ts;function P(){let e=new Map;[...s.notes].sort(N).forEach(t=>e.set(t.page,[...e.get(t.page)??[],t]));let t=[`# Website review notes (${i})`,``];return t.push(`Reviewer: ${s.reviewer||`-`} | Exported: ${new Date().toLocaleString(`en-IN`)} | ${s.notes.length} notes (${s.notes.filter(e=>!e.done).length} open)`,``),e.forEach((e,n)=>{t.push(`## ${e[0].pageTitle} (${n})`,``),e.forEach(e=>{let n=e.by?` _(${e.by})_`:``;t.push(`- [${e.done?`x`:` `}] **${e.sectionLabel}** [${e.section}]${n}: ${e.text.replace(/\n+/g,` / `)}`)}),t.push(``)}),t.join(`
`)}function F(e,t,n){let r=document.createElement(`a`);r.href=URL.createObjectURL(new Blob([t],{type:n})),r.download=e,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),2e3)}function I(){D();let e=[...s.notes].sort(N),t=``,r=``;e.forEach(e=>{e.page!==r&&(r=e.page,t+=`<div class="pg">${x(e.pageTitle)} <span style="text-transform:none;font-weight:400">(${x(e.page)})</span></div>`),t+=k(e,!0)}),v.innerHTML=`
    <div class="scrim" id="scrim"></div>
    <aside class="panel" role="dialog" aria-modal="true" aria-label="All review notes">
      <header><h2>Review notes (${s.notes.length})</h2><button class="btn sec sm" id="cancel">Close</button></header>
      <div class="body">
        <div class="row"><label for="who">Reviewer</label><input id="who" placeholder="Your name" value="${x(s.reviewer)}"></div>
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
    </aside>`;let i=new Date().toISOString().slice(0,10);m.getElementById(`scrim`).addEventListener(`click`,D),m.getElementById(`cancel`).addEventListener(`click`,D),m.getElementById(`who`).addEventListener(`input`,e=>{s.reviewer=e.target.value,c()}),m.getElementById(`pageNote`).addEventListener(`click`,()=>O(n,`Whole page`)),m.getElementById(`copy`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(P()),C(`Copied: paste it into chat or email`)}catch{F(`review-notes-${i}.md`,P(),`text/markdown`)}}),m.getElementById(`dlmd`).addEventListener(`click`,()=>F(`review-notes-${i}.md`,P(),`text/markdown`)),m.getElementById(`dljson`).addEventListener(`click`,()=>F(`review-notes-${i}.json`,JSON.stringify(s,null,2),`application/json`));let a=m.getElementById(`file`);m.getElementById(`imp`).addEventListener(`click`,()=>a.click()),a.addEventListener(`change`,async()=>{try{let e=JSON.parse(await a.files[0].text()),t=new Set(s.notes.map(e=>e.id)),n=e.notes.filter(e=>e&&e.id&&!t.has(e.id));s.notes.push(...n),c(),L(),I(),C(`Imported ${n.length} notes`)}catch{C(`That file could not be read`)}}),m.getElementById(`clear`).addEventListener(`click`,()=>{s.notes.length&&confirm(`Delete ALL notes on this device? Export first if you need them.`)&&(s.notes=[],c(),L(),I())}),A(I)}function L(){g(`count`).textContent=String(s.notes.length),y.classList.toggle(`on`,b),y.setAttribute(`aria-pressed`,String(b)),y.textContent=b?`Notes mode: ON`:`Add notes`,w()}y.addEventListener(`click`,()=>{b=!b,sessionStorage.setItem(t,b?`1`:`0`),L(),b&&C(`Tap "+ Note" on any section`)}),g(`open`).addEventListener(`click`,I);function R(){f(),document.head.appendChild(h),document.documentElement.appendChild(p),L(),window.addEventListener(`resize`,E),window.addEventListener(`load`,E),new ResizeObserver(E).observe(document.body),setTimeout(E,600),setTimeout(E,1800);let e=location.hash.match(/rn=([^&]+)/);e&&setTimeout(()=>M(decodeURIComponent(e[1])),400)}R();