import * as React from "react"
import type { SVGProps } from "react"
interface SVGRProps {
    title?: string;
    titleId?: string;
}
const CheckSolid = ({
    title,
    titleId,
    ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={24}
        height={24}
        fill="none"
        aria-labelledby={titleId}
        {...props}
    >
        {title ? <title id={titleId}>{title}</title> : null}
        <path
            fill="#fff"
            d="M12 24a12 12 0 1 0 0-24 12 12 0 0 0 0 24Zm5.297-14.203-6 6a1.12 1.12 0 0 1-1.59 0l-3-3a1.125 1.125 0 0 1 1.59-1.59l2.203 2.204 5.203-5.208a1.125 1.125 0 0 1 1.59 1.59l.004.004Z"
        />
    </svg>
)
export default CheckSolid
