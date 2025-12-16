"use client"

import { Link } from "react-router" // Pastikan 'react-router-dom' atau 'next/link'
import { useIsMobile } from "~/hooks/use-mobile"
import { guestNavigationMenu, userNavigationMenu, type NavItem } from "~/config/navigation.config"
import {
    NavigationMenu,
    NavigationMenuList,
    NavigationMenuItem,
    NavigationMenuTrigger,
    NavigationMenuContent,
    NavigationMenuLink,
    navigationMenuTriggerStyle,
} from "../ui/navigation-menu"
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu"
import { cn } from "~/lib/utils"
import type React from "react"
import LogoutButton from "./LogoutButton"

// --- IMPOR YANG SAYA TAMBAHKAN ---
import { FilePlusCorner, Menu } from "lucide-react"
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetClose
} from "~/components/ui/sheet"
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "~/components/ui/accordion"
import { Separator } from "~/components/ui/separator"
// --- AKHIR IMPOR TAMBAHAN ---


interface NavigationBarProps {
    userType: '' | 'guest' | 'user' | 'admin-opd' | 'admin-kota' | 'admin-bidang' | 'admin-seksi' | 'teknisi' | string
}

const NavigationBar: React.FC<NavigationBarProps> = ({ userType }) => {
    const isMobile = useIsMobile()

    let navMenu = [] as NavItem[]

    switch (userType) {
        case '':
            navMenu = guestNavigationMenu
            break;
        case 'user':
            navMenu = userNavigationMenu
            break;
        default:
            navMenu = guestNavigationMenu
            break;
    }

    return (
      <div className="flex flex-row bg-[#013763] w-full sticky inset-0 h-fit p-2 justify-center z-50">
        <div className="flex flex-row max-w-6xl w-full p-1 justify-between items-center">
          <div className="flex flex-col justify-center items-center">
            <img className="max-w-12" src="/logo.png" alt="" />
            <h1 className="text-white font-[Arimo] font-bold tracking-widest">
              SINDRA
            </h1>
          </div>

          {/* --- BLOK KODE ASLI ANDA, DIBUNGKUS UNTUK DESKTOP ('lg:') --- */}
          <div className="hidden lg:block">
            <NavigationMenu viewport={isMobile}>
              {" "}
              {/* <-- KODE ANDA TETAP ADA */}
              <NavigationMenuList className="flex-wrap">
                {navMenu.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    {item.children ? (
                      <>
                        <NavigationMenuTrigger className="bg-transparent text-white hover:bg-[#012745] hover:text-[white] focus:bg-[#012745] focus:text-white data-[state=open]:hover:bg-[#012745] data-[state=open]:text-white data-[state=open]:focus:bg-[#012745] data-[state=open]:bg-[#012745]">
                          {item.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="group-data-[viewport=false]/navigation-menu:bg-[#013763CC] data-[active=true]:focus:bg-[#013763CC] data-[active=true]:hover:bg-[#013763CC] focus:bg-[#013763CC] focus:text-white backdrop-blur-sm rounded-lg p-3 border border-transparent">
                          <ul className="flex flex-col gap-1 w-[220px]">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <NavigationMenuLink
                                  className="data-[active=true]:focus:bg-[#012745] data-[active=true]:hover:bg-[#012745] data-[active=true]:bg-[#012745] data-[active=true]:text-white hover:bg-[#012745] hover:text-white focus:bg-[#012745] focus:text-white"
                                  asChild
                                >
                                  <Link
                                    to={child.to ?? "#"}
                                    className="flex items-center gap-2 rounded-md px-3 py-2 text-white transition-all font-[Inter]"
                                  >
                                    {child.icon && <child.icon size={16} />}
                                    {child.label}
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <NavigationMenuLink
                        asChild
                        className={cn(
                          navigationMenuTriggerStyle(),
                          "bg-transparent text-white hover:bg-[#012745] hover:text-[white] focus:bg-[#012745] focus:text-white data-[state=open]:hover:bg-[#012745] data-[state=open]:text-white data-[state=open]:focus:bg-[#012745] data-[state=open]:bg-[#012745]"
                        )}
                      >
                        <Link to={item.to ?? "#"}>{item.label}</Link>
                      </NavigationMenuLink>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          {/* --- AKHIR BLOK KODE ASLI ANDA --- */}

          {/* --- BLOK KODE ASLI ANDA, DIBUNGKUS UNTUK DESKTOP ('lg:') --- */}
          {userType == "guest" && (
            <div className="hidden lg:flex flex-row gap-4">
              <img src="/translate.png" className="w-8 h-8" alt="" />
              <a
                href="https://bispro.digitaltech.my.id/"
                className="bg-primary hover:bg-primary/90 cursor-pointer text-white font-[Inter] text-sm font-medium p-2 rounded-lg"
              >
                Login
              </a>
            </div>
          )}
          {userType == "user" && (
            <div className="hidden lg:flex flex-row gap-4 items-center">
              <FilePlusCorner color="#fff" />
              <img src="/translate.png" className="w-8 h-8" alt="" />
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="w-12 aspect-square rounded-full cursor-pointer">
                    <img
                      className="w-12 aspect-square rounded-full"
                      src="https://avatar.iran.liara.run/public"
                      alt=""
                    />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-[#013763CC] font-[Instrument_Sans] hover:bg-[#013763CC] focus:bg-[#013763CC] text-white focus:text-white backdrop-blur-sm rounded-lg p-3 border border-transparent">
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center ...">
                      View Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center ...">
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/profile" className="flex items-center ...">
                      Notification
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <LogoutButton />
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          )}
          {/* --- AKHIR BLOK KODE ASLI ANDA --- */}

          {/* --- KODE SHEET YANG SAYA TAMBAHKAN (HANYA MUNCUL DI MOBILE) --- */}
          <div className="lg:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <button className="text-white p-2">
                  <Menu size={28} />
                </button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="bg-[#013763] text-white border-l-0 w-[300px] overflow-y-auto"
              >
                {/* Header di dalam Sheet */}
                <div className="flex flex-col justify-center items-center py-4">
                  <img className="max-w-16" src="/logo.png" alt="Sindra Logo" />
                  <h1 className="text-white font-[Arimo] font-bold tracking-widest text-lg">
                    SINDRA
                  </h1>
                </div>
                <Separator className="bg-white/20" />

                {/* Navigasi Mobile (menggunakan logic navMenu Anda) */}
                <nav className="flex flex-col py-4 space-y-2">
                  {navMenu.map((item) =>
                    item.children ? (
                      <Accordion
                        key={item.label}
                        type="single"
                        collapsible
                        className="w-full"
                      >
                        <AccordionItem
                          value={item.label}
                          className="border-b-0"
                        >
                          <AccordionTrigger className="text-white font-[Inter] text-base py-3 px-2 hover:no-underline hover:bg-[#012745] rounded-md">
                            {item.label}
                          </AccordionTrigger>
                          <AccordionContent className="pb-0 pl-4">
                            {item.children.map((child) => (
                              <SheetClose key={child.label} asChild>
                                <Link
                                  to={child.to ?? "#"}
                                  className="flex items-center gap-3 rounded-md px-2 py-3 text-white/80 hover:text-white transition-all font-[Inter] text-sm"
                                >
                                  {child.icon && <child.icon size={16} />}
                                  {child.label}
                                </Link>
                              </SheetClose>
                            ))}
                          </AccordionContent>
                        </AccordionItem>
                      </Accordion>
                    ) : (
                      <SheetClose key={item.label} asChild>
                        <Link
                          to={item.to ?? "#"}
                          className="block rounded-md px-2 py-3 text-base font-[Inter] text-white hover:bg-[#012745]"
                        >
                          {item.label}
                        </Link>
                      </SheetClose>
                    )
                  )}
                </nav>

                <Separator className="bg-white/20" />

                {/* Aksi Kanan - Mobile (menggunakan logic userType Anda) */}
                <div className="py-4 space-y-3">
                  {userType === "guest" && (
                    <SheetClose asChild>
                      <a
                        href="https://bispro.digitaltech.my.id/"
                        className="bg-primary hover:bg-primary/90 w-full block text-center cursor-pointer text-white font-[Inter] text-sm font-medium p-2 rounded-lg"
                      >
                        Login
                      </a>
                    </SheetClose>
                  )}
                  {userType === "user" && (
                    <>
                      <SheetClose asChild>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 rounded-md px-2 py-3 text-white transition-all font-[Inter] text-base hover:bg-[#012745]"
                        >
                          View Profile
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 rounded-md px-2 py-3 text-white transition-all font-[Inter] text-base hover:bg-[#012745]"
                        >
                          Settings
                        </Link>
                      </SheetClose>
                      <SheetClose asChild>
                        <Link
                          to="/profile"
                          className="flex items-center gap-2 rounded-md px-2 py-3 text-white transition-all font-[Inter] text-base hover:bg-[#012745]"
                        >
                          Notification
                        </Link>
                      </SheetClose>
                      <Separator className="bg-white/20" />
                      <div className="px-2">
                        <LogoutButton />
                      </div>
                    </>
                  )}
                  {/* Aksi Tambahan Mobile */}
                  <div className="flex items-center gap-3 px-2 py-3 cursor-pointer text-white hover:bg-[#012745] rounded-md">
                    <img
                      src="/translate.png"
                      className="w-6 h-6"
                      alt="Translate"
                    />
                    <span>Translate</span>
                  </div>
                  {userType === "user" && (
                    <SheetClose asChild>
                      <Link
                        to="/create-ticket"
                        className="flex items-center gap-3 px-2 py-3 cursor-pointer text-white hover:bg-[#012745] rounded-md"
                      >
                        <FilePlusCorner className="w-6 h-6" />
                        <span>Create Ticket</span>
                      </Link>
                    </SheetClose>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
          {/* --- AKHIR BLOK SHEET TAMBAHAN --- */}
        </div>
      </div>
    );
}

export default NavigationBar