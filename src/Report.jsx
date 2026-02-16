import { useState, useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid, Legend, ComposedChart, Line, Area } from "recharts";

const RAW = `Sun 12:00 AM,121,99,118,295
Sun 01:00 AM,155,127,126,322
Sun 02:00 AM,175,132,128,328
Sun 03:00 AM,163,110,143,334
Sun 04:00 AM,133,90,141,293
Sun 05:00 AM,150,116,110,292
Sun 06:00 AM,199,139,135,315
Sun 07:00 AM,252,192,95,251
Sun 08:00 AM,315,259,105,295
Sun 09:00 AM,257,237,103,279
Sun 10:00 AM,301,285,122,302
Sun 11:00 AM,341,305,72,248
Sun 12:00 PM,243,166,97,245
Sun 01:00 PM,32,14,98,204
Sun 02:00 PM,29,11,47,113
Sun 03:00 PM,102,82,42,115
Sun 04:00 PM,107,86,36,99
Sun 05:00 PM,57,42,31,66
Sun 06:00 PM,59,35,29,66
Sun 07:00 PM,51,34,33,79
Sun 08:00 PM,94,63,28,78
Sun 09:00 PM,88,67,60,139
Sun 10:00 PM,169,141,69,192
Sun 11:00 PM,187,199,93,268
Mon 12:00 AM,193,157,123,333
Mon 01:00 AM,163,142,154,384
Mon 02:00 AM,156,135,139,357
Mon 03:00 AM,165,131,122,338
Mon 04:00 AM,170,113,125,332
Mon 05:00 AM,89,81,111,304
Mon 06:00 AM,227,121,122,293
Mon 07:00 AM,285,221,106,302
Mon 08:00 AM,287,234,117,291
Mon 09:00 AM,257,197,140,340
Mon 10:00 AM,334,292,119,351
Mon 11:00 AM,256,203,129,310
Mon 12:00 PM,325,209,105,266
Mon 01:00 PM,74,81,75,201
Mon 02:00 PM,53,45,59,136
Mon 03:00 PM,103,91,47,117
Mon 04:00 PM,125,119,41,106
Mon 05:00 PM,100,82,40,110
Mon 06:00 PM,110,85,45,112
Mon 07:00 PM,133,109,38,120
Mon 08:00 PM,143,120,58,166
Mon 09:00 PM,87,81,72,232
Mon 10:00 PM,124,87,96,329
Mon 11:00 PM,139,96,93,320
Tue 12:00 AM,182,141,113,362
Tue 01:00 AM,191,135,112,367
Tue 02:00 AM,262,166,179,509
Tue 03:00 AM,213,146,141,387
Tue 04:00 AM,207,179,121,362
Tue 05:00 AM,116,87,134,344
Tue 06:00 AM,194,132,136,330
Tue 07:00 AM,243,195,159,376
Tue 08:00 AM,187,159,133,338
Tue 09:00 AM,246,232,115,310
Tue 10:00 AM,330,262,114,353
Tue 11:00 AM,374,305,158,381
Tue 12:00 PM,295,183,139,333
Tue 01:00 PM,69,40,70,202
Tue 02:00 PM,56,55,60,146
Tue 03:00 PM,90,62,34,96
Tue 04:00 PM,142,83,32,99
Tue 05:00 PM,93,72,32,85
Tue 06:00 PM,83,70,30,82
Tue 07:00 PM,117,111,39,123
Tue 08:00 PM,163,118,44,179
Tue 09:00 PM,169,116,80,254
Tue 10:00 PM,133,111,96,286
Tue 11:00 PM,172,162,90,303
Wed 12:00 AM,195,175,94,325
Wed 01:00 AM,161,142,126,358
Wed 02:00 AM,122,108,124,351
Wed 03:00 AM,123,103,125,327
Wed 04:00 AM,139,113,151,364
Wed 05:00 AM,110,97,114,301
Wed 06:00 AM,216,161,134,340
Wed 07:00 AM,311,247,127,342
Wed 08:00 AM,266,192,141,327
Wed 09:00 AM,288,220,127,332
Wed 10:00 AM,228,173,140,329
Wed 11:00 AM,138,92,119,307
Wed 12:00 PM,268,161,109,237
Wed 01:00 PM,111,103,62,195
Wed 02:00 PM,47,25,47,115
Wed 03:00 PM,53,28,37,94
Wed 04:00 PM,109,87,35,93
Wed 05:00 PM,63,43,24,73
Wed 06:00 PM,98,43,29,91
Wed 07:00 PM,175,117,47,147
Wed 08:00 PM,151,127,62,198
Wed 09:00 PM,101,81,67,208
Wed 10:00 PM,85,63,82,223
Wed 11:00 PM,127,153,92,258
Thu 12:00 AM,207,169,140,409
Thu 01:00 AM,170,147,156,444
Thu 02:00 AM,223,200,157,393
Thu 03:00 AM,135,90,167,406
Thu 04:00 AM,137,99,156,432
Thu 05:00 AM,83,107,146,402
Thu 06:00 AM,229,185,152,409
Thu 07:00 AM,355,275,131,368
Thu 08:00 AM,275,238,182,400
Thu 09:00 AM,217,149,135,372
Thu 10:00 AM,264,187,149,382
Thu 11:00 AM,192,123,137,336
Thu 12:00 PM,259,224,101,274
Thu 01:00 PM,59,49,66,173
Thu 02:00 PM,50,39,61,148
Thu 03:00 PM,50,54,52,130
Thu 04:00 PM,100,78,42,105
Thu 05:00 PM,83,75,31,86
Thu 06:00 PM,105,88,30,88
Thu 07:00 PM,123,103,42,156
Thu 08:00 PM,94,79,51,178
Thu 09:00 PM,150,127,84,255
Thu 10:00 PM,119,105,106,305
Thu 11:00 PM,140,122,109,318
Fri 12:00 AM,208,197,118,325
Fri 01:00 AM,236,236,145,390
Fri 02:00 AM,181,164,161,430
Fri 03:00 AM,180,164,154,407
Fri 04:00 AM,133,132,141,392
Fri 05:00 AM,62,87,132,336
Fri 06:00 AM,263,174,138,353
Fri 07:00 AM,273,208,131,343
Fri 08:00 AM,244,182,123,346
Fri 09:00 AM,239,163,126,344
Fri 10:00 AM,268,191,138,393
Fri 11:00 AM,228,158,122,319
Fri 12:00 PM,230,159,102,257
Fri 01:00 PM,49,33,90,227
Fri 02:00 PM,60,54,60,146
Fri 03:00 PM,91,70,46,122
Fri 04:00 PM,99,78,37,76
Fri 05:00 PM,142,122,18,61
Fri 06:00 PM,110,93,38,92
Fri 07:00 PM,133,111,26,135
Fri 08:00 PM,123,111,81,218
Fri 09:00 PM,87,86,75,226
Fri 10:00 PM,149,125,103,291
Fri 11:00 PM,182,158,118,341
Sat 12:00 AM,221,184,124,346
Sat 01:00 AM,259,210,157,388
Sat 02:00 AM,266,208,135,358
Sat 03:00 AM,303,257,145,386
Sat 04:00 AM,241,194,142,405
Sat 05:00 AM,159,125,149,350
Sat 06:00 AM,301,243,125,349
Sat 07:00 AM,305,240,133,362
Sat 08:00 AM,283,244,123,334
Sat 09:00 AM,280,221,113,313
Sat 10:00 AM,244,197,126,322
Sat 11:00 AM,199,146,106,294
Sat 12:00 PM,200,136,105,263
Sat 01:00 PM,20,15,73,183
Sat 02:00 PM,56,42,56,149
Sat 03:00 PM,45,78,43,113
Sat 04:00 PM,107,72,30,87
Sat 05:00 PM,102,86,38,94
Sat 06:00 PM,38,25,31,73
Sat 07:00 PM,32,20,34,95
Sat 08:00 PM,55,62,41,129
Sat 09:00 PM,85,89,62,189
Sat 10:00 PM,83,87,84,223
Sat 11:00 PM,106,93,109,272`;

const DAYS_ORDER = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const DAYS_FULL = {Mon:"Monday",Tue:"Tuesday",Wed:"Wednesday",Thu:"Thursday",Fri:"Friday",Sat:"Saturday",Sun:"Sunday"};

function hourToIndex(t){const m=t.match(/(\d+):00\s(AM|PM)/);if(!m)return 0;let h=parseInt(m[1]);if(m[2]==="AM"&&h===12)h=0;else if(m[2]==="PM"&&h!==12)h+=12;return h;}

function parseData(){
  return RAW.trim().split("\n").map(l=>{
    const m=l.match(/^(\w+)\s(.+?),(\d+),(\d+),(\d+),(\d+)$/);
    if(!m)return null;
    const day=m[1],time=m[2],hour=hourToIndex(time);
    return{day,time,hour,sent:+m[3],closed:+m[4],newConvos:+m[5],received:+m[6],totalActivity:+m[3]+ +m[4]+ +m[5]+ +m[6]};
  }).filter(Boolean);
}

function fmt(n){return n.toLocaleString();}

const METRICS=[
  {key:"newConvos",label:"New Conversations",color:"#7c3aed",desc:"When customers initiate contact"},
  {key:"received",label:"Messages Received",color:"#2563eb",desc:"Total inbound volume (new + ongoing)"},
  {key:"sent",label:"Messages Sent",color:"#059669",desc:"Agent replies — output metric"},
  {key:"closed",label:"Closed Conversations",color:"#d97706",desc:"Resolution throughput"},
];

const TT=({active,payload,label})=>{
  if(!active||!payload?.length)return null;
  return(<div style={{background:"#fff",border:"1px solid #e5e7eb",borderRadius:8,padding:"10px 14px",fontSize:11,fontFamily:"inherit",boxShadow:"0 4px 20px rgba(0,0,0,0.08)"}}>
    <p style={{fontWeight:700,marginBottom:6,color:"#111",fontSize:12}}>{label}</p>
    {payload.map((p,i)=>(<p key={i} style={{color:p.color||"#555",margin:"3px 0"}}>{p.name}: <strong>{typeof p.value==="number"?fmt(p.value):p.value}</strong></p>))}
  </div>);
};

export default function Report(){
  const [tab,setTab]=useState("overview");
  const [heatMetric,setHeatMetric]=useState("newConvos");
  const [selectedDay,setSelectedDay]=useState("Sun");

  const rows=useMemo(()=>parseData(),[]);

  const daySummary=useMemo(()=>{
    const m={};DAYS_ORDER.forEach(d=>{m[d]={sent:0,closed:0,newConvos:0,received:0,totalActivity:0};});
    rows.forEach(r=>{m[r.day].sent+=r.sent;m[r.day].closed+=r.closed;m[r.day].newConvos+=r.newConvos;m[r.day].received+=r.received;m[r.day].totalActivity+=r.totalActivity;});
    return DAYS_ORDER.map(d=>({day:d,...m[d]}));
  },[rows]);

  const demandRanking=useMemo(()=>[...daySummary].map(d=>({...d,demand:d.newConvos+d.received})).sort((a,b)=>a.demand-b.demand),[daySummary]);
  const avgDemand=useMemo(()=>demandRanking.reduce((s,d)=>s+d.demand,0)/7,[demandRanking]);

  const windowAnalysis=useMemo(()=>{
    const wins=[
      {name:"Dead Zone",range:"1 PM – 8 PM",hours:[13,14,15,16,17,18,19],color:"#059669",accent:"#ecfdf5"},
      {name:"Ramp Up",range:"8 PM – 12 AM",hours:[20,21,22,23],color:"#d97706",accent:"#fffbeb"},
      {name:"Customer Peak",range:"12 AM – 6 AM",hours:[0,1,2,3,4,5],color:"#dc2626",accent:"#fef2f2"},
      {name:"Agent Peak",range:"6 AM – 1 PM",hours:[6,7,8,9,10,11,12],color:"#2563eb",accent:"#eff6ff"},
    ];
    return wins.map(w=>{
      const slots=rows.filter(r=>w.hours.includes(r.hour));
      return{...w,
        totalNew:slots.reduce((s,r)=>s+r.newConvos,0),
        totalRecv:slots.reduce((s,r)=>s+r.received,0),
        totalSent:slots.reduce((s,r)=>s+r.sent,0),
        totalClosed:slots.reduce((s,r)=>s+r.closed,0),
      };
    });
  },[rows]);

  const backlogData=useMemo(()=>daySummary.map(d=>({day:d.day,backlog:d.received-d.sent,received:d.received,sent:d.sent})),[daySummary]);

  const dayHourly=useMemo(()=>rows.filter(r=>r.day===selectedDay).sort((a,b)=>a.hour-b.hour).map(r=>({...r,label:r.time})),[rows,selectedDay]);

  const heatColor=(val,max)=>{
    const r=max>0?val/max:0;
    if(r<0.15)return{bg:"#f0fdf4",text:"#166534"};
    if(r<0.3)return{bg:"#dcfce7",text:"#15803d"};
    if(r<0.45)return{bg:"#fef9c3",text:"#854d0e"};
    if(r<0.6)return{bg:"#fed7aa",text:"#9a3412"};
    if(r<0.75)return{bg:"#fecaca",text:"#991b1b"};
    return{bg:"#f87171",text:"#fff"};
  };

  const tabs=[
    {id:"overview",label:"Overview"},
    {id:"heatmap",label:"Heatmap"},
    {id:"hourly",label:"Hourly Drill-Down"},
    {id:"dayoff",label:"Recommendation"},
  ];

  return(
    <div style={{fontFamily:"'DM Sans','Nunito Sans',system-ui,sans-serif",background:"#fafbfc",color:"#1e293b",minHeight:"100vh",padding:"28px 24px",maxWidth:1100,margin:"0 auto"}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
      `}</style>

      {/* Letterhead */}
      <div style={{marginBottom:32,paddingBottom:20,borderBottom:"2px solid #e2e8f0"}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
          <div>
            <div style={{fontSize:11,fontWeight:600,color:"#94a3b8",letterSpacing:2,textTransform:"uppercase",marginBottom:6}}>Lucky Fours — Customer Experience</div>
            <h1 style={{fontSize:24,fontWeight:700,color:"#0f172a",lineHeight:1.2,marginBottom:4}}>Agent Scheduling & Day-Off Analysis</h1>
            <p style={{fontSize:13,color:"#64748b",lineHeight:1.5}}>Manila timezone (UTC+8) · Based on Intercom activity data across 168 hourly windows</p>
          </div>
          <div style={{textAlign:"right",fontSize:12,color:"#94a3b8",lineHeight:1.8}}>
            <div style={{fontWeight:600,color:"#475569"}}>Prepared by Ardin</div>
            <div>Head of Customer Experience</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{display:"flex",gap:1,marginBottom:24,background:"#f1f5f9",borderRadius:8,padding:3,width:"fit-content"}}>
        {tabs.map(t=>(
          <button key={t.id} onClick={()=>setTab(t.id)} style={{
            padding:"8px 20px",fontSize:12,fontWeight:600,fontFamily:"inherit",
            border:"none",borderRadius:6,cursor:"pointer",transition:"all 0.15s",
            background:tab===t.id?"#fff":"transparent",
            color:tab===t.id?"#0f172a":"#94a3b8",
            boxShadow:tab===t.id?"0 1px 3px rgba(0,0,0,0.06)":"none",
          }}>{t.label}</button>
        ))}
      </div>

      {/* ════════ OVERVIEW ════════ */}
      {tab==="overview"&&(<div>
        {/* Summary */}
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:20,marginBottom:20}}>
          <h2 style={{fontSize:15,fontWeight:700,color:"#0f172a",marginBottom:10}}>What we're looking at</h2>
          <p style={{fontSize:13,lineHeight:1.8,color:"#475569"}}>
            I've broken down our Intercom activity into Manila time to see when our customers are actually reaching out versus when our agents are active. The goal is to identify which day has the lowest customer demand so we can introduce a day off without meaningfully impacting response times. I'm ranking by <strong style={{color:"#0f172a"}}>customer demand</strong> (new conversations + messages received) rather than total activity — because agent output metrics like replies and closures drop when we're understaffed, which makes busy hours look quiet. Demand is the signal we can't control, so that's what should drive the decision.
          </p>
        </div>

        {/* KPI strip */}
        <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20}}>
          {[
            {label:"Lowest Demand",value:demandRanking[0].day,sub:`${fmt(demandRanking[0].demand)} inbound · ${((1-demandRanking[0].demand/avgDemand)*100).toFixed(0)}% below avg`,color:"#059669",bg:"#ecfdf5",border:"#a7f3d0"},
            {label:"Second Lowest",value:demandRanking[1].day,sub:`${fmt(demandRanking[1].demand)} inbound · ${((1-demandRanking[1].demand/avgDemand)*100).toFixed(0)}% below avg`,color:"#0d9488",bg:"#f0fdfa",border:"#99f6e4"},
            {label:"Highest Demand",value:demandRanking[6].day,sub:`${fmt(demandRanking[6].demand)} inbound`,color:"#dc2626",bg:"#fef2f2",border:"#fecaca"},
            {label:"Dead Zone (Manila)",value:"1–8 PM",sub:"Lowest customer activity window",color:"#7c3aed",bg:"#f5f3ff",border:"#ddd6fe"},
          ].map((k,i)=>(
            <div key={i} style={{background:k.bg,border:`1px solid ${k.border}`,borderRadius:10,padding:"14px 16px"}}>
              <div style={{fontSize:9,textTransform:"uppercase",letterSpacing:2,color:k.color,fontWeight:700,marginBottom:6,opacity:0.7}}>{k.label}</div>
              <div style={{fontSize:22,fontWeight:700,color:k.color}}>{k.value}</div>
              <div style={{fontSize:10,color:"#64748b",marginTop:4}}>{k.sub}</div>
            </div>
          ))}
        </div>

        {/* Manila time windows */}
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:20,marginBottom:20}}>
          <h3 style={{fontSize:14,fontWeight:700,color:"#0f172a",marginBottom:4}}>Manila Time Windows</h3>
          <p style={{fontSize:12,color:"#94a3b8",marginBottom:16}}>How customer demand and agent activity map across the day in our agents' timezone.</p>
          <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
            {windowAnalysis.map((w,i)=>(
              <div key={i} style={{background:w.accent,borderRadius:8,padding:14,borderLeft:`3px solid ${w.color}`}}>
                <div style={{fontSize:12,fontWeight:700,color:w.color,marginBottom:2}}>{w.name}</div>
                <div style={{fontSize:10,color:"#94a3b8",marginBottom:12}}>{w.range} Manila</div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,fontSize:10}}>
                  <div><span style={{color:"#94a3b8",fontSize:8,fontWeight:600}}>NEW CONVOS</span><div style={{color:"#7c3aed",fontWeight:700,fontSize:14}}>{fmt(w.totalNew)}</div></div>
                  <div><span style={{color:"#94a3b8",fontSize:8,fontWeight:600}}>RECEIVED</span><div style={{color:"#2563eb",fontWeight:700,fontSize:14}}>{fmt(w.totalRecv)}</div></div>
                  <div><span style={{color:"#94a3b8",fontSize:8,fontWeight:600}}>SENT</span><div style={{color:"#059669",fontWeight:600}}>{fmt(w.totalSent)}</div></div>
                  <div><span style={{color:"#94a3b8",fontSize:8,fontWeight:600}}>CLOSED</span><div style={{color:"#d97706",fontWeight:600}}>{fmt(w.totalClosed)}</div></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts row */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:20}}>
          <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
            <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:12}}>Customer Demand by Day</h3>
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={[...daySummary].sort((a,b)=>DAYS_ORDER.indexOf(a.day)-DAYS_ORDER.indexOf(b.day))} barCategoryGap="18%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                <XAxis dataKey="day" tick={{fill:"#64748b",fontSize:11}} axisLine={{stroke:"#e2e8f0"}}/>
                <YAxis tick={{fill:"#94a3b8",fontSize:9}} axisLine={{stroke:"#e2e8f0"}}/>
                <Tooltip content={<TT/>}/>
                <Bar dataKey="newConvos" name="New Conversations" stackId="a" fill="#7c3aed" radius={[0,0,0,0]}/>
                <Bar dataKey="received" name="Messages Received" stackId="a" fill="#60a5fa" radius={[3,3,0,0]}/>
                <Legend wrapperStyle={{fontSize:10}}/>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
            <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:4}}>Backlog Pressure (Received − Sent)</h3>
            <p style={{fontSize:10,color:"#94a3b8",marginBottom:10}}>Positive = more coming in than going out.</p>
            <ResponsiveContainer width="100%" height={195}>
              <BarChart data={backlogData} barCategoryGap="22%">
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
                <XAxis dataKey="day" tick={{fill:"#64748b",fontSize:11}} axisLine={{stroke:"#e2e8f0"}}/>
                <YAxis tick={{fill:"#94a3b8",fontSize:9}} axisLine={{stroke:"#e2e8f0"}}/>
                <Tooltip content={<TT/>}/>
                <Bar dataKey="backlog" name="Backlog Gap" radius={[4,4,0,0]}>
                  {backlogData.map((e,i)=>(<Cell key={i} fill={e.backlog>2500?"#ef4444":e.backlog>2000?"#f59e0b":"#10b981"}/>))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Full table */}
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
          <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:12}}>Full Breakdown — Ranked by Customer Demand</h3>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead>
              <tr style={{borderBottom:"2px solid #e2e8f0"}}>
                {["Day","New Convos","Received","Demand Total","Sent","Closed","Backlog","vs Avg"].map(h=>(
                  <th key={h} style={{padding:"8px 10px",textAlign:h==="Day"?"left":"right",color:"#94a3b8",fontWeight:600,fontSize:9,textTransform:"uppercase",letterSpacing:1}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demandRanking.map((d,i)=>{
                const diff=((d.demand/avgDemand-1)*100).toFixed(1);
                const bl=d.received-d.sent;
                return(
                  <tr key={d.day} style={{borderBottom:"1px solid #f1f5f9",background:i===0?"#f0fdf4":i===6?"#fef2f2":"#fff"}}>
                    <td style={{padding:"10px",fontWeight:700,color:i===0?"#059669":"#0f172a"}}>
                      {DAYS_FULL[d.day]}
                      {i===0&&<span style={{marginLeft:6,fontSize:8,fontWeight:700,color:"#059669",background:"#dcfce7",padding:"2px 6px",borderRadius:4}}>LOWEST</span>}
                      {i===6&&<span style={{marginLeft:6,fontSize:8,fontWeight:700,color:"#dc2626",background:"#fee2e2",padding:"2px 6px",borderRadius:4}}>HIGHEST</span>}
                    </td>
                    <td style={{padding:"10px",textAlign:"right",color:"#7c3aed",fontWeight:500}}>{fmt(d.newConvos)}</td>
                    <td style={{padding:"10px",textAlign:"right",color:"#2563eb",fontWeight:500}}>{fmt(d.received)}</td>
                    <td style={{padding:"10px",textAlign:"right",fontWeight:700,color:"#0f172a"}}>{fmt(d.demand)}</td>
                    <td style={{padding:"10px",textAlign:"right",color:"#059669"}}>{fmt(d.sent)}</td>
                    <td style={{padding:"10px",textAlign:"right",color:"#d97706"}}>{fmt(d.closed)}</td>
                    <td style={{padding:"10px",textAlign:"right",color:bl>2500?"#dc2626":"#f59e0b",fontWeight:500}}>{fmt(bl)}</td>
                    <td style={{padding:"10px",textAlign:"right",fontWeight:600,color:+diff<-5?"#059669":+diff>5?"#dc2626":"#d97706"}}>{+diff>0?"+":""}{diff}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>)}

      {/* ════════ HEATMAP ════════ */}
      {tab==="heatmap"&&(<div>
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <div>
              <h3 style={{fontSize:14,fontWeight:700,color:"#0f172a",marginBottom:2}}>Activity Heatmap — Manila Time</h3>
              <p style={{fontSize:10,color:"#94a3b8"}}>Colour intensity = volume. Toggle metrics below.</p>
            </div>
            <div style={{display:"flex",gap:4}}>
              {METRICS.map(m=>(
                <button key={m.key} onClick={()=>setHeatMetric(m.key)} style={{
                  padding:"5px 12px",fontSize:10,fontWeight:600,fontFamily:"inherit",
                  border:heatMetric===m.key?`1.5px solid ${m.color}`:"1px solid #e2e8f0",
                  borderRadius:6,cursor:"pointer",
                  background:heatMetric===m.key?`${m.color}10`:"#fff",
                  color:heatMetric===m.key?m.color:"#94a3b8",
                }}>{m.label}</button>
              ))}
            </div>
          </div>
          <div style={{fontSize:10,color:"#94a3b8",marginBottom:10,fontStyle:"italic"}}>{METRICS.find(m=>m.key===heatMetric)?.desc}</div>

          {(()=>{
            const allVals=rows.map(r=>r[heatMetric]);
            const maxVal=Math.max(...allVals);
            return(
              <div style={{overflowX:"auto"}}>
              <table style={{borderCollapse:"separate",borderSpacing:2,width:"100%",fontSize:10}}>
                <thead>
                  <tr>
                    <th style={{padding:"4px 8px",textAlign:"left",color:"#94a3b8",fontSize:9,fontWeight:600,position:"sticky",left:0,background:"#fff",zIndex:1}}>Manila</th>
                    {DAYS_ORDER.map(d=>(<th key={d} style={{padding:"4px 8px",textAlign:"center",color:"#475569",fontWeight:700,fontSize:11}}>{d}</th>))}
                  </tr>
                </thead>
                <tbody>
                  {Array.from({length:24},(_,i)=>{
                    const isQuiet=i>=13&&i<=19;
                    return(
                      <tr key={i}>
                        <td style={{padding:"3px 8px",color:isQuiet?"#059669":"#94a3b8",whiteSpace:"nowrap",fontSize:9,fontWeight:isQuiet?700:400,position:"sticky",left:0,background:"#fff",zIndex:1,borderRight:"1px solid #f1f5f9"}}>
                          {i.toString().padStart(2,"0")}:00{isQuiet&&i===13?" ← quiet":""}
                        </td>
                        {DAYS_ORDER.map(day=>{
                          const slot=rows.find(r=>r.day===day&&r.hour===i);
                          if(!slot)return<td key={day}>-</td>;
                          const val=slot[heatMetric];
                          const c=heatColor(val,maxVal);
                          return(
                            <td key={day} title={`${day} ${slot.time}: ${val}`} style={{
                              padding:"3px 5px",textAlign:"center",fontWeight:600,fontFamily:"'DM Mono',monospace",
                              background:c.bg,color:c.text,borderRadius:4,fontSize:10,
                              border:"1px solid #f8fafc",
                            }}>{val}</td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              </div>
            );
          })()}

          {/* Legend */}
          <div style={{display:"flex",gap:10,marginTop:12,fontSize:9,alignItems:"center",justifyContent:"center"}}>
            {[{label:"Low",bg:"#f0fdf4",text:"#166534"},{label:"Moderate",bg:"#dcfce7",text:"#15803d"},{label:"Medium",bg:"#fef9c3",text:"#854d0e"},{label:"Elevated",bg:"#fed7aa",text:"#9a3412"},{label:"High",bg:"#fecaca",text:"#991b1b"},{label:"Peak",bg:"#f87171",text:"#fff"}].map((l,i)=>(
              <div key={i} style={{display:"flex",alignItems:"center",gap:3}}>
                <div style={{width:14,height:14,borderRadius:3,background:l.bg,border:"1px solid #e2e8f0"}}/>
                <span style={{color:"#64748b"}}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{background:"#f0fdf4",border:"1px solid #a7f3d0",borderRadius:8,padding:14,marginTop:14,fontSize:12,lineHeight:1.8,color:"#166534"}}>
          <strong>The pattern in Manila time:</strong> Customer activity peaks from 12 AM – 6 AM Manila (daytime for our customers' markets). It drops sharply after 1 PM and stays low until around 8 PM. The 1 PM – 8 PM window is where we have the most room to reduce coverage without impacting response times.
        </div>
      </div>)}

      {/* ════════ HOURLY DRILL-DOWN ════════ */}
      {tab==="hourly"&&(<div>
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18,marginBottom:16}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
            <h3 style={{fontSize:14,fontWeight:700,color:"#0f172a"}}>{DAYS_FULL[selectedDay]} — Hour by Hour</h3>
            <div style={{display:"flex",gap:3}}>
              {DAYS_ORDER.map(d=>(
                <button key={d} onClick={()=>setSelectedDay(d)} style={{
                  padding:"5px 12px",fontSize:10,fontWeight:600,fontFamily:"inherit",
                  border:selectedDay===d?"1.5px solid #2563eb":"1px solid #e2e8f0",
                  borderRadius:5,cursor:"pointer",
                  background:selectedDay===d?"#eff6ff":"#fff",
                  color:selectedDay===d?"#2563eb":"#94a3b8",
                }}>{d}</button>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <ComposedChart data={dayHourly}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9"/>
              <XAxis dataKey="label" tick={{fill:"#94a3b8",fontSize:7}} axisLine={{stroke:"#e2e8f0"}} interval={1} angle={-45} textAnchor="end" height={50}/>
              <YAxis tick={{fill:"#94a3b8",fontSize:9}} axisLine={{stroke:"#e2e8f0"}}/>
              <Tooltip content={<TT/>}/>
              <Area type="monotone" dataKey="received" name="Msgs Received" fill="#60a5fa" fillOpacity={0.12} stroke="#2563eb" strokeWidth={1.5}/>
              <Bar dataKey="newConvos" name="New Conversations" fill="#7c3aed" radius={[3,3,0,0]} opacity={0.7}/>
              <Bar dataKey="sent" name="Msgs Sent" fill="#10b981" radius={[3,3,0,0]} opacity={0.5}/>
              <Legend wrapperStyle={{fontSize:10}}/>
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Top demand hours */}
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
          <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:10}}>Top 10 Highest Demand Hours Across the Week</h3>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead>
              <tr style={{borderBottom:"2px solid #e2e8f0"}}>
                {["#","Day","Hour (Manila)","New Convos","Received","Demand Total","Sent","Closure Gap"].map(h=>(
                  <th key={h} style={{padding:"6px 8px",textAlign:h==="Day"||h==="Hour (Manila)"?"left":"right",color:"#94a3b8",fontWeight:600,fontSize:9,textTransform:"uppercase",letterSpacing:1}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[...rows].sort((a,b)=>(b.newConvos+b.received)-(a.newConvos+a.received)).slice(0,10).map((h,i)=>(
                <tr key={i} style={{borderBottom:"1px solid #f1f5f9"}}>
                  <td style={{padding:"8px",textAlign:"right",color:"#dc2626",fontWeight:700}}>{i+1}</td>
                  <td style={{padding:"8px",fontWeight:600,color:"#0f172a"}}>{h.day}</td>
                  <td style={{padding:"8px",color:"#64748b"}}>{h.time}</td>
                  <td style={{padding:"8px",textAlign:"right",color:"#7c3aed",fontWeight:500}}>{h.newConvos}</td>
                  <td style={{padding:"8px",textAlign:"right",color:"#2563eb",fontWeight:500}}>{h.received}</td>
                  <td style={{padding:"8px",textAlign:"right",fontWeight:700,color:"#0f172a"}}>{h.newConvos+h.received}</td>
                  <td style={{padding:"8px",textAlign:"right",color:"#059669"}}>{h.sent}</td>
                  <td style={{padding:"8px",textAlign:"right",color:h.received-h.sent>200?"#dc2626":"#f59e0b",fontWeight:500}}>{h.received>h.sent?`+${h.received-h.sent}`:h.received-h.sent}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>)}

      {/* ════════ RECOMMENDATION ════════ */}
      {tab==="dayoff"&&(<div>
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:22,marginBottom:18}}>
          <h2 style={{fontSize:16,fontWeight:700,color:"#0f172a",marginBottom:14}}>My Recommendation</h2>
          <p style={{fontSize:13,lineHeight:1.9,color:"#475569",marginBottom:16}}>
            Based on the data, I'm proposing we introduce a structured day off for both agents using a staggered model. The two days with the lowest customer demand are <strong style={{color:"#0f172a"}}>{DAYS_FULL[demandRanking[0].day]}</strong> and <strong style={{color:"#0f172a"}}>{DAYS_FULL[demandRanking[1].day]}</strong>. Demand on {DAYS_FULL[demandRanking[0].day]} sits {((1-demandRanking[0].demand/avgDemand)*100).toFixed(0)}% below our weekly average — that's a significant and consistent dip.
          </p>

          {/* The model */}
          <div style={{background:"#f8fafc",border:"1px solid #e2e8f0",borderRadius:10,padding:18,marginBottom:18}}>
            <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:10}}>Proposed Schedule</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
              <div style={{background:"#ecfdf5",borderRadius:8,padding:14,borderLeft:"3px solid #059669"}}>
                <div style={{fontSize:10,fontWeight:700,color:"#059669",letterSpacing:1,marginBottom:4}}>AGENT A</div>
                <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:6}}>Off on {DAYS_FULL[demandRanking[0].day]}s</div>
                <div style={{fontSize:11,color:"#64748b",lineHeight:1.6}}>Full day off on our lowest-demand day. Agent B covers solo.</div>
              </div>
              <div style={{background:"#f0fdfa",borderRadius:8,padding:14,borderLeft:"3px solid #0d9488"}}>
                <div style={{fontSize:10,fontWeight:700,color:"#0d9488",letterSpacing:1,marginBottom:4}}>AGENT B</div>
                <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:6}}>Off on {DAYS_FULL[demandRanking[1].day]}s</div>
                <div style={{fontSize:11,color:"#64748b",lineHeight:1.6}}>Full day off on our second-lowest demand day. Agent A covers solo.</div>
              </div>
              <div style={{background:"#eff6ff",borderRadius:8,padding:14,borderLeft:"3px solid #2563eb"}}>
                <div style={{fontSize:10,fontWeight:700,color:"#2563eb",letterSpacing:1,marginBottom:4}}>ALL OTHER DAYS</div>
                <div style={{fontSize:13,fontWeight:600,color:"#0f172a",marginBottom:6}}>2 agents on duty</div>
                <div style={{fontSize:11,color:"#64748b",lineHeight:1.6}}>Full coverage on the 5 higher-demand days. No change to current model.</div>
              </div>
            </div>
          </div>

          {/* Why this works */}
          <div style={{marginBottom:18}}>
            <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:10}}>Why this works</h3>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                {icon:"✓",text:`${DAYS_FULL[demandRanking[0].day]} and ${DAYS_FULL[demandRanking[1].day]} have the lowest customer demand — we're not losing coverage when it matters most`,color:"#059669",bg:"#f0fdf4"},
                {icon:"✓",text:"Both agents get a guaranteed weekly rest day, which helps with retention and burnout",color:"#059669",bg:"#f0fdf4"},
                {icon:"✓",text:"We always have at least 1 agent on duty — no full blackout days",color:"#059669",bg:"#f0fdf4"},
                {icon:"✓",text:"The 5 busiest days keep full 2-agent coverage unchanged",color:"#059669",bg:"#f0fdf4"},
              ].map((p,i)=>(
                <div key={i} style={{background:p.bg,borderRadius:6,padding:"10px 12px",fontSize:11,color:p.color,display:"flex",gap:8,alignItems:"flex-start",lineHeight:1.6}}>
                  <span style={{fontWeight:700,fontSize:14,flexShrink:0}}>{p.icon}</span>
                  <span>{p.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* What to watch */}
          <div style={{background:"#fffbeb",border:"1px solid #fde68a",borderRadius:8,padding:14}}>
            <h4 style={{fontSize:12,fontWeight:700,color:"#92400e",marginBottom:6}}>What to monitor after rollout</h4>
            <div style={{fontSize:11,lineHeight:1.8,color:"#78350f"}}>
              Even on the quietest days, the 12 AM – 6 AM Manila window (customer daytime) still sees meaningful new conversation volume. On solo-agent days, keep an eye on first response time during this window. If FRT starts slipping beyond our targets, we can look at introducing a dead-zone break model instead — where agents only take time off during the 1 PM – 8 PM quiet window rather than a full 24 hours. That's the fallback if a full day off creates too much pressure on the solo agent.
            </div>
          </div>
        </div>

        {/* Data backing */}
        <div style={{background:"#fff",border:"1px solid #e2e8f0",borderRadius:10,padding:18}}>
          <h3 style={{fontSize:13,fontWeight:700,color:"#0f172a",marginBottom:12}}>Supporting Data — Demand Ranking</h3>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:11}}>
            <thead>
              <tr style={{borderBottom:"2px solid #e2e8f0"}}>
                {["Rank","Day","New Convos","Received","Total Demand","vs Weekly Avg"].map(h=>(
                  <th key={h} style={{padding:"8px 10px",textAlign:h==="Day"?"left":"right",color:"#94a3b8",fontWeight:600,fontSize:9,textTransform:"uppercase",letterSpacing:1}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {demandRanking.map((d,i)=>{
                const diff=((d.demand/avgDemand-1)*100).toFixed(1);
                return(
                  <tr key={d.day} style={{borderBottom:"1px solid #f1f5f9",background:i<2?"#f0fdf4":"#fff"}}>
                    <td style={{padding:"9px 10px",textAlign:"right",fontWeight:700,color:i<2?"#059669":"#94a3b8"}}>#{i+1}</td>
                    <td style={{padding:"9px 10px",fontWeight:700,color:i<2?"#059669":"#0f172a"}}>{DAYS_FULL[d.day]}</td>
                    <td style={{padding:"9px 10px",textAlign:"right",color:"#7c3aed"}}>{fmt(d.newConvos)}</td>
                    <td style={{padding:"9px 10px",textAlign:"right",color:"#2563eb"}}>{fmt(d.received)}</td>
                    <td style={{padding:"9px 10px",textAlign:"right",fontWeight:700,color:"#0f172a"}}>{fmt(d.demand)}</td>
                    <td style={{padding:"9px 10px",textAlign:"right",fontWeight:600,color:+diff<-5?"#059669":+diff>5?"#dc2626":"#d97706"}}>{+diff>0?"+":""}{diff}%</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>)}

      {/* Footer */}
      <div style={{marginTop:28,paddingTop:14,borderTop:"1px solid #e2e8f0",fontSize:10,color:"#cbd5e1",display:"flex",justifyContent:"space-between"}}>
        <span>Data source: Intercom · Manila timezone (UTC+8) · 168 hourly data points</span>
        <span>Metrics: New Conversations · Messages Received · Messages Sent · Agent Closed Conversations</span>
      </div>
    </div>
  );
}
