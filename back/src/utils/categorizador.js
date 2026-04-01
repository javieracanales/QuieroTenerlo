const determinarTipo = (url, origen = null) => {
    if (origen === 'eventos') return 'evento';
    if (origen === 'monitoreo') return 'retail';

    const ticketeras = ['puntoticket', 'ticketmaster', 'ticketek', 'passline'];
    const esEvento = ticketeras.some((t) => url.toLowerCase().includes(t));

    return esEvento ? 'evento' : 'retail';
};

module.exports = { determinarTipo };
