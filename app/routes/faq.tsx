import { Search } from "lucide-react"
import PageHeaderSection from "~/components/layout/PageHeaderSection"
import type { Route } from "./+types/faq"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "~/components/ui/accordion"

export function meta({ }: Route.MetaArgs) {
    return [
        { title: "SINDRA - Frequently Asked Questions" },
        { name: "description", content: "Servide Incident and Digital Response Application" },
    ];
}

const faqs = [
    {
        title: "What is SINDRA and how does it work?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "How do I report an incident in SINDRA?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "Can I integrate SINDRA with other tools?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "How can I track my ticket’s progress?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "How can I contact the technician?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "How can I reopen a closed ticket?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
    {
        title: "How does SINDRA handle data security and compliance?",
        content: "SINDRA is a comprehensive service desk tool designed to..."
    },
]

const FAQ = () => {
    return (
        <>
            <PageHeaderSection title="Privacy Policy" subtitle="Displays details of our privacy practices and data protection policy" />
            <section className="w-full py-24 text-accent font-[Instrument_Sans]">
                <div className="flex flex-col mx-auto max-w-6xl pb-24">
                    <h1 className="text-center text-4xl font-semibold leading-12">
                        FAQ <br />
                        Frequently Asked Questions
                    </h1>
                </div>
                <div className="w-full bg-[#0189C833]">
                    <div className="mx-auto max-w-6xl py-20">
                        <h1 className="text-accent text-4xl font-bold mb-16">Got Questions About <span className="text-black">SINDRA?</span></h1>
                        <p className="font-[Inter] text-black max-w-xl mb-8">Find answers to common questions about our Service & Incident Digital Response Application</p>
                        <div className="flex flex-row gap-4">
                            <div className="relative">
                                <Search className="absolute inset-3" />
                                <input type="text" className="p-3 pl-11 w-xs border-accent border rounded-md placeholder:text-[#ADAEBC] text-accent focus:outline-0" />
                            </div>
                            <button className="p-3 px-5 rounded-md text-white bg-accent">Search</button>
                        </div>
                    </div>
                </div>
                <div className="mx-auto max-w-5xl py-24 font-[Inter]">
                    <h1 className="text-center text-3xl font-bold text-[#111827]">
                        Popular Questions
                    </h1>
                    <p className="mt-4 text-center text-[#4B5563]">
                        Most frequently asked questions about SINDRA
                    </p>
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full space-y-4"
                    >
                        {faqs.map((faq, index) => (
                            <AccordionItem
                                key={index}
                                value={`item-${index}`}
                                className="border rounded-lg"
                            >
                                <AccordionTrigger className="font-semibold font-[Inter] p-4 hover:no-underline text-[#111827] text-lg">
                                    {faq.title}
                                </AccordionTrigger>
                                <AccordionContent className="p-4 pt-0 text-muted-foreground">
                                    {faq.content}
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </div>
            </section>
        </>
    )
}

export default FAQ