import React from "react";
import { notFound } from "next/navigation";
import { SITE_URL } from "../../../site.js";
import { getPublicProductBySlug, getPublicProducts } from "../../../../features/shop/services/catalogueServer.js";
import { productSlug } from "../../../../features/shop/utils/slug.js";
import ProductPageView from "../../../../views/ProductPageView.jsx";

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getPublicProducts();
  return products.map((p) => ({ slug: productSlug(p) })).filter((p) => p.slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  if (!product) return { title: "Product not found" };

  const image = product.images?.[0]?.src;
  const description = `Shop ${product.name} by Flenzo Culture. KES ${Number(product.price).toLocaleString()}. Coastal streetwear from Diani, Kenya. Order on WhatsApp.`;
  const url = `${SITE_URL}/shop/${productSlug(product)}`;

  return {
    title: `${product.name}`,
    description,
    alternates: { canonical: `/shop/${productSlug(product)}` },
    openGraph: {
      title: `${product.name} | Flenzo Culture`,
      description,
      url,
      type: "website",
      images: image ? [{ url: image, alt: product.name }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} | Flenzo Culture`,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const product = await getPublicProductBySlug(slug);
  if (!product) notFound();

  const url = `${SITE_URL}/shop/${productSlug(product)}`;
  const image = product.images?.[0]?.src;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: image ? [image.startsWith("http") ? image : `${SITE_URL}${image}`] : undefined,
    brand: { "@type": "Brand", name: "Flenzo Culture" },
    offers: {
      "@type": "Offer",
      url,
      priceCurrency: "KES",
      price: product.price,
      availability: "https://schema.org/InStock",
      seller: { "@type": "Organization", name: "Flenzo Culture" },
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductPageView product={product} />
    </>
  );
}
