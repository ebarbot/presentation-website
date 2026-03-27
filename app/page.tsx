'use client'
import { Layout } from "@/app/components/Layout";


export default function Home() {
    return (
        <Layout title="Home">
          <p>Hello, my name is Eliott Barbot and this is my presentation website</p>
          <p>Here you can find:</p>
          <ul>
            <li>My CV</li>
            <li>Some simulations, and explanations about the science behind them</li>
            <li>Maybe other things in the future</li>
          </ul>
          <p>The code of this website can be found <a href="https://github.com/ebarbot/presentation-website" className="underline">here</a></p>
        </Layout>
    )
}
