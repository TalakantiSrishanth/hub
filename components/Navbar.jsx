import Image from "next/image";
import Link from "next/link";

export default function Navbar(){
   return( 
   <nav className="bg-zinc-900 h-[50px]  p-2">
    <Link href={"/"}>
    <div className="flex">
    <Image src="/logo.jpg" alt="" width={45} height={10}/>
    <div className="shadow-lg text-2xl font-medium  text-gray-200">BuilderHub</div>
    </div>
    </Link>
    
    </nav>
    );
}