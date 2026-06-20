import Link from "next/link";

type LinkTileProps = {
    title: string,
    url: string,
    image: string,
}

export function LinkTile({ title, url, image }: LinkTileProps) {
    return (
        <Link href={url}>
            <div
                className="border border-orange hover:border-4 rounded-2xl h-80 w-100 p-3 m-3"
            >
                <div 
                    className="flex items-center justify-center bg-contain bg-center bg-no-repeat h-full w-full p-3"
                    style={{ backgroundImage: `url(/images/${image})` }}  
                >
                    <p className="text-3xl text-center bg-light-yellow rounded-xl border border-yellow p-2 opacity-85">
                        {title}
                    </p>
                </div>
            </div>
        </Link>
    )
}