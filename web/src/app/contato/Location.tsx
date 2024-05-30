"use client";
import React, { useEffect } from "react";
import { Loader } from "@googlemaps/js-api-loader";

const loader = new Loader({
  apiKey: "AIzaSyBSjuEoqa8e_9Gvyq6g2PbRcmFgf5E2Krw",
  version: "weekly",
});
const Location: React.FC = () => {
  //@ts-ignore
  let map: google.maps.Map;
  const position = { lat: -15.792025, lng: -47.895228 };
  const loadMap = async () => {
    loader.load().then(async () => {
      //@ts-ignore
      const { Map } = (await google.maps.importLibrary(
        "maps"
        //@ts-ignore
      )) as google.maps.MapsLibrary;
      //@ts-ignore
      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        "marker"
        //@ts-ignore
      )) as google.maps.MarkerLibrary;
      map = new Map(document.getElementById("map") as HTMLElement, {
        // new Map(document.getElementById("map") as HTMLElement, {
        center: position,
        zoom: 17,
        mapId: "e97d5f68bdf89d79",
      });
      const marker = new AdvancedMarkerElement({
        map: map,
        position: position,
        title: "NP Advocacia",
      });
    });
  };

  useEffect(() => {
    loadMap();
  }, []);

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
      {/* <div className="w-10/12 h-90h bg-black mx-auto"></div> */}
      <div id="map" className="w-full h-90h mx-auto my-5"></div>
    </div>
  );
};

export default Location;
