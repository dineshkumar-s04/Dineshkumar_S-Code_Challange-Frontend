import { Field, ErrorMessage } from "formik";

function PlayerForm({ isUpdate = false }) {

    return (
        <>

            <div className="mb-3">
                <label className="form-label">
                    Player ID
                </label>

                <Field
                    type="number"
                    name="playerId"
                    className="form-control"
                    readOnly={isUpdate}
                />

                <div className="text-danger">
                    <ErrorMessage name="playerId" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Player Name
                </label>

                <Field
                    type="text"
                    name="playerName"
                    className="form-control"
                />

                <div className="text-danger">
                    <ErrorMessage name="playerName" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Jersey Number
                </label>

                <Field
                    type="number"
                    name="jerseyNumber"
                    className="form-control"
                />

                <div className="text-danger">
                    <ErrorMessage name="jerseyNumber" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Role
                </label>

                <Field
                    as="select"
                    name="role"
                    className="form-select"
                >
                    <option value="">Select Role</option>
                    <option value="Batsman">Batsman</option>
                    <option value="Bowler">Bowler</option>
                    <option value="Keeper">Keeper</option>
                    <option value="All Rounder">All Rounder</option>
                </Field>

                <div className="text-danger">
                    <ErrorMessage name="role" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Total Matches
                </label>

                <Field
                    type="number"
                    name="totalMatches"
                    className="form-control"
                />

                <div className="text-danger">
                    <ErrorMessage name="totalMatches" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Team Name
                </label>

                <Field
                    type="text"
                    name="teamName"
                    className="form-control"
                />

                <div className="text-danger">
                    <ErrorMessage name="teamName" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Country / State Name
                </label>

                <Field
                    type="text"
                    name="countryStateName"
                    className="form-control"
                />

                <div className="text-danger">
                    <ErrorMessage name="countryStateName" />
                </div>
            </div>

            <div className="mb-3">
                <label className="form-label">
                    Description
                </label>

                <Field
                    as="textarea"
                    name="description"
                    className="form-control"
                    rows="3"
                />

                <div className="text-danger">
                    <ErrorMessage name="description" />
                </div>
            </div>

        </>
    );
}

export default PlayerForm;