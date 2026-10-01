'use client'
import { Layout } from "@/app/components/Layout";
import { LinkTile } from "@/app/components/LinkTile"


export default function Home() {
    return (
        <Layout title="Home">
          <p>Hello, my name is Eliott Barbot, and this is my presentation website.</p>
          <p>I am a French engineer, who graduated from CentraleSupélec, specialising in programming and machine learning.</p>
          <div className="my-4">
            <p>Here you can find:</p>
            <ul>
              <li>My CV</li>
              <li>Some simulations, and explanations about the science behind them</li>
              <li>Some science popularization posts that I have written about the Ig Nobel awards</li>
              <li>Maybe other things in the future</li>
            </ul>
          </div>
          <div className="flex flex-wrap">
            <LinkTile title="CV" url="/cv" image="pixabay/cv.png"/>
            <LinkTile title="Simulations" url="/simulations" image="pixabay/simulation.png"/>
            <LinkTile title="Science popularization" url="/ignobel" image="pixabay/science_popularization.jpg"/>
            <LinkTile title="Source code of this website" url="https://github.com/ebarbot/presentation-website" image="pixabay/code.png"/>
          </div>
        </Layout>
    )
}
