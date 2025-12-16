import * as React from "react"
import type { SVGProps } from "react"
interface SVGRProps {
    title?: string;
    titleId?: string;
}
const ClockSolid = ({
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
            d="M12 0a12 12 0 1 1 0 24 12 12 0 0 1 0-24Zm-1.125 5.625V12c0 .375.188.727.502.938l4.5 3a1.122 1.122 0 0 0 1.56-.315 1.121 1.121 0 0 0-.314-1.56L13.125 11.4V5.625c0-.623-.502-1.125-1.125-1.125s-1.125.502-1.125 1.125Z"
        />
    </svg>
)
export default ClockSolid
