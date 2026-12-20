"use client";
import {useState} from "react";

export default function Video({src,title}: {src:string; title:string}) {
  const [playing,play] = useState(false);
  const id = src.split("/embed/")[1].split("?")[0];
  return playing ? <iframe src={src+(src.includes("?")?"&":"?")+"autoplay=1"} title={title} allow="autoplay; encrypted-media; picture-in-picture; web-share" allowFullScreen />
    : <button className="watch" onClick={()=>play(true)} aria-label={"Play video "+title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img loading="lazy" src={"https://i.ytimg.com/vi/"+id+"/hqdefault.jpg"} alt=""/>
      <span>▶ Play video</span>
    </button>;
}
