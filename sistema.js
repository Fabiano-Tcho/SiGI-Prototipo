const $=s=>document.querySelector(s);
let demands=[
{id:'SGI-2026-001',subject:'Análise de cenário demonstrativo',origin:'Interna',resp:'Analista A',date:'12/12/2026',status:'Em produção'},
{id:'SGI-2026-002',subject:'Consolidação de informações fictícias',origin:'Externa',resp:'Analista B',date:'11/12/2026',status:'Aguardando retorno'},
{id:'SGI-2026-003',subject:'Organização de documentação',origin:'Administrativa',resp:'Analista A',date:'10/12/2026',status:'Registrado'},
{id:'SGI-2026-004',subject:'Relatório de atividade simulada',origin:'Interna',resp:'Analista C',date:'08/12/2026',status:'Concluído'}];
let notes=[
['Revisar registro demonstrativo','Conferir os campos de exemplo antes de finalizar a atividade.','Somente eu','yellow'],
['Preparar pauta de instrução','Organizar tópicos fictícios para uma reunião de equipe.','Usuário demonstrativo A','blue'],
['Atualizar planejamento','Verificar os dados de demonstração e organizar próximas etapas.','Somente eu','green'],
['Separar documentos de exemplo','Reunir materiais fictícios utilizados no protótipo.','Usuário demonstrativo B','pink']];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function cls(s){return {'Registrado':'s0','Em produção':'s1','Aguardando retorno':'s2','Concluído':'s3'}[s]||'s0'}
function render(){
 let q=($('#search')?.value||'').toLowerCase(),f=$('#filter')?.value||'';
 let list=demands.filter(d=>(!q||(d.id+' '+d.subject).toLowerCase().includes(q))&&(!f||d.status===f));
 $('#rows').innerHTML=list.map(d=>`<tr><td class="id">${d.id}</td><td>${esc(d.subject)}</td><td>${esc(d.origin)}</td><td>${esc(d.resp)}</td><td>${d.date}</td><td><span class="status ${cls(d.status)}">${d.status}</span></td></tr>`).join('')||'<tr><td colspan="6">Nenhum registro encontrado.</td></tr>';
 $('#count').textContent=list.length+' registro(s)';
 $('#recent').innerHTML=demands.slice(0,3).map(d=>`<tr><td class="id">${d.id}</td><td>${esc(d.subject)}</td><td><span class="status ${cls(d.status)}">${d.status}</span></td><td>${esc(d.resp)}</td></tr>`).join('');
 $('#notes').innerHTML=notes.map(n=>`<article class="note ${n[3]}"><small>${n[2]==='Somente eu'?'PESSOAL':'COMPARTILHADO'}</small><h3>${esc(n[0])}</h3><p>${esc(n[1])}</p><small>Para: ${esc(n[2])}</small></article>`).join('');
 $('#ncount').textContent=String(notes.length).padStart(2,'0');
}
function go(id){document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));$('#'+id).classList.add('active');document.querySelectorAll('.nav').forEach(b=>b.classList.toggle('active',b.dataset.page===id));let b=document.querySelector(`.nav[data-page="${id}"]`);$('#crumb').textContent=b?b.textContent.trim().replace('Planejado','').trim():id;$('#sidebar').classList.remove('open');window.scrollTo(0,0)}
document.querySelectorAll('.nav').forEach(b=>b.onclick=()=>go(b.dataset.page));document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
$('#menuBtn').onclick=()=>$('#sidebar').classList.toggle('open');
$('#search').oninput=render;$('#filter').onchange=render;
$('#newDemand').onclick=()=>$('#demandDialog').showModal();
$('#saveDemand').onclick=e=>{e.preventDefault();let s=$('#dsubject').value.trim();if(!s)return;demands.unshift({id:'SGI-2026-'+String(demands.length+1).padStart(3,'0'),subject:s,origin:$('#dorigin').value,resp:$('#dresp').value||'Não atribuído',date:new Date().toLocaleDateString('pt-BR'),status:$('#dstatus').value});$('#demandDialog').close();e.target.form.reset();$('#total').textContent=String(24+demands.length-4).padStart(2,'0');render()};
$('#newNote').onclick=()=>$('#noteDialog').showModal();
$('#saveNote').onclick=e=>{e.preventDefault();let t=$('#ntitle').value.trim();if(!t)return;notes.unshift([t,$('#nbody').value||'Lembrete demonstrativo.',$('#nto').value,['yellow','blue','green','pink'][notes.length%4]]);$('#noteDialog').close();e.target.form.reset();render()};
$('#clearK').onclick=()=>{$('#ktitle').value='';$('#kbody').value='';$('#kfeedback').textContent='Campos limpos.'};
$('#saveK').onclick=()=>{$('#kfeedback').textContent=$('#ktitle').value.trim()?'Rascunho registrado nesta sessão do protótipo.':'Informe um título para o registro.'};
$('#makePrompt').onclick=()=>{$('#prompt').value='Organize o conteúdo abaixo de forma clara. Diferencie informações fornecidas de hipóteses, destaque pontos que precisam de esclarecimento e não acrescente fatos não informados. O resultado deverá ser revisado e validado por um responsável.\n\nTÍTULO: '+($('#ktitle').value||'Registro demonstrativo')+'\n\nCONTEÚDO:\n'+($('#kbody').value||'[Insira informações fictícias]');$('#promptArea').hidden=false};
$('#copyPrompt').onclick=async()=>{try{await navigator.clipboard.writeText($('#prompt').value);$('#copyPrompt').textContent='Copiado!'}catch(e){$('#prompt').select();document.execCommand('copy');$('#copyPrompt').textContent='Copiado!'}};
render();
