import React, { memo } from "react";
import { mobileNavbar } from "../../../utilities/layoutTypes";
import { motion } from "framer-motion";

const variants = {
  open: {},
  closed: { x: "-100%" },
};
const Path = (props: any) => (
  <motion.path
    fill="transparent"
    strokeWidth="3"
    stroke="hsl(0, 0%, 70%)"
    strokeLinecap="round"
    {...props}
  />
);

const Menu: React.FC<mobileNavbar> = ({ open }) => {
  return (
    <div className="hover:cursor-pointer">
      <svg width="23" height="23" viewBox="0 0 23 23">
        <Path
          animate={open ? "open" : "closed"}
          variants={{
            closed: { d: "M 2 2.5 L 20 2.5" },
            open: { d: "M 3 16.5 L 17 2.5" },
          }}
        />
        <Path
          animate={open ? "open" : "closed"}
          variants={{
            closed: { opacity: 1, d: "M 2 9.423 L 20 9.423" },
            open: { opacity: 0, d: "M 2 9.423 L 20 9.423" },
          }}
          transition={{ duration: 0.1 }}
        />
        <Path
          animate={open ? "open" : "closed"}
          variants={{
            closed: { d: "M 2 16.346 L 20 16.346" },
            open: { d: "M 3 2.5 L 17 16.346" },
          }}
        />
      </svg>
    </div>
  );
};

export default memo(Menu);
