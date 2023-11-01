"use client";

function InitialScreenLabel() {
  return (
    <div className="w-full h-60 sm:h-fit flex justify-center items-start sm:items-center">
      <svg
        //   width={737}
        //   height={398}
        viewBox="0 0 737 398"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute w-11/12 sm:w-1/3 z-0"
      >
        <g filter="url(#prefix__filter0_d_118_12)">
          <path
            d="M657.711 12H23.256c-6.627 0-12 5.373-12 12v359"
            stroke="#E8BB6F"
            strokeWidth={3}
          />
          <path
            d="M732.061 13.06a1.502 1.502 0 000-2.12l-9.546-9.547a1.5 1.5 0 00-2.122 2.122L728.879 12l-8.486 8.485a1.501 1.501 0 002.122 2.122l9.546-9.546zm-74.35.44H731v-3h-73.289v3z"
            fill="#E8BB6F"
          />
          <circle cx={11} cy={383} r={6.5} fill="#E8BB6F" stroke="#E8BB6F" />
        </g>
        <defs>
          <filter
            id="prefix__filter0_d_118_12"
            x={0}
            y={0.954}
            width={736.5}
            height={397.046}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feFlood floodOpacity={0} result="BackgroundImageFix" />
            <feColorMatrix
              in="SourceAlpha"
              values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
              result="hardAlpha"
            />
            <feOffset dy={4} />
            <feGaussianBlur stdDeviation={2} />
            <feComposite in2="hardAlpha" operator="out" />
            <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
            <feBlend
              in2="BackgroundImageFix"
              result="effect1_dropShadow_118_12"
            />
            <feBlend
              in="SourceGraphic"
              in2="effect1_dropShadow_118_12"
              result="shape"
            />
          </filter>
        </defs>
      </svg>
      <div className="w-8/12 sm:w-full z-10">
        <h1 className="font-cinzel text-3xl sm:text-xl lg:text-3xl xl:text-4xl 2xl:text-5xl leading-relaxed text-white pt-8 sm:pt-20 text-center">
          Advocacia de Excelência
        </h1>
        <p className="font-playfair text-xl sm:text-base lg:text-xl xl:text-2xl 2xl:text-3xl text-center pt-5 text-amber-300">
          Disponíveis a qualquer tempo!
        </p>
      </div>
    </div>
  );
}

export default InitialScreenLabel;
