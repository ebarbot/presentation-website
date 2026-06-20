import { Layout } from "@/app/components/Layout";
import { LinkTile } from "@/app/components/LinkTile";


export default function Simulations() {
  const pages = [
    { url: "/simulations/monte_carlo", title: "Estimation of pi by Monte Carlo method", image: "pixabay/pi.png"},
    { url: "/simulations/guess_the_word", title: "Embedding-based guessing game", image: "pixabay/guessing.png"},
    { url: "/simulations/pendulum", title: "Pendulum", image: "pixabay/swing.png"},
  ]
  return (
    <Layout title="Simulations">
      <div className="flex flex-wrap">
        {pages.map((page) => (
          <LinkTile title={page.title} url={page.url} image={page.image} key={page.url}/>
        ))}
      </div>
    </Layout>
  )
}
