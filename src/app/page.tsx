import Image from "next/image";
import Navbar from "../components/navbar";
import { Metadata } from "next";

  export const metadata: Metadata = {
    title: "Home | Jovic Sousa",
    description: "Página exibindo alguns projetos de identidade visual",
  };

export default function Home() {
  return (
    
    <div  className=" h-screen justify-center ">
      
      <div>
        <Navbar></Navbar>
      </div>

      <div>
        <div id="welcome" className="text-center mx-auto my-auto pt-78 items-center">
          <p>bem vindo!</p>
        </div>
      </div>

      <Image
        src="/aero.png"
        alt="Descrição do fundo"
        fill
        priority // Use se a imagem estiver no topo da página
        className="object-cover object-center -z-10"
      />

      


    </div>
  );
}
