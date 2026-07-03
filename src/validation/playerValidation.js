import * as Yup from "yup";

const playerValidation = Yup.object({

    playerId: Yup.number()
        .required("Player ID is required")
        .positive("Player ID must be greater than 0")
        .integer("Player ID must be an integer"),

    playerName: Yup.string()
        .required("Player Name is required"),

    jerseyNumber: Yup.number()
        .required("Jersey Number is required")
        .min(1, "Jersey Number must be greater than 0"),

    role: Yup.string()
        .required("Role is required")
        .oneOf(
            ["Batsman", "Bowler", "Keeper", "All Rounder"],
            "Role must be Batsman, Bowler, Keeper or All Rounder"
        ),

    totalMatches: Yup.number()
        .required("Total Matches is required")
        .min(0, "Total Matches cannot be negative"),

    teamName: Yup.string()
        .required("Team Name is required"),

    countryStateName: Yup.string()
        .required("Country/State Name is required"),

    description: Yup.string()
        .required("Description is required")

});

export default playerValidation;