"use client";
import { useState } from "react";
export default function Home(){
 const [tokens,setTokens]=useState(1000000); const [price,setPrice]=useState(5);
 const current=tokens/1000000*price; const optimized=current*0.35;
 return <main style={{padding:40,fontFamily:"sans-serif",maxWidth:700,margin:"auto"}}>
 <h1>Meterline LLM Cost Optimizer</h1><p>Find cheaper models, caching and routing savings.</p>
 <label>Monthly tokens<br/><input type="number" value={tokens} onChange={e=>setTokens(+e.target.value)} style={{padding:10,width:"100%"}}/></label><br/><br/>
 <label>Current price per 1M tokens ($)<br/><input type="number" value={price} onChange={e=>setPrice(+e.target.value)} style={{padding:10,width:"100%"}}/></label>
 <h2>Current cost: ${current.toFixed(2)}/month</h2><h2>Optimized cost: ${optimized.toFixed(2)}/month</h2>
 <h2>You save: ${(current-optimized).toFixed(2)}/month</h2></main>
}
