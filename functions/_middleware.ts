import waypoints from '../src/data/waypoints.json';

// Títulos y descripciones personalizadas para tus rutas fijas
const STATIC_META: Record<string, { title: string; description: string }> = {
  '/': {
    title: 'Bartolome Sogo | Perú Wild',
    description: 'Documentación visual de la biodiversidad y expediciones en la Amazonía del Perú.',
  },
  '/fotografias': {
    title: 'Fotografías de Fauna y Paisajes | Bartolome Sogo',
    description: 'Archivo fotográfico de herpetos, avifauna y ecosistemas de la Amazonía peruana.',
  },
  '/servicios': {
    title: 'Servicios de Campo y Código | Bartolome Sogo',
    description: 'Cartografía geoespacial, documentación científica y desarrollo web para conservación.',
  },
  '/acerca': {
    title: 'Acerca de | Bartolome Sogo',
    description: 'Fotógrafo documental y desarrollador enfocado en biodiversidad amazónica.',
  },
  '/contacto': {
    title: 'Contacto | Bartolome Sogo',
    description: 'Comunícate para expediciones, consultoría ambiental o proyectos documentales.',
  },
  '/blog': {
    title: 'Diario de Expediciones | Bartolome Sogo',
    description: 'Crónicas de campo, datos de especies y reportes técnicos desde Ucayali y la Amazonía.',
  },
};

export const onRequest: PagesFunction = async (context) => {
  const response = await context.next();
  const contentType = response.headers.get('content-type') || '';

  if (!contentType.includes('text/html')) {
    return response;
  }

  const url = new URL(context.request.url);
  const pathname = url.pathname === '/' ? '/' : url.pathname.replace(/\/$/, '');

  // Unificamos /acerca hacia /contacto como canónica oficial para evitar duplicados
  const canonicalPath = pathname === '/acerca' ? '/contacto' : pathname;
  const canonicalUrl = `https://bartolomesogo.com${canonicalPath}`;

  let title = STATIC_META[pathname]?.title || 'Bartolome Sogo | Perú Wild';
  let description = STATIC_META[pathname]?.description || 'Documentación visual de la biodiversidad y expediciones en la Amazonía del Perú.';
  let image = 'https://cdn.bartolomesogo.com/md/paisajes/sierra/md-antacolpa-casa.webp';
  let type = 'website';

  // Si es una entrada del blog (/blog/october-big-day-2024), lee directo de waypoints.json
  if (pathname.startsWith('/blog/')) {
    const slug = pathname.replace('/blog/', '');
    const post = waypoints.find((p: any) => p.slug === slug);

    if (post) {
      title = `${post.title} | Bartolome Sogo`;
      description = post.excerpt || description;
      if (post.imageUrl) {
        image = post.imageUrl.startsWith('http')
          ? post.imageUrl
          : `https://cdn.bartolomesogo.com/${post.imageUrl}`;
      }
      type = 'article';
    }
  }

  const rewriter = new HTMLRewriter()
    .on('title', { element(el) { el.setInnerContent(title); } })
    .on('link[rel="canonical"]', { element(el) { el.setAttribute('href', canonicalUrl); } })
    .on('meta[name="description"]', { element(el) { el.setAttribute('content', description); } })
    .on('meta[property="og:title"]', { element(el) { el.setAttribute('content', title); } })
    .on('meta[property="og:description"]', { element(el) { el.setAttribute('content', description); } })
    .on('meta[property="og:url"]', { element(el) { el.setAttribute('content', canonicalUrl); } })
    .on('meta[property="og:image"]', { element(el) { el.setAttribute('content', image); } })
    .on('meta[property="og:type"]', { element(el) { el.setAttribute('content', type); } })
    .on('meta[name="twitter:title"]', { element(el) { el.setAttribute('content', title); } })
    .on('meta[name="twitter:description"]', { element(el) { el.setAttribute('content', description); } })
    .on('meta[name="twitter:image"]', { element(el) { el.setAttribute('content', image); } });

  // Asegura noindex desde el servidor para /underconstruction
  if (pathname.toLowerCase() === '/underconstruction') {
    rewriter.on('head', {
      element(el) {
        el.append('<meta name="robots" content="noindex, nofollow" />', { html: true });
      },
    });
  }

  return rewriter.transform(response);
};