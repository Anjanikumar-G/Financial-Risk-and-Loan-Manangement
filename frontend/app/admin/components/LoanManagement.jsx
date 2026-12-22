"use client";
import { useMemo, useState } from "react";
import "./AdminCharts.css";
import { Search, FileText, Clock3, CheckCircle2, XCircle, IndianRupee } from "lucide-react";

const loans = [
  { id:"LN-1001", customer:"Aarav Sharma", type:"Personal Loan", amount:250000, tenure:36, emi:8325, status:"Approved", date:"2026-12-12" },
  { id:"LN-1002", customer:"Diya Reddy", type:"Home Loan", amount:2400000, tenure:180, emi:24800, status:"Under Review", date:"2026-12-14" },
  { id:"LN-1003", customer:"Kabir Patel", type:"Education Loan", amount:650000, tenure:60, emi:13250, status:"Pending", date:"2026-12-15" },
  { id:"LN-1004", customer:"Meera Nair", type:"Vehicle Loan", amount:480000, tenure:48, emi:12170, status:"Rejected", date:"2026-12-16" },
  { id:"LN-1005", customer:"Ishaan Rao", type:"Personal Loan", amount:180000, tenure:24, emi:8240, status:"Approved", date:"2026-12-18" },
];
const money = n => new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
export default function LoanManagement(){
 const [query,setQuery]=useState(""); const [status,setStatus]=useState("All");
 const filtered=useMemo(()=>loans.filter(x=>(status==="All"||x.status===status)&&`${x.id} ${x.customer} ${x.type}`.toLowerCase().includes(query.toLowerCase())),[query,status]);
 const count=s=>loans.filter(x=>x.status===s).length;
 return <div className="module-page">
  <div className="module-heading"><div><span className="module-kicker">LENDING OPERATIONS</span><h2>Loan Management</h2><p>Review applications and monitor repayment details.</p></div><span className="demo-tag">DEMO DATA</span></div>
  <div className="module-stats">
   <article><FileText/><span>Total Applications</span><strong>{loans.length}</strong></article>
   <article><CheckCircle2/><span>Approved</span><strong>{count("Approved")}</strong></article>
   <article><Clock3/><span>Awaiting Review</span><strong>{count("Pending")+count("Under Review")}</strong></article>
   <article><IndianRupee/><span>Portfolio Requested</span><strong>{money(loans.reduce((a,x)=>a+x.amount,0))}</strong></article>
  </div>
  <section className="module-panel"><div className="module-toolbar"><div><h3>Loan Applications</h3><p>Sample records for project demonstration</p></div><label className="module-search"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search customer or loan ID"/></label></div>
   <div className="module-filters"><label>Application status <select value={status} onChange={e=>setStatus(e.target.value)}>{["All","Pending","Under Review","Approved","Rejected"].map(x=><option key={x}>{x}</option>)}</select></label><span>{filtered.length} records</span></div>
   <div className="module-table-wrap"><table className="module-table"><thead><tr><th>Loan ID</th><th>Applicant</th><th>Loan Type</th><th>Amount</th><th>Tenure</th><th>Monthly EMI</th><th>Status</th></tr></thead><tbody>{filtered.map(x=><tr key={x.id}><td>{x.id}</td><td>{x.customer}<small>{x.date}</small></td><td>{x.type}</td><td>{money(x.amount)}</td><td>{x.tenure} months</td><td>{money(x.emi)}</td><td><span className={`status-pill ${x.status.toLowerCase().replaceAll(" ","-")}`}>{x.status}</span></td></tr>)}</tbody></table>{!filtered.length&&<p className="module-empty">No matching applications.</p>}</div>
  </section>
  <p className="module-note">Demo only: records are static sample data. Approval decisions are not connected to a banking service.</p>
 </div>
}
