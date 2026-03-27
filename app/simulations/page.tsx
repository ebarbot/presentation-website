import Link from "next/link";

import { Layout } from "@/app/components/Layout";


export default function Simulations() {
  const pages = [
    { url: "/simulations/monte_carlo", title: "Estimation of pi by Monte Carlo method"},
    { url: "/simulations/guess_the_word", title: "Embedding-based guessing game"},
    { url: "/simulations/pendulum", title: "Pendulum"}
  ]
  return (
    <Layout title="Simulations">
      <div className="flex flex-wrap">
        {pages.map((page) => (
          <Link href={page.url} key={page.url} >
            <div className="bg-light-yellow rounded-2xl h-80 w-100 p-6 flex items-center justify-center m-3">
              <p className="text-3xl text-center">
                {page.title}
              </p>
            </div>
            
          </Link>
        ))}
      </div>
    </Layout>
  )
}
