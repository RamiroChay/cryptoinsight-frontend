import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Plot from 'react-plotly.js';
import MarketTable from '../components/MarketTable';

const Binance = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        api.get('/binance/').then(res => setData(res.data)).catch(console.error);
    }, []);

    if (!data) return <div className="p-10 text-green-500 animate-pulse">CARGANDO STREAM BINANCE...</div>;

    // Configuración de columnas para la tabla
    const columns = [
        { label: "Símbolo", key: "symbol" },
        { label: "Cambio Precio", key: "price_change", render: (row) => <span className={row.price_change > 0 ? "text-green-400" : "text-red-400"}>{row.price_change}</span> },
        { label: "Precio Alto", key: "high_price" },
        { label: "Precio Bajo", key: "low_price" },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-white border-b border-gray-800 pb-2">Binance Market Data</h2>
            
            {/* Gráfica */}
            <div className="bg-gray-900/50 p-4 rounded border border-green-900">
                 <Plot 
                    data={data.charts.scatter.data}
                    layout={{ 
                        ...data.charts.scatter.layout, 
                        paper_bgcolor: 'rgba(0,0,0,0)', 
                        plot_bgcolor: 'rgba(0,0,0,0)', 
                        font: {color: '#00ff41'} 
                    }}
                    style={{width: '100%', height: '400px'}}
                    useResizeHandler
                 />
            </div>

            {/* Tabla */}
            <h3 className="text-xl text-green-500 mt-8">Listado Completo</h3>
            <MarketTable data={data.table_data} columns={columns} />
        </div>
    );
};

export default Binance;