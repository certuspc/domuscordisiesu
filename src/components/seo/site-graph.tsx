import { JsonLd } from "@/components/seo/json-ld";
import {
  ORGANIZACION,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/data/organizacion";
import { createOrganization, createWebSite } from "@/lib/schema-builder";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export function SiteGraph() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@graph": [
          createOrganization({
            id: ORGANIZATION_ID,
            name: ORGANIZACION.nombre,
            url: `${SITE_URL}/`,
            description: ORGANIZACION.descripcion,
            logo: absoluteUrl(ORGANIZACION.logo),
            alternateName: ORGANIZACION.nombreAlternativo,
            sameAs:
              ORGANIZACION.sameAs.length > 0 ? ORGANIZACION.sameAs : undefined,
          }),
          createWebSite({
            id: WEBSITE_ID,
            url: `${SITE_URL}/`,
            name: ORGANIZACION.nombre,
            description: ORGANIZACION.descripcion,
            publisherId: ORGANIZATION_ID,
          }),
        ],
      }}
    />
  );
}
