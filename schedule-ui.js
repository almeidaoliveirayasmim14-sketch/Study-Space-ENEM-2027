/* Cronograma estruturado: 44 semanas, 308 dias, checklist e recuperação flexível. */
(function(){
 const $=id=>document.getElementById(id),lib=window.STUDY_LIBRARY||{};
 const schedule=lib.SCHEDULE_WEEKS||[],checklist=lib.CHECKLIST_DATA||[],dayNames=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado','Domingo'];
 if(!data.doneBlocks)data.doneBlocks={};if(!data.checklistDone)data.checklistDone={};if(!Array.isArray(data.recoveryQueue))data.recoveryQueue=[];
 const startDate=()=>new Date((data.startDate||'2027-01-04')+'T00:00:00');
 const weekDate=n=>{let d=startDate();d.setDate(d.getDate()+(n-1)*7);return d};
 const dateText=d=>d.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit'});
 const currentWeekNum=()=>{let a=startDate(),b=new Date();a=new Date(a.getFullYear(),a.getMonth(),a.getDate());b=new Date(b.getFullYear(),b.getMonth(),b.getDate());return Math.max(1,Math.min(44,Math.floor((b-a)/604800000)+1))};
 const monthKey=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0');
 const monthLabel=d=>d.toLocaleDateString('pt-BR',{month:'long',year:'numeric'});
 const allBlocks=schedule.flatMap(w=>w.days.flatMap((d,di)=>d.blocks.map(b=>({...b,week:w.num,day:di,dayName:d.name}))));
 const blockMap=new Map(allBlocks.map(b=>[b.id,b]));
 const escHtml=v=>esc(v==null?'':String(v));
 function fillFilters(){
  const months=new Map();schedule.forEach(w=>{let d=weekDate(w.num);months.set(monthKey(d),monthLabel(d))});
  const month=$('scheduleMonth'),week=$('scheduleWeek'),day=$('scheduleDay');
  const oldMonth=month.value,oldWeek=Number(week.value)||currentWeekNum();
  month.innerHTML='<option value="">Todos os meses</option>'+[...months].map(([k,v])=>'<option value="'+k+'">'+escHtml(v)+'</option>').join('');
  if(months.has(oldMonth))month.value=oldMonth;
  const weeks=schedule.filter(w=>!month.value||monthKey(weekDate(w.num))===month.value);
  week.innerHTML=weeks.map(w=>'<option value="'+w.num+'">Semana '+String(w.num).padStart(2,'0')+' · '+dateText(weekDate(w.num))+'</option>').join('');
  if(weeks.some(w=>w.num===oldWeek))week.value=String(oldWeek);else if(weeks.length)week.value=String(weeks[0].num);
  if(!day.value)day.value='0';
  $('scheduleStartDate').value=data.startDate||'2027-01-04';
 }
 function renderRecovery(){
  const queue=data.recoveryQueue.map(id=>blockMap.get(id)).filter(Boolean);
  $('recoveryCount').textContent=queue.length+' na fila';
  $('recoveryList').innerHTML=queue.length?queue.map(b=>'<div class="recovery-item"><div><b>'+escHtml(b.subject)+'</b><div class="small muted">Semana '+b.week+' · '+escHtml(b.dayName)+' · '+escHtml(b.text)+'</div></div><div class="row"><button class="soft small" type="button" data-recover-done="'+escHtml(b.id)+'">Concluir</button><button class="ghost small" type="button" data-recover-remove="'+escHtml(b.id)+'">Retirar</button></div></div>').join(''):'<div class="empty">Nenhuma pendência na fila.</div>';
  const cw=currentWeekNum(),candidates=allBlocks.filter(b=>b.week<cw&&!data.doneBlocks[b.id]&&!data.recoveryQueue.includes(b.id)).slice(-12).reverse();
  $('recoveryCandidates').innerHTML=candidates.length?candidates.map(b=>'<div class="recovery-item"><div><b>'+escHtml(b.subject)+'</b><div class="small muted">Semana '+b.week+' · '+escHtml(b.dayName)+' · '+escHtml(b.text)+'</div></div><button class="ghost small" type="button" data-recover-add="'+escHtml(b.id)+'">Trazer para fila</button></div>').join(''):'<div class="empty">Nenhum bloco pendente de semanas anteriores.</div>';
 }
 function renderDaily(){
  if(!schedule.length)return;
  const wn=Number($('scheduleWeek').value)||1,w=schedule.find(x=>x.num===wn)||schedule[0],mode=$('scheduleMode').dataset.mode||'week',onlyDay=Number($('scheduleDay').value)||0;
  const first=weekDate(w.num),last=new Date(first);last.setDate(last.getDate()+6);
  $('scheduleDailyTitle').textContent='Semana '+String(w.num).padStart(2,'0')+' · '+dateText(first)+' a '+dateText(last);
  const blocks=w.days.flatMap(d=>d.blocks),done=blocks.filter(b=>data.doneBlocks[b.id]).length;
  $('scheduleDailyProgress').textContent=done+'/'+blocks.length+' blocos concluídos';
  const showDays=$('scheduleDay').value==='all'?w.days:[w.days[onlyDay]];
  const today=new Date();
  $('scheduleDays').className='week-grid '+(mode==='day'?'single-day':'');
  $('scheduleDays').innerHTML=showDays.map(d=>{
   const di=w.days.indexOf(d),date=new Date(first);date.setDate(date.getDate()+di);
   const isToday=date.getFullYear()===today.getFullYear()&&date.getMonth()===today.getMonth()&&date.getDate()===today.getDate();
   return '<article class="day '+(d.blocks.every(b=>b.kind==='livre')?'livre ':'')+(isToday?'today':'')+'"><div class="day-head"><span>'+dayNames[di]+'</span><span class="pill">'+dateText(date)+'</span></div>'+d.blocks.map(b=>{
    const free=b.kind==='livre',checked=!!data.doneBlocks[b.id];
    return '<div class="day-block '+(checked?'done':'')+'">'+(free?'<span class="day-subject">Descanso</span><div class="day-text">'+escHtml(b.text)+'</div>':'<label><input type="checkbox" data-schedule-block="'+escHtml(b.id)+'" '+(checked?'checked':'')+'><span><span class="day-subject">'+escHtml(b.subject||'Estudo')+'</span><span class="day-text">'+escHtml(b.text)+'</span></span></label>')+'</div>';
   }).join('')+'</article>';
  }).join('');
  renderRecovery();
 }
 function renderChecklist(){
  let total=0,done=0;
  $('topicChecklistList').innerHTML=checklist.map((area,ai)=>'<section class="checklist-area"><h4>'+escHtml(area.area)+'</h4>'+(area.items||[]).map((item,ii)=>{let k=ai+'-'+ii,ok=!!data.checklistDone[k];total++;if(ok)done++;return '<label class="checklist-item '+(ok?'done':'')+'"><input type="checkbox" data-checklist="'+k+'" '+(ok?'checked':'')+'><span>'+escHtml(item)+'</span></label>'}).join('')+'</section>').join('');
  $('checklistProgress').textContent=done+'/'+total;
 }
 function renderWeeksByMonth(){
  const q=($('weekSearch').value||'').toLowerCase(),month=$('scheduleMonth').value,cw=currentWeekNum();
  $('weeks').innerHTML=WEEKS.filter(w=>(!month||monthKey(weekDate(w.n))===month)&&('semana '+w.n+' '+w.dates+' '+w.lines.join(' ')).toLowerCase().includes(q)).map(w=>{
   const d=weekDate(w.n),end=new Date(d);end.setDate(end.getDate()+6);const done=!!data.done[w.n];
   return '<details class="week '+(w.n===cw?'current-week':'')+'"><summary><span>Semana '+String(w.n).padStart(2,'0')+' <span class="muted">· '+dateText(d)+' a '+dateText(end)+(w.n===cw?' · Semana atual':'')+'</span></span><span class="pill">'+(done?'Concluída':'Em andamento')+'</span></summary><div class="weekbody">'+esc(w.lines.join('\n'))+'<div style="margin-top:12px"><label class="row" style="justify-content:flex-start;gap:8px;color:var(--ink);font-weight:650"><input type="checkbox" style="width:17px" '+(done?'checked':'')+' onchange="toggleWeek('+w.n+',this.checked)"> Marcar semana como concluída</label></div></div></details>';
  }).join('')||'<div class="empty">Nenhuma semana encontrada.</div>';
 }
 $('scheduleMonth').addEventListener('change',()=>{fillFilters();renderWeeksByMonth();renderDaily()});
 $('scheduleWeek').addEventListener('change',renderDaily);$('scheduleDay').addEventListener('change',renderDaily);
 $('scheduleStartDate').addEventListener('change',()=>{if(!$('scheduleStartDate').value)return;data.startDate=$('scheduleStartDate').value;fillFilters();save();renderWeeksByMonth();renderDaily()});
 $('scheduleDay').value='all';$('scheduleMode').textContent='Ver dia a dia';$('scheduleDaily').classList.add('hidden');$('weeks').classList.remove('hidden');
 $('scheduleMode').addEventListener('click',()=>{const show=$('scheduleDaily').classList.contains('hidden');$('scheduleDaily').classList.toggle('hidden',!show);$('weeks').classList.toggle('hidden',show);$('scheduleMode').textContent=show?'Voltar à lista de semanas':'Ver dia a dia';renderDaily()});
 $('weekSearch').addEventListener('input',renderWeeksByMonth);
 document.addEventListener('change',e=>{
  const b=e.target.closest('[data-schedule-block]');if(b){data.doneBlocks[b.dataset.scheduleBlock]=b.checked;save();renderDaily();return}
  const c=e.target.closest('[data-checklist]');if(c){data.checklistDone[c.dataset.checklist]=c.checked;save();renderChecklist()}
 });
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-recover-add],[data-recover-done],[data-recover-remove]');if(!b)return;
  const id=b.dataset.recoverAdd||b.dataset.recoverDone||b.dataset.recoverRemove;
  if(b.dataset.recoverAdd){if(!data.recoveryQueue.includes(id))data.recoveryQueue.push(id)}
  else if(b.dataset.recoverDone){data.doneBlocks[id]=true;data.recoveryQueue=data.recoveryQueue.filter(x=>x!==id)}
  else data.recoveryQueue=data.recoveryQueue.filter(x=>x!==id);
  save();renderDaily();
 });
 renderWeeks=renderWeeksByMonth;
 const previousRenderAll=renderAll;
 renderAll=function(){previousRenderAll();renderChecklist();renderDaily()};
 fillFilters();renderWeeksByMonth();renderChecklist();renderDaily();
 $('scheduleDaily').classList.add('hidden');
})();
