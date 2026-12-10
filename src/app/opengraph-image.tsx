import {ImageResponse} from "next/og";
export const alt="WorkTimeCheck — Time Calculators Made Simple";
export const size={width:1200,height:630};
export const contentType="image/png";
export default function Image(){return new ImageResponse(
  <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",justifyContent:"center",padding:"76px 90px",background:"#f4f9ff",color:"#182538",fontFamily:"Arial, sans-serif"}}>
    <div style={{display:"flex",alignItems:"center",gap:20,fontSize:46,fontWeight:800}}>
      <svg width="78" height="78" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M79.5 23.5 A40 40 0 1 0 88.5 39.5" stroke="#182538" strokeWidth="7" strokeLinecap="round"/>
        <path d="M35 44 L50 59 L86 21" stroke="#0FA968" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M50 52 V28" stroke="#182538" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="50" cy="52" r="3.5" fill="#182538"/>
      </svg>
      <span>WorkTime<span style={{color:"#0FA968"}}>Check</span></span>
    </div>
    <div style={{display:"flex",flexDirection:"column",fontSize:72,fontWeight:800,lineHeight:1.05,letterSpacing:"-3px",marginTop:62,maxWidth:950}}><span>Time calculations,</span><span style={{color:"#0FA968"}}>made simple.</span></div>
    <div style={{display:"flex",fontSize:27,color:"#526981",marginTop:34}}>Time duration · Work hours · Time cards · Clock-out times · Decimal hours</div>
  </div>,size)}
