import { useState } from "react";
import { Formik, Form } from "formik";

import PlayerForm from "../components/PlayerForm";
import playerValidation from "../validation/playerValidation";
import { addPlayer } from "../services/playerService";

function AddPlayer() {

    const [message, setMessage] = useState("");

    const initialValues = {
        playerId: "",
        playerName: "",
        jerseyNumber: "",
        role: "",
        totalMatches: "",
        teamName: "",
        countryStateName: "",
        description: ""
    };

    const handleSubmit = async (values, { resetForm }) => {

        try {

            await addPlayer(values);

            setMessage("Player added successfully.");

            resetForm();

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

            <div className="row justify-content-center">

                <div className="col-md-8">

                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">
                            <h3 className="text-center">
                                Add Player
                            </h3>
                        </div>

                        <div className="card-body">

                            {message && (
                                <div className="alert alert-info">
                                    {message}
                                </div>
                            )}

                            <Formik
                                initialValues={initialValues}
                                validationSchema={playerValidation}
                                onSubmit={handleSubmit}
                            >

                                <Form>

                                    <PlayerForm />

                                    <div className="text-center">

                                        <button
                                            type="submit"
                                            className="btn btn-success"
                                        >
                                            Add Player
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

export default AddPlayer;