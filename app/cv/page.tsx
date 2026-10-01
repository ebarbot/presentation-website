"use client"

import parse from "html-react-parser";
import { useState } from "react";
import { IoChevronDown, IoChevronUp, IoLogoGithub, IoLogoLinkedin, IoMailOutline } from "react-icons/io5";

import { Layout } from "@/app/components/Layout";
import { Button } from "@/app/components/ui/Button";
import cv_data from "./cv_data.json";


type CvSectionProps = {
  title: string;
  data: { when: string; title: string; content: string[]; category?: string[] }[];
  defaultOpenStatus?: boolean;
  categories?: {catCode: string, displayText: string}[];
};

function CvSection({ title, data, defaultOpenStatus, categories }: CvSectionProps) {
  const  [isOpen, setIsOpen] = useState(defaultOpenStatus ?? false)
  const [currentCategory, setCurrentCategory] = useState('all')
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between" onClick={() => setIsOpen(!isOpen)}>
        <h2 className="text-2xl font-bold underline">{title}</h2>
        {isOpen ? <IoChevronUp size={24}/> : <IoChevronDown size={24}/>}
      </div>
      {isOpen && (
        <div className="flex flex-col gap-3">
          {(categories != undefined) && 
            <div className="flex gap-2 flex-wrap">
              {[{catCode: "all", displayText: "All"}, ...categories ].map(cat => 
                <Button
                  onClick={() => setCurrentCategory(cat.catCode)}
                  variant={cat.catCode == currentCategory ? "orange" : "yellow"}
                  key={cat.catCode}
                  className={cat.catCode == currentCategory ? "underline" : ""}
                >
                  {cat.displayText}
                </Button>
              )}
            </div>
          }
          {data.map((item) => (
            (
              categories== undefined || 
              currentCategory == "all" || 
              (item.category && item.category.includes(currentCategory))
            ) &&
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
      )}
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
        <div className="flex flex-col gap-10">
          <div className="flex flex-col gap-3 bg-light-yellow rounded-xl p-3">
            {cv_data.profile}
          </div>
          <CvSection
            title="Professional experiences"
            data={cv_data.professional_experience}
            defaultOpenStatus={true}
          />
          <CvSection title="Education" data={cv_data.education} defaultOpenStatus={true} />
          <CvSection
            title="School projects"
            data={cv_data.school_projects}
            categories={[
              {catCode: "machine_learning", displayText: "Data science & machine learning"},
              {catCode: "programming", displayText: "Software development & web development"},
              {catCode: "pop_science", displayText: "Science popularization & pedagogy"}
            ]}
          />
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
