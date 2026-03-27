import parse from "html-react-parser";
import katex from "katex";


export default function Equation({ latexFormula }: { latexFormula: string }) {
    const htmlEquation = katex.renderToString(
        latexFormula,
        {
            throwOnError: false
        }
    )

    return (
        parse(htmlEquation)
    )
}

