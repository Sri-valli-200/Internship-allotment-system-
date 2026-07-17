import "../css/DashboardCards.css";

function DashboardCards() {

    const cards = [
        {
            title: "Applied",
            value: 12,
            icon: "bi bi-send-fill",
            color: "primary"
        },
        {
            title: "Saved",
            value: 8,
            icon: "bi bi-bookmark-heart-fill",
            color: "success"
        },
        {
            title: "Interviews",
            value: 3,
            icon: "bi bi-calendar-event-fill",
            color: "warning"
        },
        {
            title: "Selected",
            value: 2,
            icon: "bi bi-trophy-fill",
            color: "danger"
        }
    ];

    return (

        <div className="row mt-4">

            {cards.map((card, index) => (

                <div className="col-lg-3 col-md-6 mb-4" key={index}>

                    <div className="dashboard-card">

                        <div className={`icon bg-${card.color}`}>
                            <i className={card.icon}></i>
                        </div>

                        <div className="card-content">

                            <h3>{card.value}</h3>

                            <p>{card.title}</p>

                        </div>

                    </div>

                </div>

            ))}

        </div>

    );
}

export default DashboardCards;