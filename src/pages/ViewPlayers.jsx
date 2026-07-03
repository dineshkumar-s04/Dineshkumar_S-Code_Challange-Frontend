import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getAllPlayers } from "../services/playerService";

function ViewPlayers() {

    const [players, setPlayers] = useState([]);

    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        loadPlayers();
    }, []);

    const loadPlayers = async () => {

        try {

            const data = await getAllPlayers();

            setPlayers(data);

        } catch (error) {

            if (error.response) {
                setMessage(error.response.data);
            } else {
                setMessage("Unable to connect to the server.");
            }

        }

    };

    return (

        <div className="container mt-4">

            <h2 className="text-center text-primary mb-4">
                View Players
            </h2>

            {message &&

                <div className="alert alert-danger">
                    {message}
                </div>

            }

            <table className="table table-bordered table-hover">

                <thead className="table-dark">

                    <tr>

                        <th>Player ID</th>
                        <th>Player Name</th>
                        <th>Jersey Number</th>
                        <th>Role</th>
                        <th>Action</th>

                    </tr>

                </thead>

                <tbody>

                    {players.length > 0 ? (

                        players.map((player) => (

                            <tr key={player.playerId}>

                                <td>{player.playerId}</td>
                                <td>{player.playerName}</td>
                                <td>{player.jerseyNumber}</td>
                                <td>{player.role}</td>

                                <td>

                                    <button
                                        className="btn btn-warning btn-sm"
                                        onClick={() =>
                                            navigate(`/update-player/${player.playerId}`)
                                        }
                                    >
                                        Update
                                    </button>

                                </td>

                            </tr>

                        ))

                    ) : (

                        <tr>

                            <td
                                colSpan="5"
                                className="text-center text-danger"
                            >
                                No Players Found
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>

    );
}

export default ViewPlayers;