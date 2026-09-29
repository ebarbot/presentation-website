"use client"

import parse from "html-react-parser";
import { IoChevronDown, IoChevronUp, IoLogoGithub, IoLogoLinkedin, IoMailOutline } from "react-icons/io5";

import { Layout } from "@/app/components/Layout";
import cv_data from "./cv_data.json";
import { useState } from "react";


type CvSectionProps = {
  title: string;
  data: { when: string; title: string; content: string[] }[];
  defaultOpenStatus?: boolean;
};

function CvSection({ title, data, defaultOpenStatus }: CvSectionProps) {
  const  [isOpen, setIsOpen] = useState(defaultOpenStatus ?? false)
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between" onClick={() => setIsOpen(!isOpen)}>
        <h2 className="text-2xl font-bold underline">{title}</h2>
        {isOpen ? <IoChevronUp size={24}/> : <IoChevronDown size={24}/>}
      </div>
      {isOpen && data.map((item) => (
        <div
          key={item.title}
          className="bg-light-yellow rounded-xl p-3 flex flex-col gap-2"
        >
          <b>{item.title}</b>
          <p className="text-lg italic">{item.when}</p>
          {item.content.map((line, idx) => (
            <p key={idx}>{parse(line)}</p>
          ))}
        </div>
      ))}
    </div>
  );
}

function SideSection({ title, data }: { title: string; data: string[] }) {
  return (
    <div className="flex flex-col gap-3 bg-light-yellow rounded-xl p-3">
      <h2 className="text-xl font-bold underline">{title}</h2>
      {data.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

export default function Cv() {
  return (
    <Layout title="CV" menuSection="CV">
      <div className="flex gap-10">
        <div className="flex flex-col gap-10 grow">
          <div className="flex flex-col gap-3 bg-light-yellow rounded-xl p-3">
            {cv_data.profile}
          </div>
          <CvSection
            title="Professional experiences"
            data={cv_data.professional_experience}
            defaultOpenStatus={true}
          />
          <CvSection title="Education" data={cv_data.education} defaultOpenStatus={true} />
          <CvSection title="School projects" data={cv_data.school_projects} />
        </div>
        <div className="w-1/4 flex flex-col gap-5 shrink-0">
          <div className="flex flex-col gap-3 bg-light-yellow rounded-xl p-3">
            <p className="text-xl">Barbot Eliott</p>
            <div className="flex gap-5">
              <a href="https://linkedin.com/in/eliott-barbot">
                <IoLogoLinkedin size={24} />
              </a>
              <a href="mailto:barbot.eliott@gmail.com">
                <IoMailOutline size={24} />
              </a>
              <a href="https://github.com/ebarbot">
                <IoLogoGithub size={24} />
              </a>
            </div>
          </div>

          <SideSection
            title="Technical skills"
            data={cv_data.technical_skills}
          />
          <SideSection title="Languages" data={cv_data.languages} />
          <SideSection title="Soft skills" data={cv_data.soft_skills} />
          <SideSection title="Hobbies" data={cv_data.hobbies} />
        </div>
      </div>
    </Layout>
  );
}
