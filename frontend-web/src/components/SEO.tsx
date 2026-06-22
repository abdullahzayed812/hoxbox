/**
 * HOXBOX Frontend Web - SEO Components
 * Meta tags, Open Graph, Structured Data, Sitemap, Robots
 */

import React from 'react';

interface SEOProps {
  title: string;
  description: string;
  keywords?: string[];
  image?: string;
  url?: string;
  type?: 'website' | 'article' | 'video';
  locale?: string;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  keywords = [],
  image = '/assets/og-image.jpg',
  url = '',
  type = 'website',
  locale = 'ar_SA',
}) => {
  const fullTitle = title ? `${title} | HOXBOX` : 'HOXBOX - منصة الدراما العربية';
  const fullUrl = url ? `https://hoxbox.app${url}` : 'https://hoxbox.app';
  const fullImage = image.startsWith('http') ? image : `https://hoxbox.app${image}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="title" content={fullTitle} />
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords.join(', ') || 'دراما, عربي, مشاهدة, مجاني'} />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <link rel="canonical" href={fullUrl} />
      
      {/* Open Graph */}
      <meta property="og:type" content={type} />
      <meta property="og:url" content={fullUrl} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={fullImage} />
      <meta property="og:locale" content={locale} />
      <meta property="og:site_name" content="HOXBOX" />
      
      {/* Twitter */}
      <meta property="twitter:card" content="summary_large_image" />
      <meta property="twitter:title" content={fullTitle} />
      <meta property="twitter:description" content={description} />
      <meta property="twitter:image" content={fullImage} />
      
      {/* Structured Data */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'HOXBOX',
          url: 'https://hoxbox.app',
          description: description,
        })
      }} />
    </>
  );
};

export default SEO;