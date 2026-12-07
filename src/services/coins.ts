import { Coin } from "@/Types/Coin";

const COINGECKO_MARKETS_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false';

export const getCoins = async (revalidateSeconds = 60): Promise<Coin[]> => {
        try {    
            const response = await fetch(COINGECKO_MARKETS_URL, {
                next: { revalidate: revalidateSeconds },
            });

            if (!response.ok) {
                throw new Error('Hubo un error al cargar');
            }

            const data: Coin[] = await response.json();
            return Array.isArray(data) ? data : [];
        } catch (error) {
            console.error('Error fetching coin markets:', error);
            return [];
        }
    };