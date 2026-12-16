'use client'
import { useState } from 'react';
import { tenisData } from '@/lib/data';
import Filtro from '@/components/Filtro';
import TenisCard from '@/components/TenisCard';

const Home = () => {
  const [filtro, setFiltro] = useState({
    nome: '',
    preco: 0,
    categoria: '',
  });

  const handleFiltroChange = (nome: string, preco: number, categoria: string) => {
    setFiltro({ nome, preco, categoria });
  };

  const filteredTenis = tenisData.filter((tenis) => {
    const matchesNome = tenis.nome.toLowerCase().includes(filtro.nome.toLowerCase());
    const matchesPreco = filtro.preco ? tenis.preco <= filtro.preco : true;
    const matchesCategoria = filtro.categoria ? tenis.categoria === filtro.categoria : true;

    return matchesNome && matchesPreco && matchesCategoria;
  });

  return (
    <div className="flex">
      <Filtro onFiltroChange={handleFiltroChange} />
      <div className="flex-1 p-4">
        <h1 className="text-2xl font-semibold mb-4">Catálogo de Tênis</h1>
        <div className="flex flex-wrap">
          {filteredTenis.map((tenis) => (
            <TenisCard key={tenis.id} tenis={tenis} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;

