import React from 'react';
import { useOutletContext } from 'react-router-dom';
import { BlogCard } from '../components/BlogCard';

// 1. RECICLAMOS LA BASE DE DATOS LIGERA DEL ROBOT
import postsData from '../../data/waypoints.json'; 

interface BlogContextType {
  categoriaActiva: string;
}

export const BlogHome: React.FC = () => {
  const { categoriaActiva } = useOutletContext<BlogContextType>();

  // 2. FILTRAMOS DIRECTAMENTE EL JSON (¡Cero cálculos, velocidad máxima!)
  const postsFiltrados = categoriaActiva === 'Todas' 
    ? postsData 
    : postsData.filter((post: any) => post.category === categoriaActiva);

  return (
    <div className="space-y-10">
      {/* ... cabecera ... */}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {postsFiltrados.map((post: any) => (
          <BlogCard 
            key={post.slug} // Usamos el slug del JSON
            title={post.title}
            excerpt={post.excerpt} // Ya viene limpiecito del JSON
            category={post.category}
            date={post.date}
            readTime={post.readTime}
            imageUrl={post.imageUrl}
            slug={post.slug}
          />
        ))}
      </div>
    </div>
  );
};