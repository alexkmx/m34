import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import App from "../App";

// Creamos un store seguro y ultra-compatible para la prueba
const storeDePrueba = configureStore({
    reducer: {
        // Inicializamos el estado con estructuras básicas para evitar que tus selectores rompan
        music: (state = { 
            searchText: "", 
            searchResultSongs: [], 
            librarySongs: [] 
        }, action) => {
            return state;
        }
    }
});

describe("Prueba de Integración General - App.js", () => {

    test("1. La aplicación renderiza correctamente todos sus componentes principales", () => {
        render(
            <Provider store={storeDePrueba}>
                <App />
            </Provider>
        );

        // Verificamos el Header (busca de forma flexible la palabra Biblioteca)
        expect(screen.getByRole("heading", { name: /biblioteca/i })).toBeInTheDocument();

        // Verificamos el Input del Buscador
        expect(screen.getByPlaceholderText(/buscar por título/i)).toBeInTheDocument();

        // Verificamos el componente Library mediante su título estático garantizado
        expect(screen.getByRole("heading", { level: 2, name: "Mi Biblioteca" })).toBeInTheDocument();
    });

    test("2. Flujo de interacción: El usuario puede escribir en el cuadro de búsqueda", () => {
        render(
            <Provider store={storeDePrueba}>
                <App />
            </Provider>
        );

        // Capturamos el input de búsqueda del componente SearchResults
        const inputElement = screen.getByPlaceholderText(/buscar por título/i);
        
        // Simulamos que el usuario escribe de forma interactiva en la app
        fireEvent.change(inputElement, { target: { value: "Soda Stereo" } });
        
        // Verificamos que el input conserve el valor tipeado correctamente
        expect(inputElement.value).toBe("Soda Stereo");
    });
});