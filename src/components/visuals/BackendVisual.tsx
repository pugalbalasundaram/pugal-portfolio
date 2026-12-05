/* Illustration: BackendVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function BackendVisual() {
  return (
    <svg viewBox="0 0 300 170"><rect x="6" y="62" width="70" height="46" rx="8" fill="#0D1220" stroke="#3b4a66"/><text x="41" y="82">Application</text><text x="41" y="94">Layer</text><rect className="pu" x="116" y="62" width="64" height="46" rx="8" fill="#0D1220" stroke="#22D3EE"/><text x="148" y="89">FastAPI</text><path d="M232 66v36a28 8 0 0 0 56 0V66" fill="#0D1220" stroke="#8B5CF6"/><ellipse cx="260" cy="66" rx="28" ry="8" fill="#16203a" stroke="#8B5CF6"/><path d="M232 82a28 8 0 0 0 56 0M232 94a28 8 0 0 0 56 0" fill="none" stroke="#3b4a66"/><text x="260" y="128">PostgreSQL</text><path className="fd" d="M76 76H116M180 76H232" stroke="#22D3EE"/><path className="fd fr" d="M232 96H180M116 96H76" stroke="#86d9a5"/><text x="96" y="68" className="d">request</text><text x="96" y="112" className="d">response</text></svg>
  );
}
