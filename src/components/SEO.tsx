import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  image?: string;
  url?: string;
  type?: string;
}

const DEFAULT_IMAGE = 'https://cdn.bartolomesogo.com/md/hatum_rumi/md-hatumrumi7.webp'; // Coloca aquí una imagen general de tu portafolio

export const SEO: React.FC<SEOProps> = ({ 
  title, 
  description, 
  image = DEFAULT_IMAGE, 
  url = window.location.href, 
  type = 'article' 
}) => {
  const siteTitle = `${title} | Bartolomé Sogo`;

  return (
    <Helmet>
      {/* Metadatos básicos */}
      <title>{siteTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />

      {/* Open Graph (Facebook, LinkedIn, WhatsApp) */}
      <meta property="og:site_name" content="Bartolomé Sogo | Fotografía & Biodiversidad" />
      <meta property="og:title" content={siteTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content={type} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={siteTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />
    </Helmet>
  );
};