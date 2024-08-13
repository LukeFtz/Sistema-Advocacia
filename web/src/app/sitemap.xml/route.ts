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
  let sitemapData: Array<{
    url: string;
    lastModified?: string | Date;
    changeFrequency?:
      | "always"
      | "hourly"
      | "daily"
      | "weekly"
      | "monthly"
      | "yearly"
      | "never";
    priority?: number;
  }> = [];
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
type SitemapFile = {
  url: string;
  lastModified?: string | Date;
  changeFrequency?:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  priority?: number;
};

const mapRowToUrl = ({
  url,
  changeFrequency,
  lastModified,
  priority,
}: SitemapFile) =>
  `<url>
          <loc>${url}</loc>
          <lastmod>${lastModified || ""}</lastmod>
          <changefreq>${changeFrequency || ""}</changefreq>
          <priority>${priority?.toFixed(1)}</priority>
      </url>`;

export const sitemapToXml = (
  sitemap: SitemapFile[]
) => `<?xml version="1.0" encoding="UTF-8"?>
  <?xml-stylesheet type="text/xsl" href="/sitemap.xsl"?>
  <urlset 
    xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xhtml="http://www.w3.org/1999/xhtml"
    xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
      ${sitemap.map(mapRowToUrl).join("\n     ")}
  </urlset>
  `;

export async function GET() {
  const sitemap = await reqSitemapData();
  //   const sitemapXml = sitemapToXml(sitemap);
  return sitemap;
  //   return new Response(sitemap, {
  //     status: 200,
  //     headers: { "Content-Type": "application/xml; charset=utf-8" },
  //   });
}
