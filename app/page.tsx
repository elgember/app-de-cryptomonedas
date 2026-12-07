import { ListMoneda } from "@/Component/ListMoneda";
import { getCoins } from "@/services/coins";

export default async function HomePage() {

    const moneda = await getCoins(60); // Llamada a la función getCoins con revalidación de 60 segundos

    return (
        <main>
            <h1>Bienvenido al panel principal</h1>
            <ListMoneda moneda={moneda} loading={false} />
        </main>
    )
}