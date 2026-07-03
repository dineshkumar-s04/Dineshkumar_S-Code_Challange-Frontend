import { useEffect, useState } from "react";
import { Formik, Form } from "formik";
import { useParams } from "react-router-dom";

import PlayerForm from "../components/PlayerForm";
import playerValidation from "../validation/playerValidation";
import {
    getPlayerById,
    updatePlayer
} from "../services/playerService";

function UpdatePlayer() {

    const { playerId } = useParams();

    const [message, setMessage] = useState("");

    const [initialValues, setInitialValues] = useState({

        playerId: "",
        playerName: "",
        jerseyNumber: "",
        role: "",
        totalMatches: "",
        teamName: "",
        countryStateName: "",
        description: ""

    });

    useEffect(() => {

        loadPlayer();

    }, []);

    const loadPlayer = async () => {

        try {

            const data = await getPlayerById(playerId);

            setInitialValues(data);

        }

        catch (error) {

            if (error.response) {
                setMessage(error.response.data);
            }

            else {
                setMessage("Unable to connect to the server.");
            }

        }

    };

    const handleSubmit = async (values) => {

        try {

            await updatePlayer(playerId, values);

            setMessage("Player updated successfully.");

        }

        catch (error) {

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

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-header bg-warning">

                            <h3 className="text-center">
                                Update Player
                            </h3>

                        </div>

                        <div className="card-body">

                            {message &&

                                <div className="alert alert-info">

                                    {message}

                                </div>

                            }

                            <Formik

                                enableReinitialize={true}

                                initialValues={initialValues}

                                validationSchema={playerValidation}

                                onSubmit={handleSubmit}

                            >

                                <Form>

                                    <PlayerForm isUpdate={true} />

                                    <div className="text-center">

                                        <button
                                            type="submit"
                                            className="btn btn-warning"
                                        >
                                            Update Player
                                        </button>

                                    </div>

                                </Form>

                            </Formik>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default UpdatePlayer;