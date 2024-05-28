import React from "react";
import { Loader } from "@googlemaps/js-api-loader";

const Location: React.FC = () => {
  const loader = new Loader({
    apiKey: "AIzaSyBN-zsJqxDM3aeqe8bDVgZgkNbZkl6bcaM",
    version: "weekly",
  });

  loader.load().then(async () => {
    const { Map } = (await google.maps.importLibrary(
      "maps"
    )) as google.maps.MapsLibrary;
    // map = new Map(document.getElementById("map") as HTMLElement, {
    new Map(document.getElementById("map") as HTMLElement, {
      center: { lat: -34.397, lng: 150.644 },
      zoom: 8,
    });
  });

  return (
    <div className="w-full h-fit flex flex-col">
      <div className="w-10/12 flex flex-col sm:flex-row mx-auto items-center">
        <div className="w-full sm:w-1/2 mt-10 sm:mt-0">
          <p className="font-bai_jamjuree text-xl sm:text-3xl text-start sm:text-center">
            Se prefirir venha ao nosso escritório
          </p>
        </div>
        <div className="w-full mt-10 sm:mt-0 sm:w-1/2 flex flex-col gap-y-5">
          <p className="font-bai_jamjuree text-center font-semibold sm:font-normal sm:text-2xl">
            Estamos localizados no seguinte endereço
          </p>
          <p className="font-bai_jamjuree text-center sm:text-xl text-neutral-600">
            SHS quadra 6 Bloco C, salas 226/227 - Brasil 21 -<br /> Asa Sul,
            Brasília - DF, 70316-109 - BR
            <br />
          </p>
        </div>
      </div>
      <div id="map" className="w-10/12 h-90h bg-black mx-auto"></div>
    </div>
  );
};

export default Location;
