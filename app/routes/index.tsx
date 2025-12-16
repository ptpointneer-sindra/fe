import { Star } from "lucide-react";
import type { Route } from "./+types/index";
import { Badge } from "~/components/ui/badge";
import { ErrorDialog } from "~/components/dialog/ErrorDialog";
import { useState } from "react";
import { Link } from "react-router"; // Asumsi Anda menggunakan react-router-dom
import { Button } from "~/components/ui/button";
import { useUserStore } from "~/stores/useUserStore";
import KnowledgeBaseArticle from "~/components/home/KnowledgeBaseArticle";
import HeroSection from "~/components/home/HeroSection";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "SINDRA - SERVICE INCIDENT AND DIGITAL RESPONSE APPLICATION" },
    { name: "description", content: "Servide Incident and Digital Response Application" },
  ];
}

export default function Home() {
  return (
    <>
      <HeroSection />

      <section className="flex justify-center items-center bg-white rounded-t-[48px] -mt-12 md:rounded-t-[64px] md:-mt-16 w-full">
        <div className="flex flex-col lg:flex-row justify-between items-center max-w-5xl w-full py-16 lg:py-32 px-4 sm:px-6 lg:px-8 gap-12">
          <div className="flex flex-col justify-between items-center lg:items-start w-full lg:w-1/2 gap-8">
            <h1 className="font-[Instrument_Sans] text-accent font-bold text-3xl sm:text-4xl lg:text-5xl mb-4 text-center lg:text-left">Reliable IT Service Desk Solutions</h1>
            <h2 className="font-[Instrument_Sans] text-accent text-base lg:text-lg mb-8 lg:mb-16 text-center lg:text-left">A secure and transparent platform for incident reporting and digital response. Accessible on desktop and mobile.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full sm:w-auto">
              <Button className="p-3 px-6 bg-accent text-white font-[Instrument_Sans] rounded-md" asChild><Link to="/help-desk/guidebook">Guide Book</Link></Button>
              <Button className="p-3 px-6 bg-accent text-white font-[Instrument_Sans] rounded-md" asChild><Link to="/help-desk/create-ticket">Create Ticket</Link></Button>
              <div className="relative w-full sm:w-auto">
                <span className="block mb-2 text-center sm:absolute sm:mb-0 sm:top-1/2 sm:-translate-y-1/2 sm:-left-0 sm:-translate-x-full">Available On:</span>

                <button className="w-full sm:w-auto sm:ml-4 p-1 px-6 bg-[#00000033] text-white font-[Instrument_Sans] rounded-md flex flex-row items-center justify-center sm:justify-start gap-2">
                  <svg width="22" height="24" viewBox="0 0 22 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M14.0625 10.9828L3.71719 0.609375L16.8797 8.16562L14.0625 10.9828ZM1.01719 0C0.407813 0.31875 0 0.9 0 1.65469V22.3406C0 23.0953 0.407813 23.6766 1.01719 23.9953L13.0453 11.9953L1.01719 0ZM20.9484 10.575L18.1875 8.97656L15.1078 12L18.1875 15.0234L21.0047 13.425C21.8484 12.7547 21.8484 11.2453 20.9484 10.575ZM3.71719 23.3906L16.8797 15.8344L14.0625 13.0172L3.71719 23.3906Z" fill="#013763" />
                  </svg>
                  <div className="flex flex-col items-start">
                    <span className="text-xs text-black">Download on</span>
                    <span className="text-xs text-accent font-semibold">Google Play</span>
                  </div>
                </button>
              </div>

              <button className="w-full sm:w-auto p-1 px-6 bg-[#00000033] text-white font-[Instrument_Sans] rounded-md flex flex-row items-center justify-center sm:justify-start gap-2">
                <svg width="23" height="20" viewBox="0 0 23 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_1766_1011)">
                    <path d="M2.5 0C1.12109 0 0 1.12109 0 2.5V13.75C0 15.1289 1.12109 16.25 2.5 16.25H9.375L8.95703 17.5H6.25C5.55859 17.5 5 18.0586 5 18.75C5 19.4414 5.55859 20 6.25 20H16.25C16.9414 20 17.5 19.4414 17.5 18.75C17.5 18.0586 16.9414 17.5 16.25 17.5H13.543L13.125 16.25H20C21.3789 16.25 22.5 15.1289 22.5 13.75V2.5C22.5 1.12109 21.3789 0 20 0H2.5ZM20 2.5V11.25H2.5V2.5H20Z" fill="#013763" />
                  </g>
                  <defs>
                    <clipPath id="clip0_1766_1011">
                      <path d="M0 0H22.5V20H0V0Z" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
                <div className="flex flex-col items-start">
                  <span className="text-xs text-black">Access via</span>
                  <span className="text-xs text-accent font-semibold">Web Browser</span>
                </div>
              </button>
            </div>
          </div>

          <img className="w-full lg:w-1/2" src="/bot.png" alt="" />
        </div>
      </section>

      <section className="flex justify-center items-center bg-[#01376333]">
        <div className="flex flex-col py-12 lg:py-16 justify-center max-w-6xl w-full items-center px-4 sm:px-6 lg:px-8">

          <h1 className="font-[Instrument_Sans] font-semibold text-3xl lg:text-4xl text-[#111827] tracking-wide mb-3 text-center">TESTIMONIALS</h1>

          <p className="font-[Instrument_Sans] font-normal text-base lg:text-xl text-black mb-16 text-center">Real client experiences that build trust and reflect the reliability of our solutions</p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 w-full">
            <div className="flex flex-col p-8 bg-white rounded-xl gap-6">
              <div className="flex flex-row items-center gap-2">
                <img className="w-12 aspect-square rounded-full" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rizky" alt="" />
                <div className="flex flex-col">
                  <h3 className="font-[Inter] font-semibold text-[#111827] text-base">Ahmad Rizki</h3>
                  <span className="font-[Inter] font-normal text-[#4B5563] text-sm">IT Manager, PT Teknologi</span>
                </div>
              </div>
              <div className="flex flex-row">
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
              </div>
              <div className="w-full">
                <p className="font-[Inter] text-[#374151]">"Platform ini sangat membantu tim IT kami dalam mengelola tiket support. Response time meningkat 40% sejak menggunakan sistem ini."</p>
              </div>
            </div>
            <div className="flex flex-col p-8 bg-white rounded-xl gap-6">
              <div className="flex flex-row items-center gap-2">
                <img className="w-12 aspect-square rounded-full" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Siti" alt="" />
                <div className="flex flex-col">
                  <h3 className="font-[Inter] font-semibold text-[#111827] text-base">Siti Aminah</h3>
                  <span className="font-[Inter] font-normal text-[#4B5563] text-sm">Operasional, UKM Maju</span>
                </div>
              </div>
              <div className="flex flex-row">
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
              </div>
              <div className="w-full">
                <p className="font-[Inter] text-[#374151]">"Awalnya kami kesulitan melacak masalah, sekarang semua terdata rapi di SINDRA. Sangat transparan dan mudah digunakan."</p>
              </div>
            </div>
            <div className="flex flex-col p-8 bg-white rounded-xl gap-6">
              <div className="flex flex-row items-center gap-2">
                <img className="w-12 aspect-square rounded-full" src="https://api.dicebear.com/7.x/avataaars/svg?seed=Budi" alt="" />
                <div className="flex flex-col">
                  <h3 className="font-[Inter] font-semibold text-[#111827] text-base">Budi Santoso</h3>
                  <span className="font-[Inter] font-normal text-[#4B5563] text-sm">Finance, Bank Persada</span>
                </div>
              </div>
              <div className="flex flex-row">
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
                <Star size={16} color="#F59E0B" fill="#F59E0B" />
              </div>
              <div className="w-full">
                <p className="font-[Inter] text-[#374151]">"Fitur pelaporan digitalnya sangat akurat. Membantu kami dalam audit dan pelacakan insiden keamanan."</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <KnowledgeBaseArticle />
    </>
  );
}