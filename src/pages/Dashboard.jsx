import React, { useEffect, useState } from 'react';
import api from '../services/api'; 
import Plot from 'react-plotly.js';

const Dashboard = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Llamada a tu Backend
        api.get('/market-overview/')
            .then(res => {
                setData(res.data);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setError("Error de conexión con el servidor (Django).");
                setLoading(false);
            });
    }, []);

    // Estilos comunes para las gráficas oscuras
    const plotStyle = {
        paper_bgcolor: 'rgba(0,0,0,0)',
        plot_bgcolor: 'rgba(0,0,0,0)',
        font: { color: '#00ff41' },
        xaxis: { gridcolor: '#333' },
        yaxis: { gridcolor: '#333' }
    };

    if (loading) return <div className="text-center text-green-500 mt-20 animate-pulse text-xl">DESCIFRANDO BLOCKCHAIN...</div>;
    if (error) return <div className="text-center text-red-500 mt-20 border border-red-500 p-4 inline-block mx-auto">{error}</div>;

    return (
        <div className="space-y-8 animate-fade-in">
            {/* Tarjetas de Resumen */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-900/60 border border-green-500/30 p-6 rounded-lg backdrop-blur text-center">
                    <h3 className="text-gray-400 text-sm uppercase">Total Monedas</h3>
                    <p className="text-3xl font-bold text-white mt-2">{data.metadata.total_coins}</p>
                </div>
                <div className="bg-gray-900/60 border border-purple-500/30 p-6 rounded-lg backdrop-blur text-center">
                    <h3 className="text-gray-400 text-sm uppercase">Moneda Top</h3>
                    <p className="text-3xl font-bold text-purple-400 mt-2">{data.metadata.top_coin}</p>
                </div>
                <div className="bg-gray-900/60 border border-blue-500/30 p-6 rounded-lg backdrop-blur text-center">
                    <h3 className="text-gray-400 text-sm uppercase">Fuente de Datos</h3>
                    <p className="text-3xl font-bold text-blue-400 mt-2">{data.metadata.source}</p>
                </div>
            </div>

            {/* Gráficas */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Gráfica 1 */}
                <div className="bg-gray-900/40 p-4 rounded-lg border border-gray-800 shadow-lg shadow-green-900/10">
                    <h2 className="text-green-400 mb-4 font-bold px-2 border-l-4 border-green-500">Top 10 Cryptos</h2>
                    <div className="h-[400px] w-full">
                        <Plot
                            data={data.charts.top_10.data}
                            layout={{ ...data.charts.top_10.layout, ...plotStyle, autosize: true }}
                            useResizeHandler={true}
                            style={{ width: "100%", height: "100%" }}
                        />
                    </div>
                </div>

                {/* Gráfica 2 */}
                <div className="bg-gray-900/40 p-4 rounded-lg border border-gray-800 shadow-lg shadow-red-900/10">
                    <h2 className="text-red-400 mb-4 font-bold px-2 border-l-4 border-red-500">Peor Rendimiento</h2>
                    <div className="h-[400px] w-full">
                        <Plot
                            data={data.charts.worst_6.data}
                            layout={{ ...data.charts.worst_6.layout, ...plotStyle, autosize: true }}
                            useResizeHandler={true}
                            style={{ width: "100%", height: "100%" }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;