import "./DashboardCards.css";

const DashboardCards = ({
    totalHCP,
    totalInteractions,
    pending,
    completed,
}) => {

    return (

        <div className="cards">

            <div className="card">
                <h3>Total HCPs</h3>
                <h1>{totalHCP}</h1>
            </div>

            <div className="card">
                <h3>Total Interactions</h3>
                <h1>{totalInteractions}</h1>
            </div>

            <div className="card">
                <h3>Pending Follow Ups</h3>
                <h1>{pending}</h1>
            </div>

            <div className="card">
                <h3>Completed Follow Ups</h3>
                <h1>{completed}</h1>
            </div>

        </div>

    );

};

export default DashboardCards;