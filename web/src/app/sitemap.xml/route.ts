import { sitemapType } from "@/utilities/types";
import { MetadataRoute } from "next";

async function reqSitemapData() {
  const response = await fetch(
    "" + process.env.API_HOST + process.env.SITEMAP_END_POINT,
    { cache: "no-cache" } // Re check before production
  );
  const data: sitemapType = await response.json();
  //   return json;
  //   const data = await getSitemapData();
  //   logger.info(JSON.stringify(data));
  let sitemapData: MetadataRoute.Sitemap = [];
  if (data) {
    let urls: string[] = [];
    data.atuacao.map((item) => {
      const url =
        process.env.CLIENT_HOST +
        "/atuacoes/" +
        encodeURIComponent(item.categoria) +
        "/" +
        encodeURIComponent(item.atuacao);
      urls = [...urls, url];
    });
    data.artigo.map((item) => {
      const url =
        process.env.CLIENT_HOST +
        "/artigos/" +
        encodeURIComponent(item.categoria) +
        "/artigo/" +
        encodeURIComponent(item.artigo);
      urls = [...urls, url];
    });

    urls.map((item) => {
      sitemapData = [
        ...sitemapData,
        {
          url: item,
          lastModified: new Date(),
          changeFrequency: "hourly",
          priority: 1,
        },
      ];
    });

    let urlsCategories: string[] = [];

    data.artigo_cat.map((item) => {
      const url =
        process.env.CLIENT_HOST + "/artigos/" + encodeURIComponent(item);
      urlsCategories = [...urlsCategories, url];
    });
    data.atuacoes_cat.map((item) => {
      const url =
        process.env.CLIENT_HOST + "/atuacoes/" + encodeURIComponent(item);
      urlsCategories = [...urlsCategories, url];
    });

    urlsCategories.map((item) => {
      sitemapData = [
        ...sitemapData,
        {
          url: item,
          lastModified: new Date(),
          changeFrequency: "daily",
          priority: 0.7,
        },
      ];
    });
  }

  sitemapData = [
    ...sitemapData,
    {
      url: process.env.CLIENT_HOST + "/artigos",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/atuacoes",
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/contato",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/sobre",
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
  return sitemapData;
}

export async function GET() {
  const sitemap = await reqSitemapData();
  //   const sitemapXml = sitemapToXml(sitemap);
  return sitemap;
  //   return new Response(sitemap, {
  //     status: 200,
  //     headers: { "Content-Type": "application/xml; charset=utf-8" },
  //   });
}
