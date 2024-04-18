import React from "react";
import ceo1 from "public/geral/CEO_1.png";
import ceo2 from "public/geral/CEO_2.png";
import Image from "next/image";

const Socios: React.FC = () => {
  return (
    <div className="w-3/4 mx-auto">
      <div className="w-10/12 mx-auto flex flex-col">
        <p className="font-bebas_neue text-5xl">Sócios Fundadores</p>
        <p className="font-bai_jamjuree text-lg">
          Saiba mais sobre nossos sócios responsáveis pela gestão e estratégia
          do escritório.
        </p>
      </div>
      <div className="flex flex-col ">
        <div className="mt-20 flex gap-x-10 items-center">
          <div className="w-105 h-100 flex flex-col">
            <div className="w-96 h-96 bg-custom-orange rounded-full absolute self-start" />
            <Image
              src={ceo1}
              alt="CEO 1"
              sizes="100%"
              className="w-97 h-97 rounded-full absolute self-end justify-self-end mt-8"
              unoptimized
            />
          </div>
          <div className="w-1/2">
            <p className="font-bebas_neue text-4xl">
              David Vinícius do Nascimento Maranhão
            </p>
            <p className="font-bai_jamjuree text-xl">
              Advogado-sócio, OAB/DF 60.672
            </p>
            <p className="font-bai_jamjuree mt-5">
              Bacharel em direito e pós-graduando em Ciências Criminais.
              Atualmente cursando extensão em Processo Administrativo. Membro da
              Comissão de Ciências Criminais e do Jovem Advogado na Ordem dos
              Advogados do Distrito Federal. Começou sua atuação no mundo
              jurídico junto às Defensorias Públicas da União e do Distrito
              Federal, tendo atuado nos ramos do direito penal, penal militar e
              direito civil. Atuou como assessor jurídico junto ao Núcleo de
              Atendimento de Brasília da Defensoria Pública do Distrito Federal.
              É responsável pela coordenação das áreas de direito criminal e
              criminal militar do escritório.
            </p>
          </div>
        </div>
        <div className="mt-20 flex gap-x-10 items-center mt-negative">
          <div className="w-1/2">
            <p className="font-bebas_neue text-4xl text-end">
              Andreya Stella Peixoto
            </p>
            <p className="font-bai_jamjuree text-xl text-end">
              Advogada-sócia, OAB/DF 60.662
            </p>
            <p className="font-bai_jamjuree mt-5 text-end">
              Bacharel em direito e pós-graduanda em Processo Civil. Atualmente
              cursando extensão de Processo Administrativo. Membra da Comissão
              do Jovem Advogado na Ordem dos Advogados do Distrito Federal. Sua
              experiência profissional iniciou ainda durante sua graduação
              quando estagiou junto a Vara de Infância e Juventude do Distrito
              Federal e Superior Tribunal de Justiça, tendo atuado também junto
              a Defensoria Pública do Distrito Federal, nos ramos do direito
              penal e civil. É responsável pela coordenação das áreas de direito
              adminstrativo, cível e família junto ao escritório.
            </p>
          </div>
          <div className="w-105 h-100 flex flex-col">
            <div className="w-96 h-96 bg-custom-orange rounded-full absolute self-end" />
            <Image
              src={ceo2}
              alt="CEO 2"
              width={900}
              height={599}
              className="w-97 h-97 rounded-full absolute self-start justify-self-end mt-8"
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Socios;
