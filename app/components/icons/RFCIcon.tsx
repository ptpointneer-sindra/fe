import type { SVGProps } from "react"

interface SVGRProps {
  title?: string;
  titleId?: string;
}

const RFCIcon = ({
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
        <g clipPath="url(#a)">
            <path
                fill="#BFDBFE"
                d="M1.5 4.5h15v-3A1.502 1.502 0 0 1 19.064.436l4.5 4.5a1.497 1.497 0 0 1 0 2.118l-4.5 4.5a1.494 1.494 0 0 1-1.636.324 1.5 1.5 0 0 1-.928-1.388V7.5h-15C.67 7.5 0 6.83 0 6s.67-1.5 1.5-1.5Zm21 12c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5h-15v3a1.502 1.502 0 0 1-2.564 1.064l-4.5-4.5a1.497 1.497 0 0 1 0-2.119l4.5-4.5a1.493 1.493 0 0 1 1.636-.323 1.5 1.5 0 0 1 .928 1.387v3h15v-.01Z"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="#fff" d="M0 0h24v24H0V0Z" />
            </clipPath>
        </defs>
    </svg>
)
export default RFCIcon
