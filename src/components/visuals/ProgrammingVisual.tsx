/* Illustration: ProgrammingVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function ProgrammingVisual() {
  return (
    <div className="ed"><div className="tb"><i className="on">app.py</i><i>query.sql</i></div><div className="cl"><span className="ln" style={{animationDelay:".3s"}}><b className="kw">def</b> <b className="fn">greet</b>(name):</span><span className="ln" style={{animationDelay:"1.2s"}}>    <b className="kw">return</b> <b className="st">f"Hi, {"{"}name{"}"}"</b></span><span className="ln" style={{animationDelay:"2.1s"}}><b className="kw">SELECT</b> name <b className="kw">FROM</b> users</span><span className="ln" style={{animationDelay:"3s"}}><b className="kw">WHERE</b> active = <b className="st">TRUE</b>;<i className="cur"></i></span></div></div>
  );
}
