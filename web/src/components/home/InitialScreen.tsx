import React from "react";
import Image from "next/image";

// import { Container } from './styles';

const InitialScreen: React.FC = () => {
  return (
    <div className="w-full">
      <div className="w-full h-screen bg-home-bg overflow-y-hidden">
        <div className="w-full h-screen bg-black-opacity">
          <svg
            width="737"
            height="398"
            viewBox="0 0 737 398"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g filter="url(#filter0_d_118_12)">
              <path
                d="M657.711 12L23.2564 12C16.6289 12 11.2564 17.3726 11.2564 24L11.2563 383"
                stroke="#E8BB6F"
                stroke-width="3"
              />
              <path
                d="M732.061 13.0607C732.646 12.4749 732.646 11.5251 732.061 10.9393L722.515 1.3934C721.929 0.807612 720.979 0.807612 720.393 1.3934C719.808 1.97918 719.808 2.92893 720.393 3.51472L728.879 12L720.393 20.4853C719.808 21.0711 719.808 22.0208 720.393 22.6066C720.979 23.1924 721.929 23.1924 722.515 22.6066L732.061 13.0607ZM657.711 13.5L731 13.5L731 10.5L657.711 10.5L657.711 13.5Z"
                fill="#E8BB6F"
              />
              <circle
                cx="11"
                cy="383"
                r="6.5"
                fill="#E8BB6F"
                stroke="#E8BB6F"
              />
            </g>
            <defs>
              <filter
                id="filter0_d_118_12"
                x="0"
                y="0.954102"
                width="736.5"
                height="397.046"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                  in="SourceAlpha"
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                  result="hardAlpha"
                />
                <feOffset dy="4" />
                <feGaussianBlur stdDeviation="2" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                  type="matrix"
                  values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"
                />
                <feBlend
                  mode="normal"
                  in2="BackgroundImageFix"
                  result="effect1_dropShadow_118_12"
                />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="effect1_dropShadow_118_12"
                  result="shape"
                />
              </filter>
            </defs>
          </svg>
          <div className=""></div>
        </div>
      </div>
      {/* <div className="">adsad</div> */}
    </div>
  );
};

export default InitialScreen;
