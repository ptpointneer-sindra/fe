import React from "react"
import { ChevronRight } from "lucide-react"
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
} from "~/components/ui/breadcrumb"
import { Link } from "react-router";

interface BreadcrumbLinkItem {
    label: string;
    href: string;
}

interface PageHeaderProps {
    title: string;
    subtitle: string;
    parents?: BreadcrumbLinkItem[];
}
const PageHeaderSection: React.FC<PageHeaderProps> = ({
    title,
    subtitle,
    parents = []
}) => {
    return (
        <div className="p-2 w-full bg-gradient-to-b from-[#0189C8CC] via-[#17A8B8C6] to-[#32CDA5BF] py-12">
            <div className="flex flex-col mx-auto w-full max-w-6xl">
                <Breadcrumb className="mb-4">
                    <BreadcrumbList>
                        <BreadcrumbItem>
                            <BreadcrumbLink asChild>
                                <Link to="/" className="text-secondary font-[Instrument_Sans] font-semibold text-base">
                                    Home
                                </Link>
                            </BreadcrumbLink>
                        </BreadcrumbItem>

                        {parents.map((parent) => (
                            <React.Fragment key={parent.href}>
                                <ChevronRight stroke="#fff" strokeWidth={1.25} />
                                <BreadcrumbItem>
                                    <BreadcrumbLink asChild>
                                        <Link to={parent.href} className="text-secondary font-[Instrument_Sans] font-semibold text-base">
                                            {parent.label}
                                        </Link>
                                    </BreadcrumbLink>
                                </BreadcrumbItem>
                            </React.Fragment>
                        ))}

                        <ChevronRight stroke="#fff" strokeWidth={1.25} />

                        <BreadcrumbItem>
                            <BreadcrumbPage className="text-white font-[Instrument_Sans] font-semibold text-base">
                                {title}
                            </BreadcrumbPage>
                        </BreadcrumbItem>
                    </BreadcrumbList>
                </Breadcrumb>
                <h1 className="text-white font-[Instrument_Sans] font-semibold text-lg">{title}</h1>
                <h3 className="text-white font-[Instrument_Sans] font-medium text-base">{subtitle}</h3>
            </div>
        </div>
    )
}

export default PageHeaderSection