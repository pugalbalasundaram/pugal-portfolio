/* Illustration: DataOddaVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function DataOddaVisual() {
  return (
    <><div style={{position:"absolute",inset:"0",background:"repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 7px)"}}></div><div className="bx" style={{left:"14%",top:"30%",width:"26%",height:"42%"}}></div><div className="bx" style={{left:"52%",top:"42%",width:"22%",height:"32%",borderColor:"#F87171",animationDelay:"1s"}}></div><div className="scan"></div><span style={{position:"absolute",left:"14%",top:"24%",font:".7rem monospace",color:"var(--cy)"}}>object</span><span style={{position:"absolute",left:"52%",top:"36%",font:".7rem monospace",color:"#F87171"}}>anomaly</span></>
  );
}
