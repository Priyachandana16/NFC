/** One blue drop falls, spreads and curls into the NFC Co. symbol. About 1 second. CSS only. */
export default function LogoDrop() {
  return (
    <svg className="logodrop" viewBox="60 45 1265 915" width="76" height="55" aria-hidden="true">
      <defs>
        <clipPath id="logodrop-clip">
          <circle className="logodrop-spread" cx="420" cy="700" r="820" />
        </clipPath>
      </defs>
      <g fill="#1262E8" stroke="#1262E8" strokeLinecap="round" strokeLinejoin="round">
        <path
          clipPath="url(#logodrop-clip)"
          stroke="none"
          d="M105 765 L275 468 C330 375 405 332 498 332 C575 332 628 364 672 428 L893 738 L1125 611 C1155 595 1185 622 1168 655 C1130 725 1085 795 1040 845 C990 903 925 936 845 936 C765 936 705 900 652 832 L515 645 L415 815 C382 870 345 903 285 903 L165 903 C100 903 70 835 105 765 Z"
        />
        <path className="logodrop-arc a1" d="M813 284 C935 290 1060 372 1112 497" fill="none" strokeWidth="59" pathLength={1} />
        <path className="logodrop-arc a2" d="M797 396 C890 404 975 458 1021 553" fill="none" strokeWidth="59" pathLength={1} />
        <path className="logodrop-arc a3" d="M797 507 C855 514 905 550 931 605" fill="none" strokeWidth="59" pathLength={1} />
        <path
          className="logodrop-star"
          d="M1153 92 C1175 160 1207 193 1276 215 C1207 238 1175 270 1153 338 C1131 270 1099 238 1030 215 C1099 193 1131 160 1153 92 Z"
          strokeWidth="44"
        />
        <path
          className="logodrop-drop"
          stroke="none"
          d="M0 -120 C35 -62 78 -18 78 30 A78 78 0 0 1 -78 30 C-78 -18 -35 -62 0 -120 Z"
        />
      </g>
    </svg>
  );
}
