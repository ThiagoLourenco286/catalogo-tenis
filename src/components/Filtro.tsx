'use client'
import type React from 'react';
import { useState } from 'react';

interface FiltroProps {
    onFiltroChange: (nome: string, preco: number, categoria: string) => void;
}

const Filtro: React.FC<FiltroProps> = ({ onFiltroChange }) => {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [categoria, setCategoria] = useState('');

    const handleFiltroChange = () => {
        onFiltroChange(nome, preco ? parseFloat(preco) : 0, categoria);
    };

    return (
        <div className="w-64 p-4 bg-gray-100 shadow-lg border-r ">
            <h2 className="text-xl font-semibold mb-4">Filtros</h2>
            <div className="mb-4">
                <label htmlFor="nome" className="block">Nome</label>
                <input
                    id="nome"
                    type="text"
                    value={nome}
                    onChange={(e) => setNome(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded"
                />
            </div>
            <div className="mb-4">
                <label htmlFor="preco" className="block">Preço</label>
                <input
                    id="preco"
                    type="number"
                    value={preco}
                    onChange={(e) => setPreco(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded"
                />
            </div>
            <div className="mb-4">
                <label htmlFor="categoria" className="block">Categoria</label>
                <select
                    id="categoria"
                    value={categoria}
                    onChange={(e) => setCategoria(e.target.value)}
                    className="w-full p-2 border border-gray-300 rounded"
                >
                    <option value="">Todos</option>
                    <option value="masculino">Masculino</option>
                    <option value="feminino">Feminino</option>
                </select>
            </div>
            <button
                type='button'
                onClick={handleFiltroChange}
                className="w-full p-2 bg-blue-500 text-white rounded"
            >
                Aplicar Filtros
            </button>
        </div>
    );
};

export default Filtro;
