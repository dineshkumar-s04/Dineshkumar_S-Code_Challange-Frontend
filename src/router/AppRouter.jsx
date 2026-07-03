import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import AddPlayer from "../pages/AddPlayer";
import ViewPlayers from "../pages/ViewPlayers";
import UpdatePlayer from "../pages/UpdatePlayer";
import SearchPlayer from "../pages/SearchPlayer";

import Navbar from "../components/Navbar";

function AppRouter() {

    return (

        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route path="/add-player" element={<AddPlayer />} />

                <Route path="/view-players" element={<ViewPlayers />} />

                <Route path="/update-player/:playerId" element={<UpdatePlayer />} />

                <Route path="/search-player" element={<SearchPlayer />} />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRouter;