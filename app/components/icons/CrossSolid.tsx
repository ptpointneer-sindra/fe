import * as React from "react"
import type { SVGProps } from "react"
interface SVGRProps {
    title?: string;
    titleId?: string;
}
const CrossSolid = ({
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
            fill="currentColor"
            d="M12 24a12 12 0 1 0 0-24 12 12 0 0 0 0 24ZM8.203 8.203a1.12 1.12 0 0 1 1.59 0l2.202 2.203 2.203-2.203a1.125 1.125 0 0 1 1.59 1.59l-2.204 2.202 2.204 2.203a1.125 1.125 0 0 1-1.59 1.59l-2.203-2.204-2.203 2.204a1.125 1.125 0 0 1-1.59-1.59l2.204-2.203-2.203-2.203a1.12 1.12 0 0 1 0-1.589Z"
        />
    </svg>
)
export default CrossSolid
