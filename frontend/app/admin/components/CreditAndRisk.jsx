"use client";
import { useState } from "react";
import "./AdminCharts.css";
import { Gauge, TrendingUp, ShieldCheck, Info } from "lucide-react";

const applicants=[
 {id:"CR-201",name:"Aarav Sharma",income:65000,debt:12000,score:782,history:"Good",util:24},
 {id:"CR-202",name:"Diya Reddy",income:42000,debt:21000,score:645,history:"Fair",util:58},
 {id:"CR-203",name:"Kabir Patel",income:38000,debt:24500,score:572,history:"Needs review",util:81},
 {id:"CR-204",name:"Meera Nair",income:90000,debt:18000,score:811,history:"Good",util:19},
];
const money=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n);
function riskFor(a){if(a.score<600||a.debt/a.income>=0.5||a.util>=80)return "High";if(a.score<700||a.debt/a.income>=0.35||a.util>=50)return "Medium";return "Low";}
export default function CreditRiskAnalysis(){
 const [selected,setSelected]=useState(applicants[0].id); const a=applicants.find(x=>x.id===selected); const dti=Math.round(a.debt/a.income*100); const risk=riskFor(a);
 return <div className="module-page">
  <div className="module-heading"><div><span className="module-kicker">CREDIT INTELLIGENCE</span><h2>Credit &amp; Risk Analysis</h2><p>Explore sample borrower indicators and explainable risk bands.</p></div><span className="demo-tag">RULE-BASED DEMO</span></div>
  <div className="module-stats"><article><Gauge/><span>Applicants Reviewed</span><strong>{applicants.length}</strong></article><article><TrendingUp/><span>Average Credit Score</span><strong>{Math.round(applicants.reduce((s,x)=>s+x.score,0)/applicants.length)}</strong></article><article><ShieldCheck/><span>Low Risk Profiles</span><strong>{applicants.filter(x=>riskFor(x)==="Low").length}</strong></article><article><Info/><span>Assessment Factors</span><strong>4</strong></article></div>
  <section className="module-panel risk-layout"><div><h3>Borrower profile</h3><p>Select a sample applicant to inspect the indicators.</p><label className="risk-select">Applicant<select value={selected} onChange={e=>setSelected(e.target.value)}>{applicants.map(x=><option key={x.id} value={x.id}>{x.name} — {x.id}</option>)}</select></label>
   <div className="risk-score"><span>Illustrative credit score</span><strong>{a.score}</strong><small>Out of 900 · sample value, not a bureau score</small></div>
  </div><div className="risk-details"><h3>Assessment summary</h3><div className="risk-band"><span>Indicative risk band</span><strong className={`risk-${risk.toLowerCase()}`}>{risk} Risk</strong></div>
   <div className="risk-metric"><span>Monthly income</span><b>{money(a.income)}</b></div><div className="risk-metric"><span>Existing monthly debt</span><b>{money(a.debt)}</b></div><div className="risk-metric"><span>Debt-to-income ratio</span><b>{dti}%</b></div><div className="risk-meter"><i style={{width:`${Math.min(dti,100)}%`}}/></div><div className="risk-metric"><span>Credit utilisation</span><b>{a.util}%</b></div><div className="risk-metric"><span>Repayment history</span><b>{a.history}</b></div>
  </div></section>
  <div className="module-callout">This demonstration uses transparent example thresholds: High if score is below 600, debt-to-income is at least 50%, or utilisation is at least 80%; Medium for intermediate indicators; otherwise Low. These are illustrative rules, not validated lending criteria. A real credit decision requires verified data, policy review, and human oversight.</div>
 </div>
}