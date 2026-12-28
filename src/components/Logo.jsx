// The logo from the VernoraTech business card. `light` is for dark backgrounds.
export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-2.5 text-[1.3rem] font-extrabold tracking-[-.03em] sm:text-2xl">
      <svg width="38" height="33" viewBox="0 0 725 629" aria-hidden="true">
        <path
          fill={light ? '#fff' : '#224797'}
          d="M30 1L162 1C174 1 183.3 6.7 190 18L454 472C460.7 483.3 460.7 495 454 507L392 613C386 623.7 376.7 629 364 629C351.3 629 341.7 623.3 335 612L5 49C-1.7 37-1.7 25.7 5 15C10.3 5.7 18.7 1 30 1Z"
        />
        <path
          fill="#17acf0"
          d="M364 246L500 17C506.7 5.7 516 0 528 0L690 0C709.3 0 725 15.7 725 35C725 54.3 709.3 70 690 70L606 70C600.7 57.2 587.2 49.7 573.5 51.9C559.8 54.1 549.4 65.5 548.4 79.3C547.4 93.2 556 105.9 569.2 110.1C582.4 114.3 596.8 108.9 604 97L691 97L659 151L558 151C551.6 138.8 537.6 132.6 524.3 135.9C510.9 139.2 501.5 151.2 501.5 165C501.5 178.8 510.9 190.8 524.3 194.1C537.6 197.4 551.6 191.2 558 179L645 179L484 452Z"
        />
      </svg>
      <span>
        <span className={light ? undefined : 'text-blue'}>Vernora</span>Tech
      </span>
    </span>
  )
}
