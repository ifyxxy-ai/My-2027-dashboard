
(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const M = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const AR = [
    { id:'finances', n:'Finances & Savings', s:'Finances', c:'#7EB8DA', l:'#E8F4FA', i:'💎', d:'Stewardship, budgeting, tithes & savings.' },
    { id:'faith', n:'Faith & Spiritual Growth', s:'Faith', c:'#A79EC4', l:'#F3F1F9', i:'🕊️', d:'Prayer, scripture, stillness & gratitude.' },
    { id:'career', n:'Career & Professional', s:'Career', c:'#5395BC', l:'#EBF5FB', i:'💼', d:'Leadership, mastery & career milestones.' },
    { id:'networking', n:'Networking & Relationships', s:'Relationships', c:'#D49CA8', l:'#FBF0F2', i:'🤍', d:'Cherished bonds, family & mentorship.' },
    { id:'health', n:'Health & Wellness', s:'Health', c:'#8CAE99', l:'#EFF6F1', i:'🌿', d:'Vitality, sleep, hydration & gentle care.' },
    { id:'business', n:'Business & Entrepreneurship', s:'Business', c:'#C8A97E', l:'#FAF4EB', i:'✨', d:'Ventures, launches & wise systems.' },
    { id:'home', n:'Home & Lifestyle', s:'Home', c:'#B49F89', l:'#F6F2ED', i:'🏡', d:'Serene sanctuary, rhythms & cozy order.' },
    { id:'growth', n:'Personal Growth & Self-Dev', s:'Growth', c:'#7E9EB8', l:'#EDF3F8', i:'🦋', d:'Reading, wisdom & the woman you are becoming.' }
  ];
  const uid = () => 'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2,6);
  const esc = s => String(s??'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
  const fm = (n, c) => (Number(n)<0?'-':'') + (c||S.meta.cur) + Math.abs(Number(n)||0).toLocaleString();
  const tod = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
  const last7 = () => Array.from({length:7},(_,i)=>{ const d=new Date(); d.setDate(d.getDate()-(6-i)); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; });
  const sha = async s => Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))).map(b=>b.toString(16).padStart(2,'0')).join('');
  const toast = t => { const e=$('toast'); e.textContent=t; e.classList.add('show'); clearTimeout(toast._t); toast._t=setTimeout(()=>e.classList.remove('show'),2600); };

  let S = {
    meta:{ up:new Date().toISOString(), name:'2027 Command Centre', cur:'₦', intent:'Peaceful discipline, grace, financial wisdom & joyful becoming.', pin:'' },
    cats:['Living & Home','Wellness & Beauty','Courses & Books','Tithes & Generosity','Business & Tools','Travel & Lifestyle'],
    aff:{ finances:'I steward resources with calm clarity and generosity.', faith:'I remain rooted in stillness, prayer and peace.', career:'I bring grace and excellence into every room.', networking:'I cultivate sincere, uplifting bonds.', health:'My body is a sacred home I honour with rest and care.', business:'I build value with patience and wise systems.', home:'My home reflects calm order and warmth.', growth:'Every day in 2027 shapes me into a wiser woman.' },
    goals:[
      { id:uid(), a:'finances', t:'long', ti:'Build 2027 Peace-of-Mind Reserve', dl:'2027-12-20', ms:[{id:uid(),tx:'Automate monthly transfer',ok:true},{id:uid(),tx:'Reach mid-year reserve',ok:false}] },
      { id:uid(), a:'faith', t:'long', ti:'Complete 2027 Guided Prayer & Scripture Plan', dl:'2027-12-31', ms:[{id:uid(),tx:'15m morning devotion rhythm',ok:true},{id:uid(),tx:'Mid-year quiet retreat',ok:false}] },
      { id:uid(), a:'health', t:'short', ti:'8k Daily Steps & 7.5h Sleep Rhythm', dl:'2027-04-30', ms:[{id:uid(),tx:'10:00 PM wind-down',ok:true},{id:uid(),tx:'30 days hydration',ok:false}] },
      { id:uid(), a:'growth', t:'long', ti:'Read 18 Transformative Books in 2027', dl:'2027-12-31', ms:[{id:uid(),tx:'Curate Q1 reading list',ok:true},{id:uid(),tx:'Finish 6 books by April',ok:false}] }
    ],
    tasks:[
      { id:uid(), a:'finances', ti:'Set January tithe & savings split', d:'2027-01-03', ok:false },
      { id:uid(), a:'faith', ti:'Write 2027 dedication prayer', d:'2027-01-01', ok:false },
      { id:uid(), a:'home', ti:'Refresh bedroom linens & declutter', d:'2027-01-08', ok:false }
    ],
    evs:[
      { id:uid(), ti:'2027 Vision & Prayer Morning', d:'2027-01-01', tm:'08:30', a:'faith', rem:'Review yearly goals' },
      { id:uid(), ti:'January Budget Alignment', d:'2027-01-05', tm:'18:00', a:'finances', rem:'Income, tithes & savings' },
      { id:uid(), ti:'Wellness Checkup', d:'2027-01-14', tm:'10:00', a:'health', rem:'Morning appointment' }
    ],
    cds:[
      { id:uid(), ti:'2027 New Year Intention Day', d:'2027-01-01T00:00' },
      { id:uid(), ti:'Spring Wellness Retreat', d:'2027-04-16T09:00' },
      { id:uid(), ti:'2027 Birthday Celebration', d:'2027-09-22T18:00' }
    ],
    habits:[
      { id:uid(), ti:'Morning Prayer & Stillness', a:'faith', f:'daily', tg:7, lg:{} },
      { id:uid(), ti:'2L Water & Movement', a:'health', f:'daily', tg:7, lg:{} },
      { id:uid(), ti:'Sunday Sanctuary Reset', a:'home', f:'weekly', tg:4, lg:{} },
      { id:uid(), ti:'Monthly Net Worth Review', a:'finances', f:'monthly', tg:12, lg:{} }
    ],
    bud:{ savT:150000, invT:100000, titT:50000, txs:[
      { id:uid(), m:0, d:'2027-01-01', tp:'income', c:'Salary & Business', am:500000, nt:'January income' },
      { id:uid(), m:0, d:'2027-01-02', tp:'tithe', c:'Tithes & Generosity', am:50000, nt:'10% tithe' },
      { id:uid(), m:0, d:'2027-01-02', tp:'savings', c:'Reserve', am:150000, nt:'Monthly savings' },
      { id:uid(), m:0, d:'2027-01-03', tp:'investment', c:'Investments', am:100000, nt:'Portfolio' },
      { id:uid(), m:0, d:'2027-01-05', tp:'expense', c:'Living & Home', am:120000, nt:'Home essentials' }
    ]},
    jns:[{ id:uid(), d:'2027-01-01', md:'Serene', ti:'Stepping Softly into 2027', bd:'This year I choose clarity over rush, faith over worry, and steady stewardship.', gr:['A fresh chapter in 2027','Peace at home','Supportive circle'] }],
    revs:{ '0':{ w:'Clarified 2027 intentions & budget.', l:'Protect quiet mornings.', n:'Stay consistent.' } },
    vis:[
      { id:uid(), a:'faith', q:'She is clothed with strength and dignity, and laughs without fear of the future.', cp:'Rooted in Grace', im:'' },
      { id:uid(), a:'finances', q:'Wealth flows naturally to a calm, disciplined, and generous mind.', cp:'Abundant Stewardship', im:'' }
    ],
    notes:{}
  };
  const U = { v:'home', cm:'month', cy:2027, cmo:0, cd:'2027-01-01', bm:0, gf:'all', hf:'all', vf:'all', jq:'', rm:'0', cnt:0 };

  const DB = {
    db:null,
    init:()=>new Promise(r=>{ if(!window.indexedDB)return r(); const q=indexedDB.open('LifeDashboard2027DB',1); q.onupgradeneeded=e=>{ const d=e.target.result; if(!d.objectStoreNames.contains('appState'))d.createObjectStore('appState'); if(!d.objectStoreNames.contains('snapshots'))d.createObjectStore('snapshots',{keyPath:'id'}); }; q.onsuccess=e=>{ DB.db=e.target.result; r(); }; q.onerror=()=>r(); }),
    load:()=>new Promise(async r=>{ if(DB.db){ const v=await new Promise(k=>{ const q=DB.db.transaction('appState','readonly').objectStore('appState').get('main'); q.onsuccess=()=>k(q.result); q.onerror=()=>k(null); }); if(v)return r(v); } try{ r(JSON.parse(localStorage.getItem('ld27_fb')||'null')); }catch{ r(null); } }),
    save:s=>new Promise(r=>{ if(DB.db){ const tx=DB.db.transaction('appState','readwrite'); tx.objectStore('appState').put(s,'main'); tx.oncomplete=()=>r(); } try{ const j=JSON.stringify(s); if(j.length<4e6)localStorage.setItem('ld27_fb',j); }catch{} if(!DB.db)r(); }),
    snap:(s,lb)=>new Promise(r=>{ if(!DB.db)return r(); const tx=DB.db.transaction('snapshots','readwrite'); tx.objectStore('snapshots').put({id:'s'+Date.now(),createdAt:new Date().toISOString(),label:lb,data:JSON.parse(JSON.stringify(s))}); tx.oncomplete=()=>r(); }),
    snaps:()=>new Promise(r=>{ if(!DB.db)return r([]); const q=DB.db.transaction('snapshots','readonly').objectStore('snapshots').getAll(); q.onsuccess=()=>r((q.result||[]).sort((a,b)=>b.createdAt.localeCompare(a.createdAt)).slice(0,12)); q.onerror=()=>r([]); })
  };

  const CL = {
    cfg:()=>{ try{ return JSON.parse(localStorage.getItem('life2027_cloud_cfg')||'{}'); }catch{ return {}; } },
    set:c=>localStorage.setItem('life2027_cloud_cfg',JSON.stringify(c)),
    ok:()=>{ const c=CL.cfg(); return Boolean(c.u&&c.k&&c.tk&&c.id); },
    auth:async(m,u,k,em,pw)=>{ u=u.replace(/\/+$/,''); const r=await fetch(u+(m==='su'?'/auth/v1/signup':'/auth/v1/token?grant_type=password'),{method:'POST',headers:{'Content-Type':'application/json','apikey':k},body:JSON.stringify({email:em,password:pw})}); const j=await r.json(); if(!r.ok)throw new Error(j.error_description||j.msg||'Auth failed'); if(!j.access_token)throw new Error('Confirm email then Sign In'); CL.set({u,k,tk:j.access_token,id:j.user.id,em}); },
    push:async s=>{ const c=CL.cfg(); if(!CL.ok())return; const r=await fetch(`${c.u}/rest/v1/user_dashboards?on_conflict=user_id`,{method:'POST',headers:{'Content-Type':'application/json','apikey':c.k,'Authorization':`Bearer ${c.tk}`,'Prefer':'resolution=merge-duplicates'},body:JSON.stringify({user_id:c.id,data:s,updated_at:s.meta.up})}); if(!r.ok)throw new Error('Sync failed'); },
    pull:async()=>{ const c=CL.cfg(); if(!CL.ok())return null; const r=await fetch(`${c.u}/rest/v1/user_dashboards?user_id=eq.${c.id}&select=data,updated_at`,{headers:{'apikey':c.k,'Authorization':`Bearer ${c.tk}`}}); return r.ok?(await r.json())[0]:null; }
  };

  let stT, clT;
  const setSync = (st,tx) => { $('syncDot').className='status-dot'+(st==='s'?' syncing':st==='e'?' error':''); $('syncText').textContent=tx; };
  function commit(){
    S.meta.up=new Date().toISOString(); setSync('s','Saving...'); clearTimeout(stT);
    stT=setTimeout(async()=>{
      await DB.save(S); if(++U.cnt%8===0)await DB.snap(S,'Auto Checkpoint');
      const tm=new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'});
      if(CL.ok()){ clearTimeout(clT); clT=setTimeout(async()=>{ try{ setSync('s','Syncing...'); await CL.push(S); setSync('o','Cloud • '+tm); }catch{ setSync('e','Local • '+tm); } },1e3); }
      else setSync('o','Saved • '+tm);
    },220);
  }

  const AU = {
    ctx:null, g:null, on:false, iv:null, tr:'harp', vol:.35, st:0,
    ch:{ harp:[[261.6,329.6,392,493.8],[220,261.6,329.6,392],[174.6,220,261.6,329.6],[196,246.9,293.6,392]], mist:[[293.6,349.2,440,523.2],[261.6,329.6,392,493.8],[220,261.6,329.6,440],[246.9,293.6,392,440]], starlight:[[196,246.9,293.6,369.9],[174.6,220,261.6,329.6],[164.8,196,246.9,293.6],[196,246.9,329.6,392]] },
    tog(){
      if(AU.on){ AU.on=false; clearInterval(AU.iv); $('musicToggleBtn').textContent='▶'; return; }
      if(!AU.ctx){ AU.ctx=new(window.AudioContext||window.webkitAudioContext)(); AU.g=AU.ctx.createGain(); AU.g.gain.value=AU.vol*.25; const f=AU.ctx.createBiquadFilter(); f.type='lowpass'; f.frequency.value=1100; AU.g.connect(f); f.connect(AU.ctx.destination); }
      if(AU.ctx.state==='suspended')AU.ctx.resume();
      AU.on=true; $('musicToggleBtn').textContent='❚❚';
      const pl=()=>{ if(!AU.on)return; const now=AU.ctx.currentTime, ns=(AU.ch[AU.tr]||AU.ch.harp)[AU.st++%4]; ns.forEach(f=>{ const o=AU.ctx.createOscillator(),g=AU.ctx.createGain(); o.type='sine'; o.frequency.setValueAtTime(f,now); g.gain.setValueAtTime(.0001,now); g.gain.linearRampToValueAtTime(.05,now+1); g.gain.exponentialRampToValueAtTime(.0001,now+3.8); o.connect(g); g.connect(AU.g); o.start(now); o.stop(now+4); }); };
      pl(); AU.iv=setInterval(pl,3800);
    }
  };

  const gp = g => g.ms?.length ? Math.round(g.ms.filter(m=>m.ok).length/g.ms.length*100) : 0;
  const ap = id => { const p=S.goals.filter(g=>g.a===id).map(gp), t=S.tasks.filter(x=>x.a===id); if(t.length)p.push(Math.round(t.filter(x=>x.ok).length/t.length*100)); return p.length?Math.round(p.reduce((a,b)=>a+b,0)/p.length):0; };
  const hs = h => { const l=h.lg||{},ks=Object.keys(l).filter(k=>l[k]); if(h.f==='daily'){ let s=0,d=new Date(); for(let i=0;i<90;i++){ const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; if(l[k])s++; else if(i>0)break; d.setDate(d.getDate()-1); } return {s,p:Math.min(100,Math.round(last7().filter(k=>l[k]).length/(h.tg||7)*100))}; } return {s:ks.length,p:Math.min(100,Math.round(ks.length/(h.tg||4)*100))}; };
  const ring = (p,sz=68,col='#7EB8DA',lb='') => { const r=(sz-12)/2, c=2*Math.PI*r; return `<div class="ring-wrap"><div class="ring-text" style="width:${sz}px;height:${sz}px;"><svg class="ring-svg" width="${sz}" height="${sz}"><circle cx="${sz/2}" cy="${sz/2}" r="${r}" stroke="#EDE7DF" stroke-width="6" fill="none"/><circle cx="${sz/2}" cy="${sz/2}" r="${r}" stroke="${col}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c-(p/100)*c}" fill="none"/></svg><span class="ring-val" style="font-size:${sz>80?'1rem':'.8rem'};">${p}%</span></div>${lb?`<span style="font-size:.72rem;font-weight:600;color:var(--ink-muted);">${esc(lb)}</span>`:''}</div>`; };
  const donut = (segs,lb,val) => { const tot=segs.reduce((a,b)=>a+b.v,0); if(!tot)return `<p style="color:var(--ink-soft);font-size:.85rem;">No records yet.</p>`; const r=58,c=2*Math.PI*r; let acc=0; const p=segs.filter(s=>s.v>0).map(s=>{ const d=s.v/tot*c,o=-acc*c; acc+=s.v/tot; return `<circle cx="80" cy="80" r="${r}" fill="none" stroke="${s.c}" stroke-width="22" stroke-dasharray="${d} ${c-d}" stroke-dashoffset="${o}"/>`; }).join(''); return `<div style="display:flex;align-items:center;gap:18px;flex-wrap:wrap;justify-content:center;"><div style="position:relative;width:160px;height:160px;"><svg width="160" height="160" style="transform:rotate(-90deg)">${p}</svg><div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:.76rem;"><span>${esc(lb)}</span><strong>${esc(val)}</strong></div></div><div style="flex:1;min-width:170px;">${segs.map(s=>`<div class="item-row"><span><i style="display:inline-block;width:9px;height:9px;background:${s.c};border-radius:2px;margin-right:6px;"></i>${esc(s.l)}</span><strong>${fm(s.v)}</strong></div>`).join('')}</div></div>`; };

  setInterval(()=>{ document.querySelectorAll('[data-cd]').forEach(el=>{ const c=S.cds.find(x=>x.id===el.dataset.cd); if(!c)return; const df=Math.max(0,new Date(c.d)-Date.now()), vs=[Math.floor(df/864e5),Math.floor(df%864e5/36e5),Math.floor(df%36e5/6e4),Math.floor(df%6e4/1e3)]; el.querySelectorAll('.cd-num').forEach((n,i)=>n.textContent=vs[i]); }); },1000);

  const rGoal = g => { const a=AR.find(x=>x.id===g.a)||AR[0]; return `<div class="item-row" style="flex-direction:column;align-items:stretch;gap:8px;"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;"><div style="display:flex;align-items:center;gap:10px;">${ring(gp(g),50,a.c)}<div><strong>${esc(g.ti)}</strong><div style="font-size:.74rem;color:var(--ink-muted);">${a.s} • ${g.t} • ${esc(g.dl)}</div></div></div><button class="btn btn-danger sm btn-sm" data-act="dg" data-id="${g.id}">✕</button></div>${(g.ms||[]).map(m=>`<label style="font-size:.8rem;display:flex;gap:7px;align-items:center;"><input type="checkbox" ${m.ok?'checked':''} data-act="tm" data-g="${g.id}" data-m="${m.id}"/> <span style="${m.ok?'text-decoration:line-through;color:var(--ink-soft)':''}">${esc(m.tx)}</span></label>`).join('')}</div>`; };

  function render(){
    const nav=[['home','✨','Command Centre'],['cal','📅','2027 Calendar'],['goals','🎯','Goals & Trackers'],['habits','🦋','Habits & Streaks'],['budget','💎','Budget & Charts'],['vision','🖼️','Vision Board'],['journals','📖','Journals & Reviews']];
    $('sidebarNav').innerHTML=`<div class="nav-group-label">Overview & Tools</div>`+nav.map(x=>`<button class="nav-item ${U.v===x[0]?'active':''}" data-nav="${x[0]}"><span class="nav-icon">${x[1]}</span><span>${x[2]}</span></button>`).join('')+`<div class="nav-group-label">8 Life Pillars</div>`+AR.map(a=>`<button class="nav-item ${U.v==='a:'+a.id?'active':''}" data-nav="a:${a.id}"><span class="nav-dot" style="background:${a.c};"></span><span>${a.s}</span><span style="margin-left:auto;font-size:.72rem;color:var(--ink-soft);">${ap(a.id)}%</span></button>`).join('');
    $('sidebarIntention').textContent=S.meta.intent;
    document.querySelectorAll('.mob-nav-btn').forEach(b=>b.classList.toggle('active', b.dataset.nav===U.v || (b.dataset.nav==='calendar'&&U.v==='cal')));
    const mc=$('mainContent');

    if(U.v==='home'){
      $('pageTitle').textContent=S.meta.name; $('pageSubtitle').textContent='Peaceful discipline & whole-life clarity';
      const td=tod(), dh=S.habits.filter(h=>h.f==='daily'), hp=dh.length?Math.round(dh.filter(h=>h.lg?.[td]).length/dh.length*100):0, gpAll=S.goals.length?Math.round(S.goals.reduce((s,g)=>s+gp(g),0)/S.goals.length):0;
      const inc=S.bud.txs.filter(t=>t.tp==='income').reduce((a,b)=>a+Number(b.am),0), sav=S.bud.txs.filter(t=>['savings','investment','tithe'].includes(t.tp)).reduce((a,b)=>a+Number(b.am),0);
      mc.innerHTML=`
        <section class="hero-banner"><div style="flex:1;min-width:240px;"><div style="display:flex;align-items:center;gap:8px;margin-bottom:8px;"><span class="butterfly-icon" style="width:24px;height:24px;"><svg width="24" height="24"><use href="#sky-butterfly"/></svg></span><span class="badge" style="background:var(--sky-light);color:var(--sky-deep);">2027 Yearly Overview</span></div><p class="hero-quote">“${esc(S.meta.intent)}”</p><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;"><button class="btn btn-primary btn-sm" data-act="eint">Edit Intention</button><button class="btn btn-outline btn-sm" data-act="ag">+ Goal</button><button class="btn btn-outline btn-sm" data-act="ae">+ Event</button><button class="btn btn-outline btn-sm" data-act="atx">+ Budget</button></div></div><div class="hero-rings">${ring(gpAll,82,'#7EB8DA','2027 Goals')}${ring(hp,82,'#8CAE99','Habits')}${ring(inc?Math.min(100,Math.round(sav/inc*100)):0,82,'#A79EC4','Saved')}</div></section>
        <section class="grid grid-4" style="margin-bottom:18px;">${AR.map(a=>`<div class="card" style="cursor:pointer;padding:14px;" data-nav="a:${a.id}"><div style="display:flex;justify-content:space-between;align-items:center;"><div><span style="font-size:1.2rem;">${a.i}</span><h3 style="font-size:1.05rem;margin-top:3px;">${a.s}</h3><div style="font-size:.74rem;color:var(--ink-muted);">${S.goals.filter(g=>g.a===a.id).length} goals</div></div>${ring(ap(a.id),54,a.c)}</div></div>`).join('')}</section>
        <div class="card"><div class="card-header"><h2 class="card-title">⏳ Live 2027 Countdowns</h2><button class="btn btn-soft btn-sm" data-act="acd">+ Add</button></div><div class="grid grid-3">${S.cds.map(c=>{const df=Math.max(0,new Date(c.d)-Date.now());return `<div class="countdown-card" data-cd="${c.id}"><div style="display:flex;justify-content:space-between;"><strong>${esc(c.ti)}</strong><button data-act="dcd" data-id="${c.id}">✕</button></div><div class="cd-grid"><div class="cdb cd-box"><div class="cd-num">${Math.floor(df/864e5)}</div><div class="cd-lbl">Days</div></div><div class="cdb cd-box"><div class="cd-num">${Math.floor(df%864e5/36e5)}</div><div class="cd-lbl">Hrs</div></div><div class="cdb cd-box"><div class="cd-num">${Math.floor(df%36e5/6e4)}</div><div class="cd-lbl">Min</div></div><div class="cdb cd-box"><div class="cd-num">${Math.floor(df%6e4/1e3)}</div><div class="cd-lbl">Sec</div></div></div></div>`;}).join('')}</div></div>`;
    }
    else if(U.v.startsWith('a:')){
      const id=U.v.split(':')[1], a=AR.find(x=>x.id===id)||AR[0];
      $('pageTitle').textContent=`$
      {a.i} ${a.n}`; $('pageSubtitle').textContent=a.d;
  mc.innerHTML=`
    <section class="hero-banner" style="background:linear-gradient(135deg,#fff,${a.l});"><div style="flex:1;"><span class="badge" style="background:#fff;margin-bottom:6px;">${a.i} ${a.n}</span><p class="hero-quote">“${esc(S.aff[id]||a.d)}”</p><div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap;"><button class="btn btn-primary btn-sm" data-act="atk" data-a="${id}">+ Task</button><button class="btn btn-outline btn-sm" data-act="ag" data-a="${id}">+ Goal</button><button class="btn btn-outline btn-sm" data-act="eaff" data-a="${id}">Edit Affirmation</button></div></div>${ring(ap(id),90,a.c,'Mastery')}</section>
    <div class="grid grid-2" style="margin-bottom:16px;"><div class="card"><div class="card-header"><h2 class="card-title">✓ Tasks</h2><button class="btn btn-soft btn-sm" data-act="atk" data-a="${id}">+</button></div>${S.tasks.filter(t=>t.a===id).map(t=>`<div class="item-row"><div style="display:flex;gap:8px;align-items:center;"><button class="check-circle ${t.ok?'checked':''}" data-act="ttk" data-id="${t.id}">${t.ok?'✓':''}</button><span style="${t.ok?'text-decoration:line-through;opacity:.55':''}">${esc(t.ti)}</span></div><button data-act="dtk" data-id="${t.id}">✕</button></div>`).join('')||'<p style="color:var(--ink-soft);">No tasks yet.</p>'}</div>
    <div class="card"><div class="card-header"><h2 class="card-title">🎯 Goals</h2><button class="btn btn-soft btn-sm" data-act="ag" data-a="${id}">+</button></div>${S.goals.filter(g=>g.a===id).map(rGoal).join('')||'<p style="color:var(--ink-soft);">No goals yet.</p>'}</div></div>
    <div class="card"><div class="card-header"><h2 class="card-title">📝 ${a.s} Sanctuary Notes (Prayers, Contacts, Wellness, Ideas)</h2></div><textarea class="textarea" data-act="anote" data-a="${id}" placeholder="Write notes, prayers, contacts, or books for ${a.s}...">${esc(S.notes[id]||'')}</textarea></div>`;
}
else if(U.v==='cal'||U.v==='calendar'){
  $('pageTitle').textContent='2027 Interactive Calendar'; $('pageSubtitle').textContent='Monthly, weekly & daily views';
  const fd=new Date(U.cy,U.cmo,1).getDay(), dm=new Date(U.cy,U.cmo+1,0).getDate(); let b='';
  if(U.cm==='month'){
    const cs=Array.from({length:fd},()=>`<div class="cal-cell muted"></div>`);
    for(let d=1;d<=dm;d++){ const ds=`${U.cy}-${String(U.cmo+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`, evs=S.evs.filter(e=>e.d===ds); cs.push(`<div class="cal-cell ${U.cd===ds?'selected':''}" data-act="cdy" data-d="${ds}"><div class="cal-day-num"><span>${d}</span></div>${evs.slice(0,2).map(e=>`<div class="cal-event-chip" style="background:var(--sky-light);">${esc(e.ti)}</div>`).join('')}</div>`); }
    b=`<div class="cal-grid">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(w=>`<div class="cal-head">${w}</div>`).join('')}${cs.join('')}</div>`;
  }else if(U.cm==='week'){
    const s=new Date(U.cd+'T00:00:00'); s.setDate(s.getDate()-s.getDay());
    b=`<div class="cal-grid">${Array.from({length:7},(_,i)=>{ const c=new Date(s); c.setDate(s.getDate()+i); const ds=`${c.getFullYear()}-${String(c.getMonth()+1).padStart(2,'0')}-${String(c.getDate()).padStart(2,'0')}`; return `<div class="cal-cell ${U.cd===ds?'selected':''}" style="min-height:170px;" data-act="cdy" data-d="${ds}"><div class="cal-day-num"><span>${c.getDate()}</span></div>${S.evs.filter(e=>e.d===ds).map(e=>`<div class="cal-event-chip" style="background:var(--sky-light);white-space:normal;">${esc(e.ti)}</div>`).join('')}</div>`; }).join('')}</div>`;
  }else b=S.evs.filter(e=>e.d===U.cd).map(e=>`<div class="item-row"><div><strong>${esc(e.tm||'All day')} — ${esc(e.ti)}</strong><div style="font-size:.78rem;color:var(--ink-muted);">${esc(e.rem)}</div></div><button data-act="de" data-id="${e.id}">✕</button></div>`).join('')||`<p style="color:var(--ink-soft);">No events on ${U.cd}</p>`;
  mc.innerHTML=`<div class="card" style="margin-bottom:16px;"><div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:12px;"><div style="display:flex;gap:8px;align-items:center;"><button class="btn btn-outline btn-sm" data-act="cp">←</button><strong>${M[U.cmo]} ${U.cy}</strong><button class="btn btn-outline btn-sm" data-act="cn">→</button></div><div class="pill-tabs">${['month','week','day'].map(m=>`<button class="pill-tab ${U.cm===m?'active':''}" data-act="cmode" data-m="${m}">${m}</button>`).join('')}</div><button class="btn btn-primary btn-sm" data-act="ae">+ Event (${U.cd})</button></div>${b}</div><div class="card"><div class="card-header"><h2 class="card-title">📌 Events on ${U.cd}</h2></div>${S.evs.filter(e=>e.d===U.cd).map(e=>`<div class="item-row"><span><strong>${esc(e.ti)}</strong> (${esc(e.tm)})</span><button data-act="de" data-id="${e.id}">✕</button></div>`).join('')||'<p style="color:var(--ink-soft);">Tap any day or + Event.</p>'}</div>`;
}
else if(U.v==='goals'){
  $('pageTitle').textContent='2027 Goals & Circular Trackers'; $('pageSubtitle').textContent='Short-term & long-term milestones';
  const ls=U.gf==='all'?S.goals:S.goals.filter(g=>g.a===U.gf);
  mc.innerHTML=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div class="pill-tabs"><button class="pill-tab ${U.gf==='all'?'active':''}" data-act="fg" data-v="all">All</button>${AR.map(a=>`<button class="pill-tab ${U.gf===a.id?'active':''}" data-act="fg" data-v="${a.id}">${a.s}</button>`).join('')}</div><button class="btn btn-primary btn-sm" data-act="ag">+ Goal</button></div><div class="grid grid-2">${ls.map(g=>`<div class="card">${rGoal(g)}</div>`).join('')}</div>`;
}
else if(U.v==='habits'){
  $('pageTitle').textContent='Habit Tracker & Streaks'; $('pageSubtitle').textContent='Daily, weekly & monthly consistency';
  const l7=last7(), ls=U.hf==='all'?S.habits:S.habits.filter(h=>h.f===U.hf);
  mc.innerHTML=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div class="pill-tabs">${['all','daily','weekly','monthly'].map(x=>`<button class="pill-tab ${U.hf===x?'active':''}" data-act="fh" data-v="${x}">${x}</button>`).join('')}</div><button class="btn btn-primary btn-sm" data-act="ah">+ Habit</button></div><div class="card">${ls.map(h=>{const st=hs(h),a=AR.find(x=>x.id===h.a)||AR[0],ds=h.f==='daily'?l7.map(d=>`<button class="habit-dot ${h.lg?.[d]?'done':''}" data-act="th" data-id="${h.id}" data-d="${d}">${h.lg?.[d]?'✓':d.slice(8)}</button>`).join(''):h.f==='weekly'?[1,2,3,4].map(w=>`<button class="habit-dot ${h.lg?.['W'+w]?'done':''}" data-act="th" data-id="${h.id}" data-d="W${w}">W${w}</button>`).join(''):M.map((m,i)=>`<button class="habit-dot ${h.lg?.['M'+i]?'done':''}" data-act="th" data-id="${h.id}" data-d="M${i}" style="width:30px;font-size:.62rem;">${m.slice(0,3)}</button>`).join('');return `<div class="item-row" style="flex-wrap:wrap;"><div style="display:flex;align-items:center;gap:10px;">${ring(st.p,48,a.c)}<div><strong>${esc(h.ti)}</strong><div style="font-size:.73rem;color:var(--ink-muted);">${h.f} • 🔥 ${st.s}</div></div></div><div class="habit-dots" style="flex-wrap:wrap;">${ds}<button class="btn btn-danger btn-sm" data-act="dh" data-id="${h.id}">✕</button></div></div>`;}).join('')}</div>`;
}
else if(U.v==='budget'){
  $('pageTitle').textContent='Budget Planner & Spending Charts'; $('pageSubtitle').textContent='Income, expenses, savings, tithes & investments';
  const tx=U.bm===-1?S.bud.txs:S.bud.txs.filter(t=>t.m===U.bm), sm=tp=>tx.filter(t=>t.tp===tp).reduce((a,b)=>a+Number(b.am),0);
  const inc=sm('income'), exp=sm('expense'), sav=sm('savings'), tit=sm('tithe'), inv=sm('investment');
  const bars=M.map((m,i)=>{const t=S.bud.txs.filter(x=>x.m===i),iv=t.filter(x=>x.tp==='income').reduce((a,b)=>a+Number(b.am),0),ev=t.filter(x=>x.tp==='expense').reduce((a,b)=>a+Number(b.am),0);return `<div style="display:flex;flex-direction:column;align-items:center;gap:4px;"><div style="display:flex;align-items:flex-end;gap:2px;height:110px;"><div style="width:8px;height:${Math.max(3,Math.min(108,Math.round(iv/Math.max(1,inc)*108)))}px;background:#7EB8DA;border-radius:3px 3px 0 0;"></div><div style="width:8px;height:${Math.max(3,Math.min(108,Math.round(ev/Math.max(1,inc)*108)))}px;background:#D49CA8;border-radius:3px 3px 0 0;"></div></div><span style="font-size:.66rem;color:var(--ink-muted);">${m.slice(0,3)}</span></div>`;}).join('');
  mc.innerHTML=`
    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div style="display:flex;gap:8px;"><select class="select" style="width:auto;" data-act="bm"><option value="-1" ${U.bm===-1?'selected':''}>Full Year 2027</option>${M.map((m,i)=>`<option value="${i}" ${U.bm===i?'selected':''}>${m} 2027</option>`).join('')}</select><button class="btn btn-outline btn-sm" data-act="btg">Currency (${esc(S.meta.cur)})</button></div><button class="btn btn-primary btn-sm" data-act="atx">+ Record</button></div>
    <div class="grid grid-4" style="margin-bottom:14px;"><div class="card"><small>Income</small><div style="font-size:1.35rem;font-weight:700;color:var(--sky-deep);">${fm(inc)}</div></div><div class="card"><small>Expenses</small><div style="font-size:1.35rem;font-weight:700;color:var(--rose);">${fm(exp)}</div></div><div class="card"><small>Saved/Invest/Tithe</small><div style="font-size:1.35rem;font-weight:700;color:var(--sage);">${fm(sav+inv+tit)}</div></div><div class="card"><small>Balance</small><div style="font-size:1.35rem;font-weight:700;">${fm(inc-exp-sav-inv-tit)}</div></div></div>
    <div class="grid grid-2" style="margin-bottom:14px;"><div class="card"><div class="card-header"><h2 class="card-title">🍩 Allocation Chart</h2></div>${donut([{l:'Expenses',v:exp,c:'#D49CA8'},{l:'Savings',v:sav,c:'#7EB8DA'},{l:'Investments',v:inv,c:'#8CAE99'},{l:'Tithes',v:tit,c:'#A79EC4'}],'Outflow',fm(exp+sav+inv+tit))}</div><div class="card"><div class="card-header"><h2 class="card-title">📊 2027 Cashflow</h2></div><div style="display:grid;grid-template-columns:repeat(12,1fr);gap:4px;align-items:end;">${bars}</div></div></div>
    <div class="card"><div class="card-header"><h2 class="card-title">📒 Financial Records</h2></div>${tx.map(t=>`<div class="item-row"><div><strong>${esc(t.c)}</strong> <span class="badge">${t.tp}</span><div style="font-size:.74rem;color:var(--ink-muted);">${t.d} • ${esc(t.nt)}</div></div><div><strong>${fm(t.am)}</strong> <button data-act="dtx" data-id="${t.id}">✕</button></div></div>`).join('')}</div>`;
}
else if(U.v==='vision'){
  $('pageTitle').textContent='2027 Vision Board'; $('pageSubtitle').textContent='Upload images & inspirational quotes';
  const ls=U.vf==='all'?S.vis:S.vis.filter(v=>v.a===U.vf);
  mc.innerHTML=`<div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;"><div class="pill-tabs"><button class="pill-tab ${U.vf==='all'?'active':''}" data-act="fv" data-v="all">All</button>${AR.map(a=>`<button class="pill-tab ${U.vf===a.id?'active':''}" data-act="fv" data-v="${a.id}">${a.s}</button>`).join('')}</div><button class="btn btn-primary btn-sm" data-act="av">+ Vision Card</button></div><div class="vision-grid">${ls.map(v=>{const a=AR.find(x=>x.id===v.a)||AR[0];return `<div class="vision-card"><div class="vision-img-wrap" style="background:${a.l};">${v.im?`<img src="${v.im}"/>`:`<span class="bf butterfly-icon"><svg width="42" height="42"><use href="#sky-butterfly"/></svg></span>`}<label class="btn btn-outline btn-sm" style="position:absolute;bottom:8px;right:8px;background:rgba(255,255,255,.92);cursor:pointer;">📷 Upload<input type="file" accept="image/*" data-act="uv" data-id="${v.id}" style="display:none"/></label></div><div class="vision-body"><div><span class="badge" style="background:${a.l};margin-bottom:6px;">${a.s}</span><div class="vision-quote">“${esc(v.q)}”</div></div><div style="display:flex;justify-content:space-between;font-size:.76rem;color:var(--ink-muted);"><span>${esc(v.cp)}</span><button data-act="dv" data-id="${v.id}">✕</button></div></div></div>`;}).join('')}</div>`;
}
else if(U.v==='journals'){
  $('pageTitle').textContent='Personal Journals & Monthly Reviews'; $('pageSubtitle').textContent='Dated entries, gratitude & monthly check-ins';
  const q=U.jq.toLowerCase(), rm=S.revs[U.rm]||{w:'',l:'',n:''};
  const ls=S.jns.filter(j=>!q||(j.ti+j.bd).toLowerCase().includes(q)).slice().sort((a,b)=>b.d.localeCompare(a.d));
  mc.innerHTML=`<div class="grid grid-2"><div><div class="card" style="display:flex;gap:8px;margin-bottom:14px;"><input id="js" class="input" placeholder="Search memories..." value="${esc(U.jq)}"/><button class="btn btn-primary btn-sm" data-act="aj">+ Entry</button></div>${ls.map(j=>`<div class="card" style="margin-bottom:12px;"><div style="display:flex;justify-content:space-between;"><span class="badge">${j.d} • ${esc(j.md)}</span><button data-act="dj" data-id="${j.id}">✕</button></div><h3 style="margin:6px 0;">${esc(j.ti)}</h3><p style="font-size:.88rem;color:var(--ink-muted);white-space:pre-wrap;">${esc(j.bd)}</p>${j.gr?.length?`<div style="margin-top:8px;font-size:.8rem;"><strong>Gratitude:</strong> ${j.gr.map(esc).join(' • ')}</div>`:''}</div>`).join('')}</div><div class="card" style="align-self:start;"><div class="card-header"><h2 class="card-title">🌙 Monthly Review</h2><select class="select" style="width:auto;" data-act="rm">${M.map((m,i)=>`<option value="${i}" ${U.rm===String(i)?'selected':''}>${m}</option>`).join('')}</select></div><form id="rmf"><div class="field"><label>Wins</label><textarea id="rw" class="textarea">${esc(rm.w)}</textarea></div><div class="field"><label>Lessons</label><textarea id="rl" class="textarea">${esc(rm.l)}</textarea></div><div class="field"><label>Next Focus</label><textarea id="rn" class="textarea">${esc(rm.n)}</textarea></div><button class="btn btn-primary btn-sm">Save Review</button></form></div></div>`;
}
    

  const om=(t,h)=>{ $('modalTitle').textContent=t; $('modalBody').innerHTML=h; $('modalBackdrop').classList.add('open'); }, cm=()=>$('modalBackdrop').classList.remove('open');
  const dl=(n,c,m='text/plain')=>{ const b=new Blob([c],{type:m}),a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=n; a.click(); };

  document.addEventListener('click', async e => {
    const nv=e.target.closest('[data-nav]');
    if(nv){ U.v=nv.dataset.nav; $('sidebar').classList.remove('open'); $('sidebarOverlay').classList.remove('open'); render(); return; }
    const el=e.target.closest('[data-act],[data-action]'); if(!el)return; const a=el.dataset.act||el.dataset.action;
    if(a==='toggle-sidebar'){ $('sidebar').classList.toggle('open'); $('sidebarOverlay').classList.toggle('open'); }
    else if(a==='close-sidebar'){ $('sidebar').classList.remove('open'); $('sidebarOverlay').classList.remove('open'); }
    else if(a==='toggle-music')AU.tog();
    else if(a==='close-modal')cm();
    else if(a==='lock-app'){ if(!S.meta.pin){ toast('Set PIN in Sync & Backup first'); return; } $('lockScreen').classList.add('active'); }
    else if(a==='eint')om('2027 Intention',`<form id="fint"><div class="field"><label>Title</label><input id="fnm" class="input" value="${esc(S.meta.name)}"/></div><div class="field"><label>Intention</label><textarea id="fin" class="textarea">${esc(S.meta.intent)}</textarea></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
    else if(a==='eaff')om('Edit Affirmation',`<form id="faff" data-a="${el.dataset.a}"><textarea id="fa" class="textarea">${esc(S.aff[el.dataset.a]||'')}</textarea><button class="btn btn-primary" style="width:100%">Save</button></form>`);
    else if(a==='ag')om('New Goal',`<form id="fg"><div class="field"><label>Goal</label><input id="gti" class="input" required/></div><div class="field"><label>Pillar</label><select id="ga" class="select">${AR.map(x=>`<option value="${x.id}" ${(el.dataset.a||'growth')===x.id?'selected':''}>${x.n}</option>`).join('')}</select></div><div class="field"><label>Type</label><select id="gt" class="select"><option value="long">Long-Term</option><option value="short">Short-Term</option></select></div><div class="field"><label>Deadline</label><input id="gdl" type="date" class="input" value="2027-12-31"/></div><div class="field"><label>Milestones (one per line)</label><textarea id="gms" class="textarea"></textarea></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
else if(a==='dg'){ S.goals=S.goals.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='atk')om('New Task',`<form id="ftk"><div class="field"><label>Task</label><input id="tti" class="input" required/></div><div class="field"><label>Pillar</label><select id="ta" class="select">${AR.map(x=>`<option value="${x.id}" ${(el.dataset.a||'growth')===x.id?'selected':''}>${x.n}</option>`).join('')}</select></div><button class="btn btn-primary" style="width:100%">Add</button></form>`);
else if(a==='ttk'){ const t=S.tasks.find(x=>x.id===el.dataset.id); if(t){ t.ok=!t.ok; commit(); render(); } }
else if(a==='dtk'){ S.tasks=S.tasks.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='ae')om('New Event',`<form id="fe"><div class="field"><label>Title</label><input id="eti" class="input" required/></div><div class="field"><label>Date</label><input id="ed" type="date" class="input" value="${U.cd}"/></div><div class="field"><label>Time</label><input id="etm" type="time" class="input" value="09:00"/></div><div class="field"><label>Pillar</label><select id="ea" class="select">${AR.map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</select></div><div class="field"><label>Reminder</label><input id="er" class="input"/></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
else if(a==='de'){ S.evs=S.evs.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='cp'){ if(U.cmo===0){ U.cmo=11; U.cy--; }else U.cmo--; render(); }
else if(a==='cn'){ if(U.cmo===11){ U.cmo=0; U.cy++; }else U.cmo++; render(); }
else if(a==='cmode'){ U.cm=el.dataset.m; render(); } else if(a==='cdy'){ U.cd=el.dataset.d; render(); }
else if(a==='acd')om('New Countdown',`<form id="fcd"><div class="field"><label>Title</label><input id="cti" class="input" required/></div><div class="field"><label>Date & Time</label><input id="cdt" type="datetime-local" class="input" value="2027-06-01T09:00"/></div><button class="btn btn-primary" style="width:100%">Start</button></form>`);
else if(a==='dcd'){ S.cds=S.cds.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='ah')om('New Habit',`<form id="fh"><div class="field"><label>Habit</label><input id="hti" class="input" required/></div><div class="field"><label>Pillar</label><select id="ha" class="select">${AR.map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</select></div><div class="field"><label>Frequency</label><select id="hf" class="select"><option value="daily">Daily</option><option value="weekly">Weekly</option><option value="monthly">Monthly</option></select></div><button class="btn btn-primary" style="width:100%">Create</button></form>`);
else if(a==='th'){ const h=S.habits.find(x=>x.id===el.dataset.id); if(h){ h.lg=h.lg||{}; h.lg[el.dataset.d]=!h.lg[el.dataset.d]; commit(); render(); } }
else if(a==='dh'){ S.habits=S.habits.filter(x=>x.id!==el.dataset.id); commit(); render(); }
  else if(a==='atx')om('Add Record',`<form id="ftx"><div class="field"><label>Type</label><select id="xtp" class="select"><option value="income">Income</option><option value="expense">Expense</option><option value="savings">Savings</option><option value="tithe">Tithe</option><option value="investment">Investment</option></select></div><div class="field"><label>Amount</label><input id="xam" type="number" step="any" class="input" required/></div><div class="field"><label>Date</label><input id="xdt" type="date" class="input" value="2027-${String(Math.max(0,U.bm)+1).padStart(2,'0')}-05"/></div><div class="field"><label>Category</label><input id="xct" class="input" list="cl" required/><datalist id="cl">${S.cats.map(c=>`<option value="${esc(c)}">`).join('')}</datalist></div><div class="field"><label>Note</label><input id="xnt" class="input"/></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
else if(a==='dtx'){ S.bud.txs=S.bud.txs.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='btg')om('Currency',`<form id="fbt"><div class="field"><label>Currency Symbol (₦, $, £)</label><input id="bc" class="input" value="${esc(S.meta.cur)}"/></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
else if(a==='av')om('Add Vision Card',`<form id="fv"><div class="field"><label>Pillar</label><select id="va" class="select">${AR.map(x=>`<option value="${x.id}">${x.n}</option>`).join('')}</select></div><div class="field"><label>Quote</label><textarea id="vq" class="textarea" required></textarea></div><div class="field"><label>Caption</label><input id="vc" class="input"/></div><button class="btn btn-primary" style="width:100%">Add</button></form>`);
else if(a==='dv'){ S.vis=S.vis.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='aj')om('New Journal Entry',`<form id="fj"><div class="field"><label>Date</label><input id="jd" type="date" class="input" value="${tod()}"/></div><div class="field"><label>Mood</label><input id="jmd" class="input" value="Serene"/></div><div class="field"><label>Title</label><input id="jti" class="input" required/></div><div class="field"><label>Reflection</label><textarea id="jbd" class="textarea" required></textarea></div><div class="field"><label>Gratitude (comma separated)</label><input id="jgr" class="input"/></div><button class="btn btn-primary" style="width:100%">Save</button></form>`);
else if(a==='dj'){ S.jns=S.jns.filter(x=>x.id!==el.dataset.id); commit(); render(); }
else if(a==='open-categories')om('Custom Categories',`<form id="fct" style="display:flex;gap:8px;margin-bottom:12px;"><input id="cnm" class="input" placeholder="Category name" required/><button class="btn btn-primary btn-sm">+</button></form>${S.cats.map((c,i)=>`<div class="item-row"><span>${esc(c)}</span><button data-act="dct" data-i="${i}">✕</button></div>`).join('')}`);
else if(a==='dct'){ S.cats.splice(el.dataset.i,1); commit(); document.querySelector('[data-action="open-categories"]').click(); }
else if(a==='open-backup'){
  const sn=await DB.snaps(), cf=CL.cfg();
  om('Backup, Cloud Sync & Privacy Lock',`
    <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;"><button class="btn btn-primary btn-sm" data-act="exj">📦 Full Backup (.json)</button><button class="btn btn-outline btn-sm" data-act="exc">💎 Budget (.csv)</button><button class="btn btn-outline btn-sm" data-act="exi">📅 Calendar (.ics)</button><label class="btn btn-outline btn-sm">♻️ Restore<input type="file" accept=".json" data-act="imj" style="display:none"/></label></div>
    <div style="margin-bottom:12px;"><strong>Local Snapshots (${sn.length})</strong>${sn.map(s=>`<div class="item-row"><small>${new Date(s.createdAt).toLocaleString()}</small><button class="btn btn-soft btn-sm" data-act="rsn" data-id="${s.id}">Restore</button></div>`).join('')}</div>
    <h3 style="margin:8px 0;">Privacy Passcode</h3><form id="fpn" style="display:flex;gap:8px;margin-bottom:12px;"><input id="pn" type="password" class="input" placeholder="PIN (blank=disable)"/><button class="btn btn-primary btn-sm">Save</button></form>
    <h3 style="margin:8px 0;">Cloud Sync (Supabase)</h3>
    ${CL.ok()?`<div class="item-row"><span>${esc(cf.em)}</span><button class="btn btn-primary btn-sm" data-act="csy">Sync Now</button></div>`:`<form id="fcl"><input id="cu" class="input" placeholder="Supabase URL" value="${esc(cf.u||'')}" style="margin-bottom:6px;" required/><input id="ck" class="input" placeholder="Anon Key" value="${esc(cf.k||'')}" style="margin-bottom:6px;" required/><input id="ce" type="email" class="input" placeholder="Email" style="margin-bottom:6px;" required/><input id="cpw" type="password" class="input" placeholder="Password" style="margin-bottom:8px;" required/><button class="btn btn-primary btn-sm">Sign In & Sync</button> <button type="button" class="btn btn-outline btn-sm" data-act="csu">Create Account</button></form>`}
  `);
}
else if(a==='exj')dl(`2027-backup-${tod()}.json`,JSON.stringify(S),'application/json');
else if(a==='exc')dl(`2027-budget-${tod()}.csv`,'Date,Type,Category,Amount,Note\n'+S.bud.txs.map(t=>`${t.d},${t.tp},"${t.c}",${t.am},"${t.nt}"`).join('\n'));
else if(a==='exi')dl(`2027-cal-${tod()}.ics`,'BEGIN:VCALENDAR\nVERSION:2.0\n'+S.evs.map(e=>`BEGIN:VEVENT\nDTSTART;VALUE=DATE:${e.d.replace(/-/g,'')}\nSUMMARY:${e.ti}\nEND:VEVENT`).join('\n')+'\nEND:VCALENDAR');
else if(a==='rsn'){ const s=(await DB.snaps()).find(x=>x.id===el.dataset.id); if(s){ S=s.data; await DB.save(S); cm(); render(); toast('Restored!'); } }
else if(a==='csu'){ try{ await CL.auth('su',$('cu').value,$('ck').value,$('ce').value,$('cpw').value); await CL.push(S); toast('Synced!'); cm(); }catch(er){ toast(er.message); } }
else if(a==='csy'){ try{ const r=await CL.pull(); if(r?.updated_at>S.meta.up){ S=r.data; await DB.save(S); render(); }else await CL.push(S); toast('Synced!'); }catch(er){ toast(er.message); } }
else if(a==='fg'){ U.gf=el.dataset.v; render(); } else if(a==='fh'){ U.hf=el.dataset.v; render(); } else if(a==='fv'){ U.vf=el.dataset.v; render(); }
    
 });

  document.addEventListener('submit', async e => {
    e.preventDefault(); const id=e.target.id;
    if(id==='unlockForm'){ if(await sha($('unlockInput').value)===S.meta.pin){ $('lockScreen').classList.remove('active'); $('unlockError').textContent=''; }else $('unlockError').textContent='Wrong passcode'; }
    else if(id==='fint'){ S.meta.name=$('fnm').value; S.meta.intent=$('fin').value; commit(); cm(); render(); }
    else if(id==='faff'){ S.aff[e.target.dataset.a]=$('fa').value; commit(); cm(); render(); }
    else if(id==='fg'){ S.goals.push({id:uid(),ti:$('gti').value,a:$('ga').value,t:$('gt').value,dl:$('gdl').value,ms:$('gms').value.split('\n').filter(Boolean).map(tx=>({id:uid(),tx,ok:false}))}); commit(); cm(); render(); }
    else if(id==='ftk'){ S.tasks.push({id:uid(),ti:$('tti').value,a:$('ta').value,d:'2027',ok:false}); commit(); cm(); render(); }
    else if(id==='fe'){ S.evs.push({id:uid(),ti:$('eti').value,d:$('ed').value,tm:$('etm').value,a:$('ea').value,rem:$('er').value}); U.cd=$('ed').value; commit(); cm(); render(); }
    else if(id==='fcd'){ S.cds.push({id:uid(),ti:$('cti').value,d:$('cdt').value}); commit(); cm(); render(); }
    else if(id==='fh'){ S.habits.push({id:uid(),ti:$('hti').value,a:$('ha').value,f:$('hf').value,tg:$('hf').value==='daily'?7:4,lg:{}}); commit(); cm(); render(); }
    else if(id==='ftx'){ const d=$('xdt').value; S.bud.txs.push({id:uid(),m:Math.max(0,parseInt(d.slice(5,7))-1),d,tp:$('xtp').value,c:$('xct').value,am:Number($('xam').value),nt:$('xnt').value}); commit(); cm(); render(); }
    else if(id==='fbt'){ S.meta.cur=$('bc').value||'₦'; commit(); cm(); render(); }
    
      else if(id==='fv'){ S.vis.push({id:uid(),a:$('va').value,q:$('vq').value,cp:$('vc').value,im:''}); commit(); cm(); render(); }
else if(id==='fj'){ S.jns.push({id:uid(),d:$('jd').value,md:$('jmd').value,ti:$('jti').value,bd:$('jbd').value,gr:$('jgr').value.split(',').map(x=>x.trim()).filter(Boolean)}); commit(); cm(); render(); }
else if(id==='rmf'){ S.revs[U.rm]={w:$('rw').value,l:$('rl').value,n:$('rn').value}; commit(); toast('Review saved!'); }
else if(id==='fct'){ S.cats.push($('cnm').value); commit(); document.querySelector('[data-action="open-categories"]').click(); }
else if(id==='fpn'){ S.meta.pin=$('pn').value?await sha($('pn').value):''; commit(); cm(); toast('Privacy Lock updated!'); }
else if(id==='fcl'){ try{ await CL.auth('si',$('cu').value,$('ck').value,$('ce').value,$('cpw').value); const r=await CL.pull(); if(r?.updated_at>S.meta.up){ S=r.data; await DB.save(S); render(); }else await CL.push(S); toast('Cloud synced!'); cm(); }catch(er){ toast(er.message); } }
      

  });

  document.addEventListener('change', async e => {
    const t=e.target, a=t.dataset.act;
    if(t.id==='musicTrackSelect')AU.tr=t.value;
    else if(a==='tm'){ const g=S.goals.find(x=>x.id===t.dataset.g), m=g?.ms.find(x=>x.id===t.dataset.m); if(m){ m.ok=t.checked; commit(); render(); } }
    else if(a==='bm'){ U.bm=parseInt(t.value); render(); } else if(a==='rm'){ U.rm=t.value; render(); }
    else if(a==='uv'){ const f=t.files[0]; if(!f)return; const r=new FileReader(),i=new Image(); r.onload=ev=>{ i.onload=()=>{ const s=Math.min(1,700/i.width),c=document.createElement('canvas'); c.width=i.width*s; c.height=i.height*s; c.getContext('2d').drawImage(i,0,0,c.width,c.height); const v=S.vis.find(x=>x.id===t.dataset.id); if(v){ v.im=c.toDataURL('image/jpeg',.78); commit(); render(); toast('Photo uploaded!'); } }; i.src=ev.target.result; }; r.readAsDataURL(f); }
    else if(a==='imj'){ const f=t.files[0]; if(!f)return; try{ S=JSON.parse(await f.text()); await DB.save(S); cm(); render(); toast('Restored!'); }catch{ toast('Invalid file'); } }
  });

  document.addEventListener('input', e => {
    if(e.target.id==='musicVolume'){ AU.vol=Number(e.target.value); if(AU.g)AU.g.gain.value=AU.vol*.25; }
    if(e.target.id==='js'){ U.jq=e.target.value; render(); }
    if(e.target.dataset.act==='anote'){ S.notes[e.target.dataset.a]=e.target.value; commit(); }
  });

  $('modalBackdrop').addEventListener('click', e => { if(e.target.id==='modalBackdrop')cm(); });

  (async()=>{
    await DB.init(); const sv=await DB.load(); if(sv)S=sv; else await DB.save(S);
    if(S.meta.pin)$('lockScreen').classList.add('active');
if(CL.ok()){ try{ const r=await CL.pull(); if(r?.updated_at>S.meta.up){ S=r.data; await DB.save(S); } }catch{} }
render();
    
})();
})();
