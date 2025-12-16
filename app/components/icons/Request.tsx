import * as React from "react"

const RequestIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
    xmlns="http://www.w3.org/2000/svg"
    width={16}
    height={16}
    fill="none"
    {...props}
  >
    <path
      fill="#E5E7EB"
      d="M1 3h10V1a1.004 1.004 0 0 1 1.71-.71l3 3a.998.998 0 0 1 0 1.413l-3 3a.996.996 0 0 1-1.091.216A1 1 0 0 1 11 6.994V5H1a.999.999 0 1 1 0-2Zm14 8a.999.999 0 1 1 0 2H5v2a1.004 1.004 0 0 1-1.71.71l-3-3a.998.998 0 0 1 0-1.413l3-3a.996.996 0 0 1 1.091-.216 1 1 0 0 1 .62.925v2h10V11Z"
    />
  </svg>
)
export default RequestIcon
