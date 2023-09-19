import * as React from "react";

function Menu(props: React.SVGProps<SVGSVGElement>) {
  return (
    <div className="hover:cursor-pointer">
      <svg
        width={35}
        height={20}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <rect y={15.849} width={35} height={3.962} rx={1.981} fill="#D2D2D2" />
        <rect y={7.925} width={35} height={3.962} rx={1.981} fill="#D2D2D2" />
        <rect width={35} height={3.962} rx={1.981} fill="#D2D2D2" />
      </svg>
    </div>
  );
}

export default Menu;
