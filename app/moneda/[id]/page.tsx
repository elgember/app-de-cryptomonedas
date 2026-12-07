import { Moneda } from "@/Component/Moneda";
import { getCoins } from "@/services/coins";
import { notFound } from 'next/navigation'

type PageProps = {
    params: Promise<{ id: string }>;
}

export default async function monedaPage({ params }: PageProps) {
    // Obtener el ID de la moneda desde los parámetros de la URL
    const { id } = await params;

    // Llamar a la función getCoins para obtener los datos de las monedas
    const moneda = await getCoins();

    
    const monedaId = moneda.find((item) => String(item.id) === String(id));

    if (!monedaId) {
        notFound();
    }

    return <Moneda moneda={monedaId} />   
}