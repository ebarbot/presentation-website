"use client";

import { useEffect, useState } from "react";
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
import { Slider } from "@/app/components/ui/Slider";
import { cn } from "@/app/lib/utils";


type Point = {
  x: number;
  y: number;
};

export default function PendulumSimulation() {
  const gOnL = 3;
  const dt = 0.1;
  const displayedStepsNb = 300;
  const defaultTheta = [1, 0.2, 0.1];
  const colors = ["red", "blue", "green"];
  const textColors = ["text-red-500", "text-blue-500", "text-green-500"];
  const [theta0, setTheta0] = useState(defaultTheta);
  const [ongoingSimulation, setOngoingSimulation] = useState(false);
  const [systemState, setSystemState] = useState(
    defaultTheta.map((t0) => ({ theta: t0, thetaPrime: 0 })),
  );
  const [thetaHistory, setThetaHistory] = useState<number[][]>(
    defaultTheta.map((t0) => []),
  );
  const [thetaPrimeHistory, setThetaPrimeHistory] = useState<number[][]>(
    defaultTheta.map((t0) => []),
  );

  const angleToPoint = (angle: number | undefined) => {
    if (angle != undefined) {
      const p: Point = {
        x: Math.sin(angle),
        y: -Math.cos(angle),
      };
      return p;
    }
  };

  const simulationStep = () => {
    setSystemState((oldState) =>
      oldState.map(({ theta, thetaPrime }, i) => {
        const thetaSecond = -gOnL * Math.sin(theta);
        const newThetaPrime = thetaPrime + dt * thetaSecond;
        const newTheta = theta + dt * newThetaPrime;
        return { theta: newTheta, thetaPrime: newThetaPrime };
      }),
    );
    setTimeout(simulationStep, dt * 1000);
  };

  const startSimulation = () => {
    setOngoingSimulation(true);
    simulationStep();
  };

  useEffect(() => {
    setSystemState(theta0.map((t0) => ({ theta: t0, thetaPrime: 0 })));
  }, [theta0]);

  useEffect(() => {
    if (ongoingSimulation && thetaHistory[0].length < displayedStepsNb) {
      setThetaHistory((current) =>
        current.map((history, i) => [...history, systemState[i].theta]),
      );
      setThetaPrimeHistory((current) =>
        current.map((history, i) => [...history, systemState[i].thetaPrime]),
      );
    }
  }, [systemState]);

  return (
    <Layout title="Pendulum simulation" menuSection="Simulations">
      <div className="flex flex-col gap-5">
        <div className="flex gap-3 items-center">
          <div className="flex-col">
            {theta0.map((t0, i) => (
              <div key={i}>
                {ongoingSimulation ? (
                  <p className={textColors[i]}>
                    <Equation latexFormula={`\\theta_{0${colors[i][0]}}`} /> ={" "}
                    {((theta0[i] * 180) / Math.PI).toFixed(0)}°
                  </p>
                ) : (
                  <div className={cn("flex gap-3 items-center", textColors[i])}>
                    <Equation latexFormula={`\\theta_{0${colors[i][0]}}`} />
                    <Slider
                      value={[theta0[i]]}
                      onValueChange={([theta]) => {
                        const newTheta0 = [...theta0];
                        ((newTheta0[i] = theta), setTheta0(newTheta0));
                      }}
                      max={1.55}
                      step={0.05}
                      className="w-100 border"
                      disabled={ongoingSimulation}
                    />
                    {((theta0[i] * 180) / Math.PI).toFixed(0)}°
                  </div>
                )}
              </div>
            ))}
          </div>
          {!ongoingSimulation && (
            <Button variant="orange" onClick={startSimulation}>
              Start
            </Button>
          )}
        </div>

        <div className="flex gap-3">
          <ComposedChart
            style={{ aspectRatio: 2, width: "50%" }}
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
              domain={[-1.2, 1.2]}
              tick={false}
              axisLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              width="auto"
              domain={[-1.1, 0.1]}
              tick={false}
              axisLine={false}
            />
            {systemState.map((state, i) => (
              <Scatter
                data={[angleToPoint(state.theta)]}
                isAnimationActive={false}
                key={`point-${i}`}
              >
                <Cell fill={colors[i]} />
              </Scatter>
            ))}
            {systemState.map((state, i) => (
              <Line
                data={[{ x: 0, y: 0 }, angleToPoint(state.theta)]}
                dot={false}
                dataKey="y"
                stroke={colors[i]}
                activeDot={false}
                isAnimationActive={false}
                key={`line-${i}`}
              />
            ))}
          </ComposedChart>
          <ComposedChart
            style={{ aspectRatio: 2, width: "50%" }}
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
              domain={[-1, displayedStepsNb]}
              tick={false}
              axisLine={false}
            />
            <YAxis
              type="number"
              dataKey="y"
              width="auto"
              domain={[-1.6, 1.6]}
              tick={false}
              axisLine={false}
            />
            {thetaHistory.map((history, i) => (
              <Line
                data={history.map((theta, idx) => ({ x: idx, y: theta }))}
                dot={false}
                type="monotone"
                dataKey="y"
                stroke={colors[i]}
                activeDot={false}
                isAnimationActive={false}
                key={`curve-${i}`}
              />
            ))}
          </ComposedChart>
        </div>
        <div className="p-3 flex flex-col gap-3">
          <h2 className="italic text-2xl">How does it work?</h2>
          <p>
            In this model, we neglect the effect of air friction, so the pendulum's mass is only
            submitted to two forces: its weight, and the tension of the cord.
          </p>
          <p>
            If we call <Equation latexFormula="\theta" /> the angle between the
            pendulum and the vertical axis, it can be shown that the differential equation which
            governs {" "}
            <a href="https://en.wikipedia.org/wiki/Pendulum_(mechanics)" className="underline">
              the motion of a pendulum
            </a>
            {" "} is
          </p>
          <p>
            <Equation latexFormula="\frac{d^2 \theta}{dt^2} = - \frac{g}{l} \sin(\theta)" />
          </p>
          <p>Hence, to make this simulation, at each step we compute:</p>
          <ul>
            <li>
              <Equation latexFormula="\theta''(t) = - \frac{g}{l} \sin (\theta(t))" />
            </li>
            <li>
              <Equation latexFormula="\theta'(t+dt) \approx \theta'(t) + dt \times \theta''(t)" />
            </li>
            <li>
              <Equation latexFormula="\theta(t+dt) \approx \theta(t) + dt \times \theta'(t+dt)" />
            </li>
          </ul>
          <h3 className="italic text-xl mt-5">Small angles case</h3>
          <p>
            When <Equation latexFormula="\theta" /> is small, we can make the
            approximation{" "}
            <Equation latexFormula="\frac{d^2\theta}{dt^2} \approx - \frac{g}{l} \theta" />
          </p>
          <p>
            If we assume that the pendulum is released with zero angular
            velocity, the solution of this approximation is{" "}
            <Equation latexFormula="\theta(t) = \theta_0 \cos (\sqrt{ \frac{g}{l} } t)" />
          </p>
          <p>
            More generally, in this approximation the oscillation period is{" "}
            <Equation latexFormula="T = 2 \pi \sqrt{ \frac{l}{g}}" /> : it does
            not depend on <Equation latexFormula="\theta_0" />
          </p>
          <p>
            You can see this here by launching the simulation with two different small angles : these two pendulums will swing in sync for a long time.
          </p>
        </div>
      </div>
    </Layout>
  );
}
