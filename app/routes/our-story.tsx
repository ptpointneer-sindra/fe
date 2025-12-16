import { Check, Search } from "lucide-react"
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
        { title: "SINDRA - Our Story" },
        { name: "description", content: "Servide Incident and Digital Response Application" },
    ];
}

const FAQ = () => {
    return (
        <>
            <PageHeaderSection title="OUR STORY" subtitle="Introduces our application along with the vision and mission that guide its development" />
            <section className="w-full py-24 text-accent font-[Instrument_Sans]">
                <div className="w-full max-w-6xl mx-auto p-4 md:p-8 font-['Instrument_Sans'] text-slate-800 space-y-12">

                    {/* Section 1: Top Area (What is SINDRA & Logo) */}
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Card: What is Sindra? */}
                        <div className="bg-white p-8 rounded-2xl shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] border border-slate-100 h-full flex flex-col justify-center">
                            <h2 className="text-[#0F172A] text-2xl font-bold mb-4">What is SINDRA?</h2>
                            <p className="text-slate-600 text-sm leading-relaxed text-justify">
                                SINDRA is a digital platform designed to streamline IT support and service management within an organization. At its core, it functions as a Service Desk and Incident Response Application, where users can easily report technical problems or request specific services through a ticketing system. Once a ticket is created, SINDRA automatically routes it to the appropriate department or technician, ensuring that issues are handled by the right people without unnecessary delays. The system also provides transparency by allowing users to monitor the status of their requests in real time, from the moment a ticket is submitted until it is resolved.
                            </p>
                        </div>

                        {/* Logo Area */}
                        <div className="flex flex-col items-center justify-center p-8">
                            {/* Custom SVG Logo Replica */}
                            <div className="w-48 h-32 relative mb-2">
                                <svg viewBox="0 0 200 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                                    <path d="M30 60 L60 30 L90 80 L120 20 L150 50 L180 40" stroke="#14B8A6" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                                    <circle cx="30" cy="60" r="8" fill="#0EA5E9" />
                                    <circle cx="60" cy="30" r="8" fill="#0EA5E9" />
                                    <circle cx="60" cy="90" r="8" fill="#0EA5E9" />
                                    <circle cx="120" cy="20" r="8" fill="#14B8A6" />
                                    <circle cx="150" cy="50" r="8" fill="#14B8A6" />
                                    <circle cx="120" cy="100" r="8" fill="#14B8A6" />
                                    <circle cx="180" cy="40" r="8" fill="#22C55E" />
                                    {/* Connecting lines aimed to mimic the graph structure */}
                                    <path d="M30 60 C40 80 50 90 60 90 C80 90 100 100 120 100 C140 100 160 60 180 40" stroke="#14B8A6" strokeWidth="8" strokeLinecap="round" />
                                </svg>
                            </div>
                            <h1 className="text-6xl font-bold text-[#0F172A] tracking-wide">SINDRA</h1>
                        </div>
                    </div>

                    {/* Section 2: Our Vision */}
                    <div className="bg-blue-50/80 p-10 rounded-2xl shadow-sm text-center relative overflow-hidden">
                        <h2 className="text-xl font-bold mb-4 text-[#0F172A]">Our Vision</h2>
                        <p className="text-slate-600 max-w-3xl mx-auto mb-6">
                            To create innovative and impactful digital solutions that simplify technology service management in the modern era.
                        </p>
                        {/* Decorative Dots */}
                        <div className="flex justify-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                            <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                            <div className="w-2 h-2 rounded-full bg-blue-300"></div>
                        </div>
                    </div>

                    {/* Section 3: Our Mission */}
                    <div className="space-y-6">
                        <h2 className="text-center text-xl font-bold text-[#0F172A]">Our Mission</h2>

                        <div className="space-y-4">
                            <MissionItem text="To develop relevant, innovative, and user-friendly digital products and services." />
                            <MissionItem text="To provide solutions that enhance efficiency, transparency, and service quality." />
                            <MissionItem text="To foster a collaborative ecosystem between the government and the community." />
                            <MissionItem text="To prioritize security, reliability, and sustainability in every technological solution." />
                            <MissionItem text="To continuously adapt to technological advancements to meet future needs." />
                        </div>
                    </div>

                    {/* Section 4: Bottom Description Text */}
                    <div className="text-slate-600 text-xs md:text-sm leading-relaxed text-justify space-y-4 border-t border-slate-100 pt-8">
                        <p>
                            SINDRA is an integrated platform that simplifies the way organizations handle IT services and incidents. It is designed as a one-stop solution for employees and stakeholders to report problems, request services, and track the progress of their tickets without confusion. Instead of relying on emails, phone calls, or scattered communication channels, SINDRA brings everything into a structured system where issues are logged, assigned, and resolved according to established workflows.
                        </p>
                        <p>
                            The strength of SINDRA lies in its combination of automation and transparency. The application automatically assigns tickets to the right team, applies escalation rules if deadlines are missed, and keeps users informed with real-time updates. This creates not only efficiency but also accountability across departments. In addition, the platform hosts a comprehensive Knowledge Base, allowing users to find quick solutions to common issues and reducing unnecessary delays.
                        </p>
                        <p>
                            By offering a balance between self-service resources and professional IT support, SINDRA helps organizations improve service quality, minimize downtime, and foster trust between users and support teams. It is more than a reporting tool—it is a digital ecosystem for collaboration, knowledge sharing, and continuous service improvement.
                        </p>
                    </div>

                </div>
            </section>
        </>
    )
}

const MissionItem = ({ text }: { text: string }) => (
    <div className="flex items-center gap-4 bg-blue-50/50 hover:bg-blue-100/50 transition-colors p-4 px-6 rounded-xl shadow-sm">
        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-[#14B8A6] flex items-center justify-center">
            <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
        </div>
        <span className="text-slate-700 text-sm font-medium">{text}</span>
    </div>
);

export default FAQ