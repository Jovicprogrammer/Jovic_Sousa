
import { Metadata } from "next";
import Navbar from "@/src/components/navbar";
import Image from "next/image";

  export const metadata: Metadata = {
    title: "O Que Eu Faço | Jovic Sousa",
    description: "Página exibindo alguns projetos de identidade visual",
  };

export default function OQueEuFaco() {

    return (

        <div className=" h-screen justify-center ">

          <Image
                  src="/aero.png"
                  alt="Descrição do fundo"
                  fill
                  priority // Use se a imagem estiver no topo da página
                  className="object-cover object-center -z-10"
                />

        <div>
          <Navbar></Navbar>
        </div>

            <div className="bg-blue-500/80  fixed m-5 ">
              <div className="text-center center pt-70 pb-65">
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, quo atque id aliquam recusandae harum, ipsum iure quaerat velit delectus pariatur deserunt, rerum natus nihil maiores? Aspernatur doloribus in fugit?</p>
              </div>
            </div>
        
            </div>


    )

}