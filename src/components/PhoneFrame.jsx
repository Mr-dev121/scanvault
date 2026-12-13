/* ------------------------------------------------------------------
   PHONE FRAME
   A clean, premium device shell used to frame real app videos and
   screenshots. The screen recording already includes its own status
   bar, so the frame stays minimal: a thin titanium rim, a deep black
   bezel, subtle side buttons and a soft glass glare.
------------------------------------------------------------------- */

export default function PhoneFrame({ children, className = "" }) {
  return (
    <div className={`device ${className}`.trim()}>
      <span className="device__glow" aria-hidden="true" />
      <div className="device__body">
        <span className="device__btn device__btn--silent" aria-hidden="true" />
        <span className="device__btn device__btn--vol-up" aria-hidden="true" />
        <span className="device__btn device__btn--vol-down" aria-hidden="true" />
        <span className="device__btn device__btn--power" aria-hidden="true" />
        <div className="device__bezel">
          <div className="device__screen">
            {children}
            <span className="device__glare" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
