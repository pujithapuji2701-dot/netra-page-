
function Kpi({ rovers }) {

    const onlineCount = rovers.filter(
        rover => rover.status === "Online"
    ).length;

    const averageBattery = rovers.length
        ? rovers.reduce((total, rover) => total + rover.battery, 0) / rovers.length
        : 0;

    const alertCount = rovers.reduce(
        (count, rover) =>
            count +
            (rover.battery < 20 ? 1 : 0) +
            (rover.temperature > 35 ? 1 : 0),
        0
    );

    const totalDistance = rovers.reduce(
        (total, rover) => total + rover.distance,
        0
    );

    return (
        <section className="kpi-grid">

            <article className="kpi-card">
                <span>ROVERS ONLINE</span>
                <h2>{onlineCount} / {rovers.length}</h2>
                <p>Active rover units</p>
            </article>

            <article className="kpi-card">
                <span>AVERAGE BATTERY</span>
                <h2>{averageBattery.toFixed(2)} %</h2>
                <p>Fleet battery level</p>
            </article>

            <article className="kpi-card">
                <span>OPEN ALERTS</span>
                <h2>{alertCount}</h2>
                <p>Requires attention</p>
            </article>

            <article className="kpi-card">
                <span>DISTANCE TODAY</span>
                <h2>{totalDistance.toFixed(1)} km</h2>
                <p>Total simulated distance</p>
            </article>

        </section>
    );
}

export default Kpi;
[]