import Link from "next/link";

import { cn } from "../lib/utils";


type SideMenuProps = {
    currentSection: string
}

export function SideMenu({ currentSection }: SideMenuProps) {

    const sections = [
        { title: "Home", url: "/" },
        { title: "CV", url: "/cv"},
        { title: "Simulations", url: "/simulations"},
        { title: "Science popularization", url: "/ignobel"}
    ]
    return (
        <div className="bg-orange min-h-screen w-42 p-4 flex flex-col items-center gap-4 text-xl">
            {sections.map((section) => (
                <Link 
                    href={section.url} key={section.url} 
                    className={cn(
                        "rounded-3xl py-2 px-4 no-underline hover:bg-yellow/70 text-center",
                        section.title==currentSection ? "bg-yellow" : ""
                    )}
                >
                    {section.title}
                </Link>
            ))}
        </div>
    )
}