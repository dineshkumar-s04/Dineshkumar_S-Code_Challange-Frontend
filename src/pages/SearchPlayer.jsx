import { useState } from "react";

import { getPlayerNamesByCountry } from "../services/playerService";

function SearchPlayer() {

    const [countryStateName, setCountryStateName] = useState("");

    const [playerNames, setPlayerNames] = useState([]);

    const [message, setMessage] = useState("");

    const handleSearch = async (e) => {

        e.preventDefault();

        try {

            const data = await getPlayerNamesByCountry(countryStateName);

            if (data.length === 0) {

                setPlayerNames([]);

                setMessage(
                    "No players found for country/state: " + countryStateName
                );

            }
            else {

                setPlayerNames(data);

                setMessage("");

            }

        }

        catch (error) {

            setPlayerNames([]);

            if (error.response) {
                setMessage(error.response.data);
            }

            else {
                setMessage("Unable to connect to the server.");
            }

        }

    };

    return (

        <div className="container mt-4">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <div className="card shadow">

                        <div className="card-header bg-info text-white">

                            <h3 className="text-center">
                                Search Player By Country
                            </h3>

                        </div>

                        <div className="card-body">

                            <form onSubmit={handleSearch}>

                                <div className="mb-3">

                                    <label className="form-label">
                                        Country / State Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        value={countryStateName}
                                        onChange={(e) =>
                                            setCountryStateName(e.target.value)
                                        }
                                    />

                                </div>

                                <div className="text-center">

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                    >
                                        Search
                                    </button>

                                </div>

                            </form>

                            {message && (

                                <div className="alert alert-danger mt-3">

                                    {message}

                                </div>

                            )}

                            {playerNames.length > 0 && (

                                <div className="mt-4">

                                    <h5>Player Names</h5>

                                    <ul className="list-group">

                                        {playerNames.map((name, index) => (

                                            <li
                                                key={index}
                                                className="list-group-item"
                                            >
                                                {name}
                                            </li>

                                        ))}

                                    </ul>

                                </div>

                            )}

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );
}

export default SearchPlayer;