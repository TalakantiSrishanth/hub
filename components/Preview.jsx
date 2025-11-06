"use client";

import { LiveProvider,LiveError,LiveEditor,LivePreview } from "react-live";

export default function Preview({code}){
    const testcode=`<nav className="bg-gray-900 text-white shadow-lg">
  <div className="max-w-6xl mx-auto px-4">
    <div className="flex justify-between items-center py-3">
      <div className="text-2xl font-bold tracking-wide text-blue-400">MySite</div>
      <div className="hidden md:flex space-x-6">
        <a href="#" className="hover:text-blue-400 transition">Home</a>
        <a href="#" className="hover:text-blue-400 transition">About</a>
        <a href="#" className="hover:text-blue-400 transition">Services</a>
        <a href="#" className="hover:text-blue-400 transition">Contact</a>
      </div>
      <button className="md:hidden bg-blue-500 hover:bg-blue-600 px-3 py-2 rounded-lg text-sm font-semibold">
        Menu
      </button>
    </div>
  </div>
</nav>
`;
    return(
<LiveProvider code={code}>
    <div className="flex  max-h-[120px]">
      <div style={{ border: "1px solid #ccc", padding: "10px", marginTop: "10px"  }}>
        <LivePreview />
      </div>
     <LiveEditor  style={{
    fontSize: 14,
    width: "100%",      
    minHeight: "150px", 
    maxHeight: "300px", 
    overflowY: "auto",  
    borderRadius: "8px",
  }} />
      <LiveError />
    </div>
    </LiveProvider>

    );
}

