'use client'

import { useState } from "react";
import { Layout } from "@/app/components/Layout";
import { IoChevronDown, IoChevronUp } from "react-icons/io5";

import ignobel_data from "./ignobel_data.json";

type IgNobelPostParagraphItem = 
  string |
  { href: string, text: string }

type IgNobelPostData = {
  title: string;
  imageLink: string;
  imageLegend?: string;
  paragraphs: IgNobelPostParagraphItem[][]
}

function IgNobelPost({ postData } : { postData: IgNobelPostData }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <div className=" m-2 rounded-xl border-2 border-light-yellow">
        <div className="flex items-center justify-between rounded-lg bg-light-yellow py-2 px-3" onClick={() => setIsOpen(!isOpen)}>
          <h2 className="text-2xl font-bold ">{postData.title}</h2>
          {isOpen ? <IoChevronUp size={24}/> : <IoChevronDown size={24}/>}
        </div>
        {isOpen && <div className="flex gap-3">
          <div className="p-4 flex flex-col gap-3">
            {postData.paragraphs.map((paragraph) =>
              <p key={paragraph.toString()}>
                {paragraph.map((item) => (
                  typeof item == "string" ? 
                  item :
                  <a href={item.href} className="underline" target="_blank" key={`${item.href}--${item.text}`}>
                    {item.text}
                  </a>
                ))}
              </p>
            )}
          </div>
          <div className="w-100 m-3 shrink-0">
            <img src={postData.imageLink} className="max-h-100 w-full"/>
            {postData.imageLegend && 
              <p className="m-2">{postData.imageLegend}</p>
            }
          </div>
        </div>}
        
      </div>
    );
}

export default function IgNobel() {
    return (
        <Layout 
          title="Ig Nobel"
          menuSection="Science popularization"
        >
          <p>Here you can find some science popularization posts that I have written about the Ig Nobel awards.</p>
          
          <div className="flex flex-col gap-3 mt-3">
            { ignobel_data.posts.map((post: IgNobelPostData) =>
              <IgNobelPost postData={post} key={post.title}/>
            )}
          </div>
        </Layout>
    )
}
