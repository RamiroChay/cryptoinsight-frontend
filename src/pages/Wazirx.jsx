import React, { useEffect, useState } from 'react';
import api from '../services/api';
import Plot from 'react-plotly.js';
import MarketTable from '../components/MarketTable';

const Wazirx = () => {
    const [data, setData] = useState(null);

    useEffect(() => {
        api.get('/wazirx/').then(res => setData(res.data)).catch(console.error);
    }, []);

    if (!data) return <div className="p-10 text-green-500 animate-pulse">CARGANDO STREAM WAZIRX...</div>;

    const columns = [
        { label: "Par", key: "symbol", render: (row) => <span className="uppercase text-yellow-500">{row.symbol}</span> },
        { label: "Open Price", key: "open_price" },
        { label: "High", key: "high_price" },
        { label: "Low", key: "low_price" },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold text-white border-b border-gray-800 pb-2">WazirX Market Data</h2>
            
            <div className="bg-gray-900/50 p-4 rounded border border-green-900">
                 <Plot 
                    data={data.charts.bar.data}
                    layout={{ 
                        ...data.charts.bar.layout, 
                        paper_bgcolor: 'rgba(0,0,0,0)', 
                        plot_bgcolor: 'rgba(0,0,0,0)', 
                        font: {color: '#00ff41'} 
                    }}
                    style={{width: '100%', height: '400px'}}
                    useResizeHandler
                 />
            </div>

            <h3 className="text-xl text-green-500 mt-8">Detalle de Mercado</h3>
            <MarketTable data={data.table_data} columns={columns} />
        </div>
    );
};

export default Wazirx;