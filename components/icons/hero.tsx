export function HeroIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="480"
      height="434"
      viewBox="0 0 480 434"
      fill="currentColor"
      {...props}
    >
      <path
        d="M1.16627 0.463684L0.668457 0.975891L479.133 433.482L479.631 432.97L1.16627 0.463684Z"
        fill="url(#paint0_linear_226_11451)"
      />
      <defs>
        <linearGradient
          id="paint0_linear_226_11451"
          x1="479.516"
          y1="433.103"
          x2="15.4597"
          y2="-17.203"
          gradientUnits="userSpaceOnUse"
        >
          <stop />
          <stop offset="0.18" stop-color="#030303" />
          <stop offset="0.34" stop-color="#0E0E0E" />
          <stop offset="0.49" stop-color="#202020" />
          <stop offset="0.64" stop-color="#3A3A3A" />
          <stop offset="0.79" stop-color="#5C5C5C" />
          <stop offset="0.93" stop-color="#848484" />
          <stop offset="1" stop-color="#9C9C9C" />
        </linearGradient>
      </defs>
    </svg>
  );
}
