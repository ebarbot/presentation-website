"use client";

import { useState } from "react";
import {
  CartesianGrid,
  XAxis,
  YAxis,
  Scatter,
  Cell,
  ComposedChart,
  Line,
} from "recharts";

import Equation from "@/app/components/Equation";
import { Layout } from "@/app/components/Layout";
import { Button } from "@/app/components/ui/Button";


type Point = {
  x: number;
  y: number;
};

export default function MonteCarloSimulation() {
  const [points, setPoints] = useState<Point[]>([]);

  const addPoints = (nbPoints: number) => {
    const newPoints = [...points];
    for (let i = 0; i < nbPoints; i++) {
      const x = 2 * Math.random() - 1; // number between -1 and 1
      const y = 2 * Math.random() - 1;
      newPoints.push({ x, y });
    }
    setPoints(newPoints);
  };

  const circlePoints: Point[] = [];
  for (let i = 0; i <= 100; i++) {
    circlePoints.push({
      x: Math.cos((2 * Math.PI * i) / 100),
      y: Math.sin((2 * Math.PI * i) / 100),
    });
  }

  const isInsideCircle = (p: Point) => {
    return p.x ** 2 + p.y ** 2 <= 1 ** 2;
  };

  const nbPointsInsideCircle = () => {
    return points.filter((p) => isInsideCircle(p)).length;
  };

  return (
    <Layout
      title="Estimation of pi by Monte Carlo method"
      menuSection="Simulations"
    >
      <div className="flex flex-col gap-5">
        <div className="flex gap-3">
          <ComposedChart
            style={{ aspectRatio: 1, width: "40%" }}
            responsive
            margin={{
              top: 0,
              right: 0,
              bottom: -30,
              left: 0,
            }}
          >
            <CartesianGrid />
            <XAxis
              type="number"
              dataKey="x"
              width="auto"
              domain={[-1, 1]}
              tick={false}
              axisLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              width="auto"
              domain={[-1, 1]}
              tick={false}
              axisLine={false}
            />
            <Scatter data={points}>
              {points.map((point, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={isInsideCircle(point) ? "green" : "red"}
                />
              ))}
            </Scatter>
            <Line
              data={circlePoints}
              dot={false}
              type="monotone"
              dataKey="y"
              stroke="black"
              activeDot={false}
            />
          </ComposedChart>

          <div className="flex flex-col p-5 gap-3">
            {[10, 100, 1000].map((n) => (
              <Button
                onClick={() => addPoints(n)}
                key={`button-${n}`}
                variant="orange"
              >
                Add {n} points
              </Button>
            ))}
            <Button onClick={() => setPoints([])} variant="orange">
              Delete all points
            </Button>
          </div>

          <div className="flex flex-col p-5 gap-3">
            {points.length > 0 && (
              <>
                <p>Points inside circle: {nbPointsInsideCircle()}</p>
                <p>Total points: {points.length}</p>
                <p>
                  Estimation of <Equation latexFormula="\pi" /> :{" "}
                  {(4 * nbPointsInsideCircle()) / points.length}
                </p>
              </>
            )}
          </div>
        </div>
        <div className="p-3 flex flex-col gap-3">
          <h2 className="italic text-2xl">How does it work?</h2>
          <p>
            Points are generated randomly and follow a uniform distribution in
            the square.
          </p>
          <p>
            Hence, the probability that a point is generated in the circle is
          </p>
          <p>
            <Equation latexFormula="\mathcal{P} = \frac{\mathcal{A}_{circle}}{\mathcal{A}_{square}} = \frac{\pi r^2}{(2r)^2}=\frac{\pi}{4}" />
          </p>
          <p>
            If we call <Equation latexFormula="p_n" /> the proportion of points
            inside the circle when we have generated{" "}
            <Equation latexFormula="n" /> points, according to{" "}
            <a href="https://en.wikipedia.org/wiki/Law_of_large_numbers" className="underline">
              the law of large numbers
            </a>{" "}
            the limit of <Equation latexFormula="4 p_n" /> is
          </p>
          <p>
            <Equation latexFormula="\lim\limits_{n \to +\infty} 4 p_n = 4 \mathcal{P}=\pi" />
          </p>
          <p>
            So we use <Equation latexFormula="4 p_n" /> as an estimation of{" "}
            <Equation latexFormula="\pi" />, and it becomes a good estimation
            when there are enough points.
          </p>
        </div>
      </div>
    </Layout>
  );
}
