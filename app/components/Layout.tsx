import { ReactNode } from "react";

import { SideMenu } from "./SideMenu";


type LayoutProps = {
    title: string,
    children: ReactNode,
    menuSection?: string,
}

export function Layout({ title, children, menuSection }: LayoutProps) {
    return (
        <div className="flex">
            <SideMenu currentSection={menuSection ?? title}/>
            <div className="flex flex-col gap-4 grow">
                <div className="flex">
                    <h1 className="text-4xl bg-yellow py-4 pl-6 pr-8 rounded-br-4xl">
                        {title}
                    </h1>
                </div>
                <div className="p-4">
                    {children}
                </div>
            </div>
        </div>
    )
}