import * as React from "react"

const SLAIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={14}
        fill="none"
        {...props}
    >
        <path
            fill="currentColor"
            d="M1 0c.553 0 1 .447 1 1v10.5c0 .275.225.5.5.5H15a.999.999 0 1 1 0 2H2.5A2.5 2.5 0 0 1 0 11.5V1c0-.553.447-1 1-1Zm3 3c0-.553.447-1 1-1h6a.999.999 0 1 1 0 2H5c-.553 0-1-.447-1-1Zm1 2h4a.999.999 0 1 1 0 2H5a.999.999 0 1 1 0-2Zm0 3h8a.999.999 0 1 1 0 2H5a.999.999 0 1 1 0-2Z"
        />
    </svg>
)
export default SLAIcon
