import { SITEMAP_END_POINT } from "@/utilities/constants";
import { sitemapType } from "@/utilities/types";

export const dynamic = "force-dynamic";
export const revalidate = 0;
export const dynamicParams = true;

interface sitemapNext {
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
}

async function reqSitemapData() {
  let data: sitemapType | null = null;
  try {
    const response = await fetch("" + process.env.API_HOST + SITEMAP_END_POINT);
    data = await response.json();
  } catch (error) {
    data = null;
  }

  let sitemapData: sitemapNext[] = [];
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
    data.hidden_artigo.map((item) => {
      const url =
        process.env.CLIENT_HOST +
        "/informacoes/" +
        encodeURIComponent(item.main_category) +
        "/" +
        encodeURIComponent(item.subcategory) +
        "/" +
        encodeURIComponent(item.article);
      urls = [...urls, url];
    });

    urls.map((item) => {
      sitemapData = [
        ...sitemapData,
        {
          url: item,
          lastModified: new Date().toISOString(),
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
          lastModified: new Date().toISOString(),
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
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/atuacoes",
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/",
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/contato",
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: process.env.CLIENT_HOST + "/sobre",
      lastModified: new Date().toISOString(),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];
  return sitemapData;
}

const mapRowToUrl = ({
  url,
  changeFrequency,
  lastModified,
  priority,
}: sitemapNext) =>
  `<url>
        <loc>${url}</loc>
        <lastmod>${lastModified || ""}</lastmod>
        <changefreq>${changeFrequency || ""}</changefreq>
        <priority>${priority}</priority>
    </url>`;

const sitemapToXml = (sitemap: sitemapNext[]) => `
<urlset 
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${sitemap.map(mapRowToUrl).join("\n")}
</urlset>
`;

export async function GET() {
  const sitemap = await reqSitemapData();
  const sitemapXml = sitemapToXml(sitemap);
  return new Response(sitemapXml, {
    status: 200,
    headers: { "Content-Type": "text/xml; charset=utf-8" },
  });
}
