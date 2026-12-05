/* Illustration: HeisenParseVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function HeisenParseVisual() {
  return (
    <><svg viewBox="0 0 400 320" style={{position:"absolute",inset:"0",width:"100%",height:"100%"}}><g stroke="#3b4a66" strokeWidth="3"><path d="M30 60h90M30 90h60M30 120h110M30 150h70M30 180h95"/></g><g stroke="var(--cy)" fill="#0D1220" strokeWidth="1.5"><path d="M290 50 230 120M290 50 350 120M230 120 200 200M230 120 260 200M350 120 350 200" fill="none"/><circle className="pn" cx="290" cy="50" r="13"/><circle className="pn" cx="230" cy="120" r="13" style={{animationDelay:".4s"}}/><circle className="pn" cx="350" cy="120" r="13" style={{animationDelay:".8s"}}/><circle className="pn" cx="200" cy="200" r="13" style={{animationDelay:"1.2s"}}/><circle className="pn" cx="260" cy="200" r="13" style={{animationDelay:"1.6s"}}/><circle className="pn" cx="350" cy="200" r="13" style={{animationDelay:"2s"}}/></g></svg></>
  );
}
