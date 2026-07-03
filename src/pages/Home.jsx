import { Link } from "react-router-dom";

function Home() {
    return (
        <div className="container mt-5">

            <h2 className="text-center text-primary mb-5">
                Cricket Management System
            </h2>

            <div className="row">

                <div className="col-md-4 mb-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h4 className="card-title">Add Player</h4>

                            <p className="card-text">
                                Register a new player.
                            </p>

                            <Link
                                to="/add-player"
                                className="btn btn-success"
                            >
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h4 className="card-title">View Players</h4>

                            <p className="card-text">
                                View all registered players.
                            </p>

                            <Link
                                to="/view-players"
                                className="btn btn-primary"
                            >
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="col-md-4 mb-4">
                    <div className="card shadow text-center">
                        <div className="card-body">
                            <h4 className="card-title">
                                Search Player
                            </h4>

                            <p className="card-text">
                                Search players by country.
                            </p>

                            <Link
                                to="/search-player"
                                className="btn btn-warning"
                            >
                                Open
                            </Link>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    );
}

export default Home;