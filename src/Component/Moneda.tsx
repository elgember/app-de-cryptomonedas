'use client'

import Link from 'next/link';
import { Coin, PriceHistory } from '../Types/Coin';
import { Icon } from '@iconify/react';

interface MonedaProps {
    moneda: Coin;
    historial?: PriceHistory[];
}

export const Moneda = ({ moneda, historial }: MonedaProps) => {

    return (
    <div className='flex flex-col items-center gap-4 m-6 p-4 bg-white rounded-lg shadow-md w-full lg:w-1/2 mx-auto'>
        <div>
            <Link href='/'>
                Volver
            </Link>
        </div>
        <div className='p-2'>
            <img className='w-20 h-20 object-contain' src={moneda.image} alt={moneda.name} />
            <h2 className='text-2xl font-bold'>{moneda.name}</h2>
        </div>
        <div className='mb-4'>
            <p className='p-2'><strong>Precio: </strong>${Number(moneda.current_price)}</p>
            <p className='p-2'><strong>Capitalización de mercado: </strong>${Number(moneda.market_cap).toLocaleString()}</p>
            <p className='p-2'><strong>Volumen total: </strong>${Number(moneda.total_volume).toLocaleString()}</p>
        </div>
        <div>
            <h3 className='text-xl font-semibold mb-2'>Historial de precios:</h3>
            {historial?.length === 0 ? (
                <p>No hay cambios de precio registrados.</p>
            ) : (
                historial?.map((item, index) => (
                    <div key={index} className='my-4 p-2 shadow-md rounded-lg bg-gray-200 grid grid-cols-2 gap-4'>
                        <div>
                            <span>{item.name} </span>
                            <span>{item.date}</span>
                        </div>
                        <div className='flex gap-4 items-center'>
                            <span>${item.oldPrice.toLocaleString()}</span>
                            <Icon icon={item.type === 'up' ? "mdi:trending-up" : "mdi:trending-down"} 
                                className={item.type === 'up' ? "text-green-400" : "text-red-400"}/>
                            <span>${item.newPrice.toLocaleString()}</span>
                        </div>
                    </div>
                )) 
            )}
        </div>
    </div>
    )
}