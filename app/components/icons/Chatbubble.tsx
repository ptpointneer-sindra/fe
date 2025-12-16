import type { SVGProps } from "react"
interface SVGRProps {
    title?: string;
    titleId?: string;
}
const Chatbubble = ({
    title,
    titleId,
    ...props
}: SVGProps<SVGSVGElement> & SVGRProps) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={16}
        height={16}
        fill="none"
        aria-labelledby={titleId}
        {...props}
    >
        {title ? <title id={titleId}>{title}</title> : null}
        <g clipPath="url(#a)">
            <path
                fill="currentColor"
                d="M16 7.5c0 3.59-3.58 6.5-8 6.5-1.158 0-2.258-.2-3.252-.56a9.254 9.254 0 0 1-1.697.957C2.3 14.722 1.398 15 .5 15a.5.5 0 0 1-.356-.853l.01-.01.04-.043c.034-.038.087-.097.153-.178.128-.157.3-.388.475-.675.312-.52.61-1.2.669-1.966C.554 10.212 0 8.909 0 7.5 0 3.91 3.582 1 8 1c4.419 0 8 2.91 8 6.5Z"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="#fff" d="M0 0h16v16H0V0Z" />
            </clipPath>
        </defs>
    </svg>
)
export default Chatbubble
