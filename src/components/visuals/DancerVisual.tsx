/* Illustration: DancerVisual. Decorative; animation via CSS/SMIL (paused for reduced motion by VisualFrame). */
export default function DancerVisual() {
  return (
    <svg viewBox="0 0 120 80"><g><animateTransform attributeName="transform" type="rotate" values="-2 52 72;3 52 72;-2 52 72" dur="5s" repeatCount="indefinite"/><g fill="none" stroke="#dbe3f5" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="52" cy="14" r="4.5" fill="#dbe3f5" stroke="none"/><path d="M52 21Q50 33 52 44"/><path d="M52 26Q64 20 76 12"/><path d="M52 27Q42 30 33 36"/><path d="M52 44Q47 58 42 72"/><path d="M52 44Q68 47 84 40"/></g></g><g fill="none" strokeLinecap="round"><path className="pu" d="M78 12Q88 14 94 24" stroke="#22D3EE" strokeWidth="1.5"/><path className="pu" style={{animationDelay:".6s"}} d="M86 40Q96 38 102 46" stroke="#8B5CF6" strokeWidth="1.5"/><path className="pu" style={{animationDelay:"1.2s"}} d="M31 38Q22 42 18 52" stroke="#3B82F6" strokeWidth="1.5"/></g><path d="M30 74H78" stroke="#3b4a66"/></svg>
  );
}
