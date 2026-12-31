/* Funcionalidades extras do Study Space: redação, repertórios, flashcards prontos e canais. */
(function(){
 const $=id=>document.getElementById(id),lib=window.STUDY_LIBRARY||{};
 if(!Array.isArray(data.redacoes))data.redacoes=[];
 if(!Array.isArray(data.readySeen))data.readySeen=[];
 const safe=v=>esc(v==null?'':String(v));
 const fmtDate=v=>{if(!v)return'—';let d=new Date(v+'T12:00:00');return isNaN(d)?v:d.toLocaleDateString('pt-BR')};
 function renderEssays(){
  const list=[...data.redacoes].sort((a,b)=>(b.created||0)-(a.created||0)),scores=list.map(x=>x.total).filter(Number.isFinite),avg=scores.length?Math.round(scores.reduce((a,b)=>a+b,0)/scores.length):null;
  $('essayCount').textContent=list.length;$('essayAverage').textContent=avg??'—';$('essayLatest').textContent=list[0]?.total??'—';$('essayLatestDate').textContent=list[0]?fmtDate(list[0].date):'Ainda sem registros';$('essayHistoryCount').textContent=list.length+' registros';
  $('essayHistory').innerHTML=list.length?list.map(x=>'<article class="essay-history-item"><div><h4>'+safe(x.theme||'Redação sem título')+'</h4><div class="muted small">'+fmtDate(x.date)+' · '+safe(x.source||'Sem corretor informado')+'</div><div class="muted small">C1 '+x.scores[0]+' · C2 '+x.scores[1]+' · C3 '+x.scores[2]+' · C4 '+x.scores[3]+' · C5 '+x.scores[4]+'</div></div><div class="row"><div class="essay-score">'+x.total+'</div><button class="ghost small" type="button" data-essay-delete="'+safe(x.id)+'">Excluir</button></div></article>').join(''):'<div class="empty">Suas redações aparecerão aqui depois do primeiro registro.</div>';
 }
 $('essaySave').addEventListener('click',()=>{
  const ids=['essayC1','essayC2','essayC3','essayC4','essayC5'],vals=ids.map(id=>$(id).value.trim()===''?null:Number($(id).value));
  if(!$('essayTheme').value.trim()){alert('Informe o tema da redação.');return}
  if(vals.some(v=>v===null||!Number.isInteger(v)||v<0||v>200)){alert('Preencha as cinco competências com notas de 0 a 200.');return}
  const item={id:'essay-'+Date.now(),theme:$('essayTheme').value.trim(),date:$('essayDate').value||new Date().toISOString().slice(0,10),source:$('essaySource').value.trim(),general:$('essayGeneral').value.trim(),scores:vals,total:vals.reduce((a,b)=>a+b,0),text:$('essayText').value,feedback:$('essayFeedback').value,created:Date.now()};
  data.redacoes.push(item);['essayTheme','essayDate','essaySource','essayGeneral','essayC1','essayC2','essayC3','essayC4','essayC5','essayText','essayFeedback'].forEach(id=>$(id).value='');save();renderEssays();
 });
 document.addEventListener('click',e=>{const b=e.target.closest('[data-essay-delete]');if(!b)return;if(confirm('Excluir este registro de redação?')){data.redacoes=data.redacoes.filter(x=>x.id!==b.dataset.essayDelete);save();renderEssays()}});
 const reps=lib.REPERTORIOS_DATA||[],axes=[...new Set(reps.map(x=>x.axis))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 $('repAxis').innerHTML='<option value="">Todos os eixos</option>'+axes.map(x=>'<option>'+safe(x)+'</option>').join('');
 $('repCount').textContent=reps.length+' referências';
 function renderReps(){let q=$('repSearch').value.toLowerCase().trim(),axis=$('repAxis').value;let arr=reps.filter(x=>(!axis||x.axis===axis)&&(!q||[x.title,x.author,x.synthesis,x.usage,x.type,x.axis].join(' ').toLowerCase().includes(q)));$('repList').innerHTML=arr.length?arr.map(x=>'<article class="rep-card"><span class="rep-axis">'+safe(x.axis)+'</span><div class="rep-type">'+safe(x.type)+'</div><h4>'+safe(x.title)+'</h4><div class="small muted">'+safe(x.author)+'</div><p>'+safe(x.synthesis)+'</p><p><b>Como utilizar:</b> '+safe(x.usage)+'</p></article>').join(''):'<div class="empty">Nenhum repertório encontrado.</div>'}
 $('repSearch').addEventListener('input',renderReps);$('repAxis').addEventListener('change',renderReps);renderReps();
 $('competencyList').innerHTML=(lib.COMPETENCIAS_ENEM||[]).map(x=>'<article class="competency-card"><div class="eyebrow">'+safe(x.num)+' · '+safe(x.pts)+'</div><h4>'+safe(x.title)+'</h4><p>'+safe(x.desc)+'</p><p><b>Dica:</b> '+safe(x.tip)+'</p></article>').join('');
 $('essayLessons').innerHTML=(lib.REDACAO_AULAS||[]).map(g=>'<article class="lesson-card"><h4>'+safe(g.group)+'</h4>'+(g.items||[]).map(x=>'<div><a href="'+safe(x.url)+'" target="_blank" rel="noopener">'+safe(x.title)+' ↗</a><small>'+safe(x.prof)+'</small></div>').join('')+'</article>').join('');
 $('channelGroups').innerHTML=(lib.YOUTUBE_CHANNELS||[]).map(g=>'<article class="channel-card"><div class="eyebrow">'+safe(g.subject)+'</div><div class="stack">'+(g.channels||[]).map(c=>'<div class="row"><a href="'+safe(c.url)+'" target="_blank" rel="noopener">'+safe(c.name)+' ↗</a><a class="muted small" href="'+safe(c.q||c.url)+'" target="_blank" rel="noopener">Buscar aulas</a></div>').join('')+'</div></article>').join('');
 const ready=lib.READY_FLASHCARDS||[];let deck=[],pos=0,revealed=false;
 const subs=[...new Set(ready.map(x=>x.sub))].sort((a,b)=>a.localeCompare(b,'pt-BR'));
 $('readySubject').innerHTML='<option value="">Todas as matérias</option>'+subs.map(x=>'<option>'+safe(x)+'</option>').join('');
 function renderReadyProgress(){$('readySeenCount').textContent=data.readySeen.length+' dominados';$('readyProgress').textContent=data.readySeen.length+' de '+ready.length+' cartões marcados como dominados.'}
 function showReady(){const x=deck[pos];if(!x){$('readyCardArea').innerHTML='<div class="empty">Sessão concluída! Inicie outra para continuar revisando.</div>';$('readyReveal').disabled=$('readyLater').disabled=$('readyMastered').disabled=true;$('readyProgress').textContent='Sessão concluída · '+deck.length+' cartões';return}
  revealed=false;$('readyCardArea').innerHTML='<div class="ready-card"><div class="eyebrow">'+safe(x.sub)+' · '+safe(x.topic)+' · '+safe(x.diff)+'</div><div class="ready-question">'+safe(x.q)+'</div><div class="ready-answer hidden" id="readyAnswer"><b>Resposta</b><div>'+safe(x.a)+'</div><p class="muted small">'+safe(x.exp)+'</p></div></div>';
  $('readyReveal').disabled=false;$('readyLater').disabled=false;$('readyMastered').disabled=false;$('readyReveal').textContent='Ver resposta';$('readyProgress').textContent='Cartão '+(pos+1)+' de '+deck.length+' · '+data.readySeen.length+' dominados';
 }
 $('readyStart').addEventListener('click',()=>{let sub=$('readySubject').value,diff=$('readyDifficulty').value;deck=ready.filter(x=>(!sub||x.sub===sub)&&(!diff||x.diff===diff)).sort(()=>Math.random()-.5);pos=0;if(!deck.length){$('readyCardArea').innerHTML='<div class="empty">Não há cartões para esses filtros.</div>';return}showReady()});
 $('readyReveal').addEventListener('click',()=>{let a=$('readyAnswer');if(!a)return;revealed=!revealed;a.classList.toggle('hidden',!revealed);$('readyReveal').textContent=revealed?'Ocultar resposta':'Ver resposta'});
 $('readyLater').addEventListener('click',()=>{if(!deck.length)return;pos++;showReady()});
 $('readyMastered').addEventListener('click',()=>{let x=deck[pos];if(!x)return;if(!data.readySeen.includes(x.id))data.readySeen.push(x.id);save();pos++;showReady();renderReadyProgress()});
 function renderExtras(){renderEssays();renderReadyProgress()}
 const baseRenderAll=renderAll;renderAll=function(){baseRenderAll();renderExtras()};
 renderExtras();
 renderAll();
})();
