import type { Tenis } from '@/lib/data';

const TenisCard: React.FC<{ tenis: Tenis }> = ({ tenis }) => {
    return (
        <div className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-4">
            <div className="border border-gray-200 rounded-lg p-4">
                <img src={tenis.imagem} alt={tenis.nome} className="w-full h-40 object-cover mb-4" />
                <h3 className="text-lg font-semibold mb-2">{tenis.nome}</h3>
                <p className="text-gray-700 mb-2">R$ {tenis.preco.toFixed(2)}</p>
                <p className="text-sm text-gray-500">{tenis.categoria}</p>
            </div>
        </div>
    );
};

export default TenisCard;
