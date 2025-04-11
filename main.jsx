/*Esto usualmente se incluye en un archivo index.js, pero como ya lo estamos usando para otras cosas capaz
no estaría bueno mezclarlo porque expondríamos toda esa implementación de backend, así que uso main.js*/

//Se corre con 'npx vite'

import ReactDOM from "react-dom/client";
import { Home } from "./ui/pages/Home";
import { BrowserRouter, Route, Routes } from "react-router";
import { AlojamientoDetail } from "./ui/pages/AlojamientoDetail";
import Layout from "./ui/components/Layout";
import Login from "./ui/pages/Login";
import MisReservas from "./ui/pages/MisReservas";
import MisAlojamientos from "./ui/pages/MisAlojamientos";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout></Layout>}>
        <Route path="/" element={<Home/>}/>
        <Route index path="/home" element={<Home/>}/>
        <Route path="/alojamientos/:id" element={<AlojamientoDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/mis-reservas" element={<MisReservas />} /> 
        <Route path="/mis-alojamientos" element={<MisAlojamientos />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
