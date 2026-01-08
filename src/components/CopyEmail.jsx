import React, { useState } from 'react'
import copyIcon from '../assets/copy.svg'

const CopyEmail = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    const email = "yuktatiwari0@gmail.com"; 

    navigator.clipboard.writeText(email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // reset message after 2s
      })
      .catch(err => console.error("Failed to copy email:", err));
  };

  return (
    <button 
      onClick={handleCopy}
      className='relative px-1 py-3 mb-2 text-[1.2vw] md:text-[2vw]  text-center rounded-full 
      font-extralight bg-[#040710] w-[17vw] md:w-[30vw] overflow-hidden cursor-pointer'
    >
      <p className='flex items-center justify-center gap-2'>
        <img className='w-5 h-5' src={copyIcon} alt="Copy Icon" />
        {copied ? "Email Copied!" : "Copy Email Address"}
      </p>
    </button>
  )
}

export default CopyEmail

