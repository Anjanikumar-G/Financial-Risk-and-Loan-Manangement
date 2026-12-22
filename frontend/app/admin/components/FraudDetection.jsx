"use client";
import { useMemo, useState } from "react";
import "./AdminCharts.css";
import { ShieldAlert, AlertTriangle, SearchCheck, CheckCircle2 } from "lucide-react";

const alerts=[
 {id:"FR-501",name:"Sample Applicant A",type:"Duplicate contact detail",detail:"Contact number appears on two demo applications.",level:"High",status:"Open"},
 {id:"FR-502",name:"Sample Applicant B",type:"Document mismatch",detail:"Name differs between sample application and uploaded ID record.",level:"Medium",status:"Under Review"},
 {id:"FR-503",name:"Sample Applicant C",type:"Unusual transaction pattern",detail:"Several high-value transactions appear close together in the demo data.",level:"High",status:"Open"},
 {id:"FR-504",name:"Sample Applicant D",type:"Repeated application attempts",detail:"Multiple applications were submitted within a short demo interval.",level:"Low",status:"Closed"},
];
export default function FraudDetection(){
 const [filter,setFilter]=useState("All"); const [items,setItems]=useState(alerts);
 const visible=useMemo(()=>items.filter(x=>filter==="All"||x.status===filter),[items,filter]);
 const update=id=>setItems(old=>old.map(x=>x.id===id?{...x,status:x.status==="Open"?"Under Review":x.status==="Under Review"?"Closed":"Open"}:x));
 return <div className="module-page">
  <div className="module-heading"><div><span className="module-kicker">FRAUD MONITORING</span><h2>Fraud Detection</h2><p>Review example warning signals and track investigation status.</p></div><span className="demo-tag">SIMULATED ALERTS</span></div>
  <div className="module-stats"><article><ShieldAlert/><span>Total Demo Alerts</span><strong>{items.length}</strong></article><article><AlertTriangle/><span>Open Alerts</span><strong>{items.filter(x=>x.status==="Open").length}</strong></article><article><SearchCheck/><span>Under Review</span><strong>{items.filter(x=>x.status==="Under Review").length}</strong></article><article><CheckCircle2/><span>Closed</span><strong>{items.filter(x=>x.status==="Closed").length}</strong></article></div>
  <section className="module-panel"><div className="module-toolbar"><div><h3>Alert investigation queue</h3><p>Illustrative red flags for a classroom demonstration</p></div><label className="module-filters">Status <select value={filter} onChange={e=>setFilter(e.target.value)}>{["All","Open","Under Review","Closed"].map(x=><option key={x}>{x}</option>)}</select></label></div>
   <div className="fraud-list">{visible.map(x=><article className="fraud-item" key={x.id}><div className="fraud-icon"><ShieldAlert/></div><div className="fraud-copy"><div className="fraud-title"><strong>{x.type}</strong><span className={`risk-${x.level.toLowerCase()}`}>{x.level} indicator</span></div><p>{x.detail}</p><small>{x.id} · {x.name}</small></div><div className="fraud-action"><span className={`status-pill ${x.status.toLowerCase().replaceAll(" ","-")}`}>{x.status}</span><button onClick={()=>update(x.id)}>Update status</button></div></article>)}</div>
  </section>
  <div className="module-callout">These are fictional warning signals, not confirmed fraud. A flag should trigger verification and documented review—not an automatic accusation or account restriction. This demo does not connect to live transactions, identity databases, or machine-learning fraud models.</div>
 </div>
}
