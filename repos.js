const repoBox=document.getElementById('repos')
const omitted=new Set(['dice-roll-sequence','souleater-rabby.github.io','rabby-portfolio','govgrid-bd','smart-bangladesh-railway','freshcart','bmi-calculator-8086'])
function latest(rows){
 return rows.filter(r=>r.private===false&&r.owner.login==='Souleater-Rabby'&&!omitted.has(r.name.toLowerCase())&&r.pushed_at)
 .sort((a,b)=>Date.parse(b.pushed_at)-Date.parse(a.pushed_at)).slice(0,6)
}
async function refreshRepos(){
 try{
  const res=await fetch('https://api.github.com/users/Souleater-Rabby/repos?type=owner&sort=pushed&direction=desc&per_page=100',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(12000)})
  if(!res.ok)throw Error()
  const rows=latest(await res.json())
  const cards=rows.map(r=>{
   const a=document.createElement('a')
   a.href='https://github.com/Souleater-Rabby/'+encodeURIComponent(r.name)
   a.target='_blank';a.rel='noopener noreferrer'
   const title=document.createElement('strong'),desc=document.createElement('p'),date=document.createElement('small')
   title.textContent=r.name+' ↗'
   desc.textContent=r.description||r.language||'Public repository'
   date.textContent='Pushed '+new Date(r.pushed_at).toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})
   a.append(title,desc,date)
   return a
  })
  repoBox.replaceChildren(...cards)
 }catch{if(!repoBox.childElementCount)repoBox.textContent='Open GitHub to see the latest updates.'}
}
refreshRepos()
setInterval(()=>{if(!document.hidden)refreshRepos()},300000)
