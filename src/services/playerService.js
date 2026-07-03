import api from "../api/api";


export const addPlayer = async (player) => {
    const response = await api.post("/api/players/add", player);
    return response.data;
};

export const getAllPlayers = async () => {
    const response = await api.get("/api/players/getall");
    return response.data;
};

export const getPlayerById = async (playerId) => {
    const response = await api.get(`/api/players/get/${playerId}`);
    return response.data;
};

export const updatePlayer = async (playerId, player) => {
    const response = await api.put(`/api/players/update/${playerId}`, player);
    return response.data;
};

export const deletePlayer = async (playerId) => {
    const response = await api.delete(`/api/players/delete/${playerId}`);
    return response.data;
};

export const getPlayerNamesByCountry = async (countryStateName) => {
    const response = await api.get(`/api/players/country/${countryStateName}`);
    return response.data;
};