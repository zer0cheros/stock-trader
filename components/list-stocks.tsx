'use client'
import React from 'react'
import { useStockQuery } from '@/hooks/use-stock-query'

export default function ListStocks() {
    const {data:stocks, isPending, isError} = useStockQuery()
    console.log(stocks)
    if(isPending){
        return '..loading'
    }
  return (
    <div>
        {stocks.map(s=> (
            <div>
                <h1>{s.name}</h1>
                <p>{s.price}</p>
            </div>
        ))}
    </div>
  )
}
