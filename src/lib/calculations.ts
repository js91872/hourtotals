/** Duration arithmetic uses seconds; payroll uses unrounded minutes until display. */
export function duration(value:string):number|null {
 const v=value.trim(); if(!v)return null;
 if(/^\d+(?:\.\d+)?$/.test(v))return Number(v)*60;
 const match=v.match(/^(\d+):(\d{2})(?::(\d{2}(?:\.\d+)?))?$/);
 if(!match||+match[2]>59||+(match[3]||0)>=60)return null;
 return +match[1]*3600 + +match[2]*60 + +(match[3]||0);
}
export function averageDuration(values:string[]){
 const entries=values.filter(v=>v.trim()!=="").map(duration);
 return !entries.length||entries.some(v=>v===null)?null:entries.reduce<number>((a,v)=>a+v!,0)/entries.length;
}
export function hms(seconds:number){const n=Math.round(Math.abs(seconds));return `${seconds<0?'−':''}${Math.floor(n/3600)}h ${String(Math.floor(n%3600/60)).padStart(2,'0')}m ${String(n%60).padStart(2,'0')}s`;}
export function payroll(minutes:number[],threshold=40,multiplier=1.5,rate=0){
 if(minutes.some(n=>!Number.isFinite(n)||n<0)||!Number.isFinite(threshold)||threshold<0||!Number.isFinite(multiplier)||multiplier<1||!Number.isFinite(rate)||rate<0)throw new Error("Payroll requires complete, valid inputs.");
 let regular=0,overtime=0;const weeks:number[]=[];
 for(let i=0;i<minutes.length;i+=7){const total=minutes.slice(i,i+7).reduce((a,b)=>a+b,0);weeks.push(total);regular+=Math.min(total,threshold*60);overtime+=Math.max(0,total-threshold*60);}
 return {regular,overtime,weeks,total:regular+overtime,pay:(regular+overtime*multiplier)/60*rate};
}
export function pto(start:number,perPeriod:number,periods:number,used:number,day:number){return {earned:perPeriod*periods,balance:start+perPeriod*periods-used,days:day>0?(start+perPeriod*periods-used)/day:null};}

/** Credits are capped each period. Planned leave is taken after the last credit. */
export function cappedPto(start:number,perPeriod:number,periods:number,used:number,day:number,cap:number|null){
 if([start,perPeriod,periods,used,day].some(v=>!Number.isFinite(v)||v<0)||!Number.isInteger(periods)||periods>520||day<=0||cap!==null&&(!Number.isFinite(cap)||cap<0))return null;
 const available=cap===null?perPeriod*periods:Math.min(perPeriod*periods,Math.max(0,cap-start));
 const balance=start+available-used;
 return {earned:available,blocked:perPeriod*periods-available,balance,days:balance/day};
}

/** A date-time without an offset is interpreted in the visitor's local timezone. */
export function localDateDuration(start:string,end:string,breakMinutes:number){
 const a=new Date(start).getTime(),b=new Date(end).getTime();
 if(!start||!end||!Number.isFinite(a)||!Number.isFinite(b)||!Number.isFinite(breakMinutes)||breakMinutes<0||b<a||breakMinutes>(b-a)/60000)return null;
 return {elapsed:(b-a)/60000,net:(b-a)/60000-breakMinutes};
}

export function decimalBatch(input:string){
 const lines=input.split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
 if(lines.length>100)return {rows:[],error:"Paste no more than 100 values at a time."};
 const rows:{original:string;minutes:number}[]=[];
 for(let i=0;i<lines.length;i++){
  if(!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(lines[i])||Number(lines[i])>1000)return {rows:[],error:`Line ${i+1}: use a nonnegative decimal number of hours (up to 1000).`};
  rows.push({original:lines[i],minutes:Math.round(Number(lines[i])*60)});
 }
 return {rows,error:null};
}

export function accrualRate(mode:string,annual:number,frequency:number,perPeriod:number){return mode==="annual"?(Number.isFinite(annual)&&annual>=0&&Number.isFinite(frequency)&&frequency>0?annual/frequency:NaN):(Number.isFinite(perPeriod)&&perPeriod>=0?perPeriod:NaN);}
