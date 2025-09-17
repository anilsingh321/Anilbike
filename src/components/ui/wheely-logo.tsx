
import * as React from 'react';

export function WheelyLogo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 50"
      width="200"
      height="50"
      {...props}
    >
      <text
        x="10"
        y="40"
        fontFamily="Poppins, sans-serif"
        fontSize="40"
        fontWeight="bold"
        fill="currentColor"
      >
        Wheely
      </text>
    </svg>
  );
}
