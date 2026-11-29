// Usage: node docs/tools/verify_data_v29.js   (from package root)  -> prints a JSON verification summary
const fs=require('fs');global.window={};eval(fs.readFileSync('data/site-data.js','utf8'));eval(fs.readFileSync('data/kpi-data.js','utf8'));
const D=window.TECC_DATA,K=window.TECC_KPI,out={};
const toMin=t=>{const [h,m]=t.split(':').map(Number);return h*60+m};
function bookings(rows,label){
  const ok=r=>r[5]==='booked'||r[5]==='done';
  const statuses={};rows.forEach(r=>statuses[r[5]]=(statuses[r[5]]||0)+1);
  const mins=rows.filter(ok).reduce((a,r)=>a+(toMin(r[2])-toMin(r[1])),0);
  // overlaps between approved rows on same date
  const by={};rows.filter(ok).forEach(r=>(by[r[0]]=by[r[0]]||[]).push(r));
  const overlaps=[];Object.entries(by).forEach(([d,a])=>{a.sort((x,y)=>toMin(x[1])-toMin(y[1]));for(let i=1;i<a.length;i++)if(toMin(a[i][1])<toMin(a[i-1][2]))overlaps.push([d,a[i-1].slice(1,5).join(' '),a[i].slice(1,5).join(' ')])});
  let uni=0;Object.values(by).forEach(a=>{a.sort((x,y)=>toMin(x[1])-toMin(y[1]));let e=-1;a.forEach(r=>{const s0=Math.max(toMin(r[1]),e),e0=toMin(r[2]);if(e0>s0)uni+=e0-s0;e=Math.max(e,e0)})});
  return {rows:rows.length,statuses,approvedRows:rows.filter(ok).length,approvedHours:+(mins/60).toFixed(2),unionHours:+(uni/60).toFixed(2),overlapHoursIfSummed:+((mins-uni)/60).toFixed(2),approvedHM:Math.floor(mins/60)+'j'+String(mins%60).padStart(2,'0')+'m',overlaps};
}
out.tecc4Bookings=bookings(D.tecc4.bookingRows);
out.tecc4Declared=D.tecc4.summary;
out.tecc2Bookings=bookings(D.tecc2.bookingRows);
out.tecc2Declared={bookedHours:D.tecc2.bookedHours};
const A=D.activities;
const sum=r=>A.filter(a=>a.room===r).reduce((s,a)=>s+(+a.h||0),0);
out.activityHours={tecc2:sum('tecc2'),tecc4:sum('tecc4'),declaredTecc4Activity:D.tecc4.activityHours,diffTecc4:+(sum('tecc4')-D.tecc4.activityHours).toFixed(2)};
out.dashboard={tecc2:D.tecc2.summary.total,tecc2Rows:+D.tecc2.summary.rows.reduce((s,r)=>s+r.h,0).toFixed(2),tecc2Factor:D.tecc2.summary.factor,calcFactor2:+(D.tecc2.summary.total/999*100).toFixed(1),
  tecc4:D.tecc4.dashboardHours,calc4:+(D.tecc4.activityHours+(+D.tecc4.summary.hours.match(/(\d+)j (\d+)m/)[1])+(+D.tecc4.summary.hours.match(/(\d+)j (\d+)m/)[2])/60).toFixed(2),tecc4Factor:D.tecc4.dashboardFactor,calcFactor4:+(D.tecc4.dashboardHours/999*100).toFixed(1),
  combined:+((D.tecc2.summary.total+D.tecc4.dashboardHours)/1998*100).toFixed(1)};
const ids=A.map(a=>a.id);out.dupActivityIds=ids.filter((x,i)=>ids.indexOf(x)!==i);
const key=a=>(a.date.bm+'|'+a.title.bm);const keys=A.map(key);out.dupTitleDate=keys.filter((x,i)=>keys.indexOf(x)!==i);
out.statusCount=A.reduce((o,a)=>(o[a.status]=(o[a.status]||0)+1,o),{});
out.zeroHour=A.filter(a=>!a.h).map(a=>a.id);
out.participantsRecorded=A.filter(a=>a.participants).map(a=>a.id+':'+a.participants.count);
out.activitiesWithoutParticipants=A.length-out.participantsRecorded.length;
// reporting decisions
const g=id=>A.find(a=>a.id===id);
out.decisionChecks={c12_raya:g('c12')&&g('c12').h,c10_webwizard:g('c10')&&g('c10').h,p0_canvas:g('p0')&&g('p0').h,p2_videoAI_phase2:g('p2')&&g('p2').h,
  powerfulVideoFlowRoom:K.rows.find(r=>r.id==='flow').room,sols_c14:g('c14')&&g('c14').h,akri_prep_c6:g('c6')&&g('c6').h};
out.kpi={rows:K.rows.length,withAchievement:K.rows.filter(r=>r.achievement!==null).length,counted:K.rows.filter(r=>r.counted).length,officialFieldsFilled:K.criteria.reduce((n,c)=>n+Object.values(c.official).filter(Boolean).length,0),
  rowsMissingActivities:K.rows.flatMap(r=>r.activity_ids.filter(i=>!ids.includes(i)).map(i=>r.id+'>'+i))};
out.ev={register:D.register.length,statusCount:D.register.reduce((o,r)=>(o[r.status]=(o[r.status]||0)+1,o),{})};
console.log(JSON.stringify(out,null,1));
