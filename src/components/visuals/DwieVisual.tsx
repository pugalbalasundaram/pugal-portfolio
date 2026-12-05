/* Illustration: DwieVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function DwieVisual() {
  return (
    <><svg viewBox="0 0 400 320" style={{position:"absolute",inset:"0",width:"100%",height:"100%"}}><g fill="#0D1220" stroke="var(--ac)" strokeWidth="1.5"><rect x="20" y="40" width="70" height="50" rx="6"/><rect x="20" y="120" width="70" height="50" rx="6"/><rect x="20" y="200" width="70" height="50" rx="6" stroke="var(--ac2)"/></g><g stroke="#3b4a66" fill="none"><path d="M90 65h60M90 145h60M90 225h60M190 100l60 60M190 160h60M190 220l60-60"/></g><g fill="#0D1220" stroke="var(--cy)" strokeWidth="1.5"><circle className="pn" cx="170" cy="65" r="14"/><circle className="pn" cx="170" cy="145" r="14" style={{animationDelay:".6s"}}/><circle className="pn" cx="170" cy="225" r="14" style={{animationDelay:"1.2s"}}/><rect x="270" y="110" width="110" height="100" rx="12" stroke="var(--ac2)"/></g><path d="M285 140h80M285 160h60M285 180h70" stroke="var(--cy)" strokeWidth="3" opacity=".6"/></svg></>
  );
}
