import React, { useState } from "react";
import ProjectDetails from "./ProjectDetails.jsx";


const Projectstitle = ({ title, description, subDescription, href, image, tags, setPreview }) => {

    const [isHidden, setIsHidden] = useState(false);
  return (
   <>
       <div 
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
       className="flex md:flex-wrap  items-center justify-between pt-2 pb-4 px-[20vw] w-full">
      <div>
        <p className="text-[2.1vw] md:text-[2.9vw]">{title}</p>
        <div className=" flex gap-3 mt-9 text-[1.3vw] md:text-[1.9vw] md:mt-5 ">
            {tags.map((tag)=>(<span className="font-bold text-[#9a4fb8]" key={tag.id}>{tag.name}</span>))}
        </div>
    </div>

      <button
      onClick={() => setIsHidden(true)}
       className="cursor-pointer md:text-left hover:underline underline-offset-4 text-[#f4dbbb] md:text-[2vw] md:mt-1 mt-4 w-full h-10">
        Read More➜
      </button>
     
    </div>
       <div className="bg-gradient-to-r from-transparent via-neutral-700  to-transparent h-[1px] w-full "></div>
        {isHidden && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          href={href}
          closeModal={() => setIsHidden(false)}
        />
      )}
       
       </>
  )
}

export default Projectstitle
