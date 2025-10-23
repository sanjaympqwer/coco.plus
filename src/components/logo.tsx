import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 30"
      width="120"
      height="30"
      {...props}
    >
      <text
        x="0"
        y="15"
        fontFamily="Inter, sans-serif"
        fontSize="16"
        fontWeight="600"
        fill="currentColor"
        dominantBaseline="middle"
      >
        CocoPlus
      </text>
    </svg>
  );
}
