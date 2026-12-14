import Image from "next/image";
import { Metadata } from "next";
import Navbar from "@/src/components/navbar";

  export const metadata: Metadata = {
    title: "Favoritos | Jovic Sousa",
    description: "Página exibindo alguns projetos de identidade visual",
  };

export default function Favoritos() {

    return (

        <div className=" h-screen justify-center text-center">
          <Navbar></Navbar>
        
        <Image
                src="/aero.png"
                alt="Descrição do fundo"
                fill
                priority // Use se a imagem estiver no topo da página
                className="object-cover object-center -z-10"
              />

        <div className="bg-blue-500/80  fixed m-5 ">
                
                <div className="text-center center pt-70 pb-65">

                <div className=" absolute">
                  <Image className="hidden md:block w-60 transition hover:rotate-6" src="/aero.png" alt="sd" width={800} height={800} ></Image>

                  <Image className="hidden md:block  w-60 transition hover:rotate-6 pt-20" src="/aero.png" alt="sd" width={800} height={800} ></Image>
                </div>

                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, quo atque id aliquam recusandae harum, ipsum iure quaerat velit delectus pariatur deserunt, rerum natus nihil maiores? Aspernatur doloribus in fugit?</p>
              
              </div>
            </div>

        </div>


    )

}