"use client";

import axios from "axios";
import { useState } from "react";
import Preview from "../../components/Preview";
export default function page(){
  const [prompt,setPrompt]=useState("");
  const [loading,setLoading]=useState(false);
  const [code,setCode]=useState("");
  async function handleSubmit(e){
    e.preventDefault();
    setLoading(true);
    setPrompt("");
    try{
    const res=await axios.post("/api",{prompt});
    setCode(res.data.code.component);
    console.log(res.data.code.component);
    setLoading(false);
    }
    catch(e){
      console.log(e);
    }
}

return(
  <div className="h-screen bg-gray-50 flex flex-col items-center justify-center gap-7">
     
   <Preview code={code} />
    
  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
    <textarea name="prompt" value={prompt} onChange={(e)=>{setPrompt(e.target.value)}}
    placeholder="Describe the component you want..." rows={5}/>
    
      
    <button type="submit"  disabled={loading} className="text-green-600  hover:text-violet-400 hover:text-xl "> {loading?"Generating":"Generate"}</button>
    
  </form>
    </div>
);
}
