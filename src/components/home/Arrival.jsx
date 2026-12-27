import { ChevronsRight, Plane } from '@ceylon/icons';

// The dialog is closed in static HTML. The small startup module can run it
// before React hydrates, so Skip and Escape work even on a slow connection.
export default function Arrival() {
  return (
    <dialog id="arrival" className="arrival" aria-label="Welcome to Sri Lanka" suppressHydrationWarning>
      <div className="arrival-sky" aria-hidden="true" />
      <svg
        className="windrose"
        aria-hidden="true"
        viewBox="-250 -250 500 500"
        fill="none"
        stroke="currentColor"
        strokeWidth=".65"
      >
        <circle r="227" strokeDasharray="1 5" />
        <circle r="206" />
        <circle r="199" strokeDasharray="1 15" />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 22.5 + ')'}>
            <path d="M0 -15 Q-70 -100 0 -190 Q70 -100 0 -15 M0 -65L0 -190" />
            <path d="M0 -212l-3 -7 3 -7 3 7z" fill="currentColor" />
          </g>
        ))}
      </svg>
      <div className="flight-head">
        <div className="brand">
          <img src="/mark.svg" width="56" height="56" alt="" />
          <span>
            Ceylon<small>Holidays</small>
          </span>
        </div>
        <button type="button" className="skip-flight">
          Skip intro <ChevronsRight size={17} />
        </button>
      </div>
      <div className="invitation">
        <div className="salute">
          <span>Ayubowan</span>Welcome to
        </div>
        <div className="island-mask" aria-label="Sri Lanka" role="img">
          {['sigiriya', 'ella', 'mirissa'].map((name) => (
            <span aria-hidden="true" key={name} className={'land-' + name}>
              Sri Lanka
            </span>
          ))}
        </div>
        <div className="flight-scenes" aria-hidden="true">
          <span>01 Sigiriya</span>
          <span>02 Ella</span>
          <span>03 Mirissa</span>
        </div>
      </div>
      <div className="boarding">
        <div className="ticket">
          <div className="ticket-head">
            <span>Island boarding pass</span>
            <span>CH 01</span>
          </div>
          <div className="ticket-route">
            <div>
              <strong>You</strong>
              <small>Departure</small>
            </div>
            <svg viewBox="0 0 240 62" aria-hidden="true">
              <path
                d="M8 51 Q120 -30 232 51"
                fill="none"
                stroke="currentColor"
                strokeDasharray="4 5"
                strokeWidth="1.6"
                opacity=".55"
              />
              <circle cx="8" cy="51" r="4" fill="currentColor" />
              <circle cx="232" cy="51" r="5" fill="#b37222" />
              <g className="plane-path">
                <Plane
                  x="-15"
                  y="-15"
                  size={30}
                  fill="currentColor"
                  strokeWidth="1.1"
                  transform="rotate(45)"
                />
              </g>
            </svg>
            <div>
              <strong>CMB</strong>
              <small>Colombo</small>
            </div>
          </div>
          <div className="runway">
            <i />
          </div>
        </div>
        <div className="stub">
          <span className="orbit" aria-hidden="true" />
          <button
            type="button"
            aria-label="Enter Sri Lanka now, or hold to speed up the flight"
            className="land-now"
          >
            <Plane size={22} />
            <small>Hold</small>
          </button>
          <span aria-hidden="true" className="stamp">
            Arrived
            <br />
            Sri Lanka
          </span>
        </div>
      </div>
    </dialog>
  );
}
