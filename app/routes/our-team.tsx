import { Check, Github, Linkedin, Mail, Search } from "lucide-react"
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
        { title: "SINDRA - Our Team" },
        { name: "description", content: "Servide Incident and Digital Response Application" },
    ];
}

interface TeamMember {
    name: string;
    role: string;
    image?: string; // Placeholder prop
}

const FAQ = () => {
    const teamLeader: TeamMember = {
        name: "Muhammad Danu Erlangga",
        role: "Project Manager", image: '/images/muhammad_danu.jpg'
    };

    // Data Anggota Tim Lainnya
    const teamMembers: TeamMember[] = [
        { name: "Eka Nur Apriliyanti", role: "System Analyst", image: '/images/eka_nur.jpg' },
        { name: "Izmi Fitriani", role: "System Analyst", image: '/images/izmi_fitriani.jpg' },
        { name: "Erin Limanda Afriana", role: "UI/UX Designer", image: '/images/erin_limanda.jpg' },
        { name: "Rahma Vania Aprilia", role: "UI/UX Designer", image: '/images/rahma_vania.jpg' },
        { name: "Fathan Surya Azinuddin", role: "Developer (Mobile Engineer)", image: '/images/fathan_surya.jpg' },
        { name: "Fabhian Carrindra Putra S.", role: "Developer (Mobile Engineer)", image: '/images/eka_nur.jpg' },
        { name: "Dimas Zain Brilliansyah", role: "Developer (Mobile Engineer)", image: '/images/dimas_zain.jpg' },
        { name: "Nanda Rizqi Abdillah", role: "Developer (Frontend Engineer)", image: '/images/nanda_rizqi.jpg' },
        { name: "Diaz Dewasa Putra", role: "Developer (Website Engineer)", image: '/images/diaz_dewasa.jpg' },
    ];
    return (
        <>
            <PageHeaderSection title="OUR TEAM" subtitle="Introduces our application along with the vision and mission that guide its development" />
            <section className="w-full py-24 text-accent font-[Instrument_Sans]">
                <div className="max-w-6xl mx-auto">

                    {/* Header Section */}
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                            Meet Our <span className="text-[#0EA5E9]">Amazing</span> Team
                        </h2>
                        <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                            Behind every great application is a team of passionate minds. Get to know the dedicated individuals who bring innovation and excellence to Sindra.
                        </p>
                    </div>

                    {/* Leader Card (Centered) */}
                    <div className="flex justify-center mb-8">
                        <div className="w-full max-w-sm">
                            <TeamCard member={teamLeader} />
                        </div>
                    </div>

                    {/* Team Grid (3 Columns) */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {teamMembers.map((member, index) => (
                            <TeamCard key={index} member={member} />
                        ))}
                    </div>

                </div>
            </section>
        </>
    )
}

const TeamCard = ({ member }: { member: TeamMember }) => {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-[0_2px_15px_-3px_rgba(0,0,0,0.07),0_10px_20px_-2px_rgba(0,0,0,0.04)] hover:shadow-lg transition-shadow duration-300 border border-slate-100 flex flex-col">
            {/* Image Area - Menggunakan div abu-abu sebagai placeholder foto studio */}
            <div className="h-96 w-full bg-gradient-to-b from-gray-200 to-gray-300 relative overflow-hidden group"> 
                <img className="object-center w-full h-full object-cover" src={member.image} alt="" />
            </div>

            {/* Content Area */}
            <div className="p-6 text-left bg-white flex flex-col h-full">
                <h3 className="font-bold text-slate-900 text-lg mb-1">{member.name}</h3>
                <p className="text-[#0EA5E9] text-sm font-medium mb-4">{member.role}</p>

                {/* Social Icons */}
                <div className="flex items-center gap-4 mt-auto">
                    <a href="#" className="p-1 rounded-md hover:bg-slate-100 transition-colors group" aria-label="LinkedIn">
                        <Linkedin className="w-4 h-4 text-[#5F6EF1] fill-current" />
                    </a>
                    <a href="#" className="p-1 rounded-md hover:bg-slate-100 transition-colors group" aria-label="GitHub">
                        <Github className="w-4 h-4 text-[#8B5CF6]" />
                    </a>
                    <a href="#" className="p-1 rounded-md hover:bg-slate-100 transition-colors group" aria-label="Email">
                        <Mail className="w-4 h-4 text-slate-600" />
                    </a>
                </div>
            </div>
        </div>
    );
};

export default FAQ