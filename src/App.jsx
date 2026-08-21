
import React, { useMemo, useState } from "react";
import {
  MapPin, Camera, Search, Bell, UserRound, Home, AlertTriangle, ClipboardList,
  CheckCircle2, Clock3, Navigation, ChevronRight, Bookmark, History, Building2,
  Plus, X, ArrowRight, Trash2, Lightbulb, Construction, SignpostBig,
  Droplets, ShieldCheck, Wrench, Users, BarChart3, Menu, CircleDot, ImagePlus
} from "lucide-react";

const ISSUES = [
  {
    id:1,
    title:"Deep pothole near intersection",
    category:"Road damage",
    icon:Construction,
    area:"Central Avenue",
    distance:0.8,
    status:"In Progress",
    reports:37,
    updated:"18 min ago",
    ticket:"FMS-2104",
    x:63,y:32,
    photo:"https://images.unsplash.com/photo-1597766353939-8565f2696fca?auto=format&fit=crop&w=1200&q=85",
    description:"Large pothole affecting the left lane near a busy intersection."
  },
  {
    id:2,
    title:"Streetlight not working",
    category:"Street lighting",
    icon:Lightbulb,
    area:"West Park",
    distance:1.5,
    status:"Assigned",
    reports:18,
    updated:"42 min ago",
    ticket:"FMS-2088",
    x:31,y:47,
    photo:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
    description:"Streetlight has been off for several nights near a pedestrian crossing."
  },
  {
    id:3,
    title:"Illegal dumping beside walkway",
    category:"Waste",
    icon:Trash2,
    area:"Riverside",
    distance:2.3,
    status:"Reported",
    reports:12,
    updated:"9 min ago",
    ticket:"FMS-2121",
    x:52,y:70,
    photo:"https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&w=1200&q=85",
    description:"Household waste and discarded furniture left beside a public path."
  },
  {
    id:4,
    title:"Damaged stop sign",
    category:"Road signs",
    icon:SignpostBig,
    area:"North Heights",
    distance:3.7,
    status:"Resolved",
    reports:9,
    updated:"1 hr ago",
    ticket:"FMS-2019",
    x:43,y:18,
    photo:"https://images.unsplash.com/photo-1508948956644-0017e845d797?auto=format&fit=crop&w=1200&q=85",
    description:"Stop sign was leaning and partially obscured."
  },
  {
    id:5,
    title:"Water leaking onto pavement",
    category:"Water",
    icon:Droplets,
    area:"Market District",
    distance:2.9,
    status:"Assigned",
    reports:24,
    updated:"27 min ago",
    ticket:"FMS-2097",
    x:78,y:59,
    photo:"https://images.unsplash.com/photo-1502740479091-635887520276?auto=format&fit=crop&w=1200&q=85",
    description:"Continuous leak from pavement edge creating a slippery surface."
  }
];

const NAV = [
  {key:"explore",label:"Explore issues",icon:Home},
  {key:"report",label:"Report a problem",icon:Camera},
  {key:"mine",label:"My reports",icon:ClipboardList},
  {key:"saved",label:"Saved issues",icon:Bookmark},
  {key:"admin",label:"Operations",icon:BarChart3}
];

export default function App(){
  const [page,setPage]=useState("explore");
  const [query,setQuery]=useState("");
  const [selected,setSelected]=useState(ISSUES[0]);
  const [saved,setSaved]=useState([1,3]);
  const [mobile,setMobile]=useState(false);
  const [reportDone,setReportDone]=useState(false);
  const [submitted,setSubmitted]=useState(null);

  const filtered=useMemo(()=>{
    const q=query.trim().toLowerCase();
    if(!q) return ISSUES;
    return ISSUES.filter(i=>`${i.title} ${i.category} ${i.area} ${i.status}`.toLowerCase().includes(q));
  },[query]);

  return <div className="app-shell">
    <aside className={"sidebar "+(mobile?"open":"")}>
      <div>
        <div className="brand" onClick={()=>setPage("explore")}>
          <div className="brand-mark">F</div>
          <div><strong>FixMyStreet</strong><span>REPORT • TRACK • IMPROVE</span></div>
        </div>
        <nav>
          {NAV.map(n=>{const I=n.icon;return <button key={n.key} className={page===n.key?"active":""} onClick={()=>{setPage(n.key);setMobile(false)}}><I size={18}/><span>{n.label}</span></button>})}
        </nav>
      </div>
      <div className="side-card">
        <ShieldCheck size={18}/>
        <div><b>Public demo</b><p>All reports, locations and authority updates are fictional.</p></div>
      </div>
    </aside>

    <main>
      <header className="topbar">
        <div className="top-left">
          <button className="mobile-menu" onClick={()=>setMobile(!mobile)}><Menu size={20}/></button>
          <div><p className="eyebrow">CIVIC ISSUE NETWORK</p><h1>{title(page)}</h1></div>
        </div>
        <div className="top-actions">
          <button className="icon-btn"><Bell size={17}/><i/></button>
          <button className="profile"><UserRound size={17}/></button>
        </div>
      </header>

      {page==="explore"&&<Explore query={query} setQuery={setQuery} filtered={filtered} selected={selected} setSelected={setSelected} saved={saved} setSaved={setSaved} setPage={setPage}/>}
      {page==="report"&&<Report done={reportDone} setDone={setReportDone} setSubmitted={setSubmitted} setPage={setPage}/>}
      {page==="mine"&&<MyReports submitted={submitted}/>}
      {page==="saved"&&<Saved saved={saved} setSaved={setSaved} setSelected={setSelected} setPage={setPage}/>}
      {page==="admin"&&<Admin/>}
    </main>
  </div>
}

function title(page){
  return {explore:"Issues around you",report:"Report a problem",mine:"My reports",saved:"Saved issues",admin:"Operations dashboard"}[page]
}

function statusClass(status){
  return status.toLowerCase().replaceAll(" ","-");
}

function Explore({query,setQuery,filtered,selected,setSelected,saved,setSaved,setPage}){
  return <section className="explore-layout">
    <div className="feed">
      <div className="hero">
        <div>
          <span className="hero-chip"><CircleDot size={13}/> COMMUNITY-POWERED REPORTING</span>
          <h2>See a problem?<br/><em>Put it on the map.</em></h2>
          <p>Report damaged public infrastructure, follow what happens next, and make recurring local problems visible.</p>
        </div>
        <div className="hero-action">
          <button onClick={()=>setPage("report")}><Camera size={18}/> Report an issue</button>
          <span>Usually takes under a minute</span>
        </div>
      </div>

      <div className="quick-stats">
        <div><span>Open issues</span><b>148</b><small>across demo areas</small></div>
        <div><span>Resolved this week</span><b>62</b><small>fictional cases</small></div>
        <div><span>Community reports</span><b>1.8K</b><small>demo confirmations</small></div>
      </div>

      <div className="search-box"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search potholes, lights, waste, water…"/></div>

      <div className="section-head"><div><p className="eyebrow">RECENT REPORTS</p><h3>Problems near you</h3></div><span>{filtered.length} issues</span></div>

      <div className="issue-list">
        {filtered.map(issue=>{
          const I=issue.icon;
          return <article key={issue.id} className={"issue-card "+(selected?.id===issue.id?"selected":"")} onClick={()=>setSelected(issue)}>
            <div className="issue-photo"><img src={issue.photo} alt={issue.title}/><span className={"status "+statusClass(issue.status)}>{issue.status}</span></div>
            <div className="issue-main">
              <div className="issue-top">
                <div><p><I size={13}/>{issue.category}</p><h4>{issue.title}</h4><span><MapPin size={12}/>{issue.area} · {issue.distance} km</span></div>
                <button className={saved.includes(issue.id)?"saved":""} onClick={e=>{e.stopPropagation();setSaved(s=>s.includes(issue.id)?s.filter(id=>id!==issue.id):[...s,issue.id])}}><Bookmark size={15} fill={saved.includes(issue.id)?"currentColor":"none"}/></button>
              </div>
              <div className="issue-footer"><span><Users size={13}/>{issue.reports} reports</span><span><Clock3 size={13}/>{issue.updated}</span><b>{issue.ticket}</b></div>
            </div>
          </article>
        })}
      </div>
    </div>

    <aside className="map-side">
      <div className="map-toolbar"><span><i/> Issue map</span><button><Navigation size={14}/> Locate me</button></div>
      <div className="fake-map">
        <div className="street s1"/><div className="street s2"/><div className="street s3"/><div className="street s4"/>
        <div className="label l1">CENTRAL</div><div className="label l2">RIVERSIDE</div><div className="label l3">MARKET</div>
        {filtered.map(issue=><button key={issue.id} className={"marker "+statusClass(issue.status)+" "+(selected?.id===issue.id?"selected":"")} style={{left:`${issue.x}%`,top:`${issue.y}%`}} onClick={()=>setSelected(issue)}><issue.icon size={15}/><b>{issue.reports}</b></button>)}
      </div>
      <div className="detail-card">
        <img src={selected.photo} alt={selected.title}/>
        <div><span>{selected.ticket}</span><h4>{selected.title}</h4><p>{selected.area} · {selected.status}</p></div>
        <button onClick={()=>setPage("mine")}>Track <ChevronRight size={14}/></button>
      </div>
    </aside>
  </section>
}

function Report({done,setDone,setSubmitted,setPage}){
  const [form,setForm]=useState({type:"Road damage",area:"",desc:""});
  if(done)return <div className="page-content success-page"><div className="success-icon"><CheckCircle2 size={40}/></div><p className="eyebrow">REPORT CREATED</p><h2>Your issue is now trackable.</h2><p>A demo case number has been created. In a real system, the report could be routed to the relevant local authority or service team.</p><button className="primary" onClick={()=>{setDone(false);setPage("mine")}}>Track my report</button></div>;

  const submit=e=>{
    e.preventDefault();
    const ticket="FMS-"+Math.floor(2200+Math.random()*700);
    setSubmitted({ticket,title:form.type==="Road damage"?"New road damage report":form.type,area:form.area,status:"Reported",updated:"Just now"});
    setDone(true);
  };

  return <div className="page-content report-grid">
    <div className="report-copy">
      <span className="hero-chip"><Camera size={14}/> PHOTO + LOCATION + CATEGORY</span>
      <h2>Turn a street problem<br/>into a trackable case.</h2>
      <p>Instead of posting into a social-media void, create a report with a clear category, location and status trail.</p>
      <div className="report-image"><img src="https://images.unsplash.com/photo-1597766353939-8565f2696fca?auto=format&fit=crop&w=1200&q=85" alt="Road repair area"/><div><b>One report. One case number.</b><span>Residents can follow progress without repeatedly starting from zero.</span></div></div>
      <div className="steps">
        <div><span>1</span><section><b>Capture the issue</b><p>Add a clear photo and choose the problem type.</p></section></div>
        <div><span>2</span><section><b>Confirm the area</b><p>Use a general location so the issue can be routed correctly.</p></section></div>
        <div><span>3</span><section><b>Track the response</b><p>Watch the case move from reported to resolved.</p></section></div>
      </div>
    </div>

    <form className="report-form" onSubmit={submit}>
      <div className="form-head"><div><p className="eyebrow">NEW ISSUE</p><h3>Create a report</h3></div><AlertTriangle size={22}/></div>
      <label>Problem type<select value={form.type} onChange={e=>setForm({...form,type:e.target.value})}><option>Road damage</option><option>Street lighting</option><option>Waste / dumping</option><option>Road signs</option><option>Water leak</option><option>Other public infrastructure</option></select></label>
      <label>Area or street<input required value={form.area} onChange={e=>setForm({...form,area:e.target.value})} placeholder="e.g. Central Avenue"/></label>
      <label>Description<textarea required value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="Describe what is damaged or unsafe…"/></label>
      <div className="upload-box"><ImagePlus size={24}/><b>Add a real-world photo</b><span>Photo upload is represented visually in this frontend demo.</span></div>
      <div className="form-note"><ShieldCheck size={17}/><span><b>Generalized portfolio demo</b><small>No live municipality, GPS, account or case-management data is connected.</small></span></div>
      <button className="primary full" type="submit">Submit report <ArrowRight size={16}/></button>
    </form>
  </div>
}

function MyReports({submitted}){
  const rows=[
    submitted || {ticket:"FMS-2142",title:"Broken pavement edge",area:"West Park",status:"Assigned",updated:"Today"},
    {ticket:"FMS-2051",title:"Blocked storm drain",area:"Central Avenue",status:"In Progress",updated:"Yesterday"},
    {ticket:"FMS-1984",title:"Streetlight outage",area:"Riverside",status:"Resolved",updated:"08 Aug"}
  ];
  return <div className="page-content">
    <div className="page-intro"><p className="eyebrow">YOUR CASES</p><h2>From report<br/>to resolution.</h2><p>Each report keeps one case number and a visible status trail.</p></div>
    <div className="report-tracker">
      {rows.map((r,i)=><article key={i}>
        <div className="tracker-head"><div><span>{r.ticket}</span><h3>{r.title}</h3><p><MapPin size={12}/>{r.area}</p></div><strong className={"status "+statusClass(r.status)}>{r.status}</strong></div>
        <div className="status-steps">
          {["Reported","Assigned","In Progress","Resolved"].map((s,idx)=>{
            const current=["Reported","Assigned","In Progress","Resolved"].indexOf(r.status);
            return <div key={s} className={idx<=current?"done":""}><i>{idx<current?<CheckCircle2 size={14}/>:idx===current?<CircleDot size={14}/>:null}</i><span>{s}</span></div>
          })}
        </div>
        <footer><span>Last update: {r.updated}</span><button>View details <ChevronRight size={14}/></button></footer>
      </article>)}
    </div>
  </div>
}

function Saved({saved,setSaved,setSelected,setPage}){
  return <div className="page-content">
    <div className="page-intro"><p className="eyebrow">WATCHLIST</p><h2>Keep an eye on<br/>issues that matter to you.</h2><p>Save reports in areas you use often and return to them quickly.</p></div>
    <div className="saved-grid">
      {ISSUES.filter(i=>saved.includes(i.id)).map(issue=><article key={issue.id}><img src={issue.photo} alt={issue.title}/><div><button className="remove" onClick={()=>setSaved(s=>s.filter(id=>id!==issue.id))}><X size={15}/></button><span>{issue.category}</span><h3>{issue.title}</h3><p><MapPin size={12}/>{issue.area}</p><footer><strong className={"status "+statusClass(issue.status)}>{issue.status}</strong><button onClick={()=>{setSelected(issue);setPage("explore")}}>Open report <ArrowRight size={14}/></button></footer></div></article>)}
    </div>
  </div>
}

function Admin(){
  const jobs=[
    {ticket:"FMS-2104",issue:"Pothole",area:"Central Avenue",team:"Roads Team 2",status:"In Progress"},
    {ticket:"FMS-2097",issue:"Water leak",area:"Market District",team:"Water Crew 1",status:"Assigned"},
    {ticket:"FMS-2088",issue:"Streetlight",area:"West Park",team:"Electrical 4",status:"Assigned"},
    {ticket:"FMS-2121",issue:"Illegal dumping",area:"Riverside",team:"Unassigned",status:"Reported"}
  ];
  return <div className="page-content">
    <div className="admin-head"><div><p className="eyebrow">SERVICE OPERATIONS</p><h2>Manage the work,<br/>not just the complaints.</h2><p>A staff-side view can help teams triage incoming reports, assign crews and close completed cases.</p></div><button className="primary"><Plus size={15}/> Create work order</button></div>
    <div className="admin-metrics"><div><AlertTriangle/><span><small>OPEN CASES</small><b>148</b></span></div><div><Wrench/><span><small>IN PROGRESS</small><b>39</b></span></div><div><Clock3/><span><small>AVG RESPONSE</small><b>6.8h</b></span></div><div><CheckCircle2/><span><small>RESOLVED WEEK</small><b>62</b></span></div></div>
    <div className="work-table">
      <div className="work-head"><span>Case</span><span>Issue</span><span>Area</span><span>Assigned team</span><span>Status</span></div>
      {jobs.map((j,i)=><div className="work-row" key={i}><span>{j.ticket}</span><span>{j.issue}</span><span>{j.area}</span><span>{j.team}</span><span className={"status "+statusClass(j.status)}>{j.status}</span></div>)}
    </div>
  </div>
}
