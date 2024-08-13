export const dynamic = "force-dynamic";
export const revalidate = 0;
export const dynamicParams = true;

export async function GET() {
  try {
    if (process.env.API_HOST && process.env.SITEMAP_END_POINT) {
      const response = await fetch(
        process.env.API_HOST + process.env.SITEMAP_END_POINT,
        { cache: "no-cache" } // Re check before production
      );
      const json = await response.json();
      return json;
    } else {
      console.log("No Server Defined");
      return null;
    }
  } catch (error) {
    console.log(error);
    return null;
  }
}
