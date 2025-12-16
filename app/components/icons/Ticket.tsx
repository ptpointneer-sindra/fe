import * as React from "react"

const TicketIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={27}
        height={24}
        fill="none"
        {...props}
    >
        <g clipPath="url(#a)">
            <path
                fill="currentColor"
                d="M3 3C1.345 3 0 4.345 0 6v3c0 .412.347.736.736.872a2.253 2.253 0 0 1 0 4.256c-.39.136-.736.46-.736.872v3c0 1.655 1.345 3 3 3h21c1.655 0 3-1.345 3-3v-3c0-.412-.347-.736-.736-.872a2.253 2.253 0 0 1 0-4.256c.39-.136.736-.46.736-.872V6c0-1.655-1.345-3-3-3H3Zm3 5.25v7.5c0 .413.338.75.75.75h13.5c.413 0 .75-.337.75-.75v-7.5a.752.752 0 0 0-.75-.75H6.75a.752.752 0 0 0-.75.75ZM4.5 7.5C4.5 6.67 5.17 6 6 6h15c.83 0 1.5.67 1.5 1.5v9c0 .83-.67 1.5-1.5 1.5H6c-.83 0-1.5-.67-1.5-1.5v-9Z"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="currentColor" d="M0 0h27v24H0V0Z" />
            </clipPath>
        </defs>
    </svg>
)
export default TicketIcon
