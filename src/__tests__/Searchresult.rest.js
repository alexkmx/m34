import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import SearchResults from "../components/SearchResults"; // Revisa que la ruta sea correcta

describe("Componente SearchResults", () => {
    let mockOnSearchTextChange;
    let mockOnSearchSubmit;

    beforeEach(() => {
        mockOnSearchTextChange = jest.fn();
        mockOnSearchSubmit = jest.fn();
    });

    test("El input de busqueda se renderiza correctamente", () => {
        render(
            <SearchResults 
                searchText="" 
                onSearchTextChange={mockOnSearchTextChange} 
                onSearchSubmit={mockOnSearchSubmit}
            />
        );
        
        const inputElement = screen.getByPlaceholderText(/buscar por título/i);
        expect(inputElement).toBeInTheDocument();
        expect(inputElement.value).toBe("");
    });

    test("El usuario puede escribir el input y el valor cambia", () => {
        render(
            <SearchResults 
                searchText="" 
                onSearchTextChange={mockOnSearchTextChange} 
                onSearchSubmit={mockOnSearchSubmit}
            />
        );

        const inputElement = screen.getByPlaceholderText(/buscar por título/i);
        
        // Simulamos que el usuario escribe
        fireEvent.change(inputElement, { target: { value: "Soda Stereo" } });

        expect(mockOnSearchTextChange).toHaveBeenCalledTimes(1);
        expect(mockOnSearchTextChange).toHaveBeenCalledWith("Soda Stereo");
    });

    test("La función busqueda se ejecuta al enviar el formulario (clic o enter)", () => {
        render(
            <SearchResults 
                searchText="Soda Stereo" 
                onSearchTextChange={mockOnSearchTextChange}
                onSearchSubmit={mockOnSearchSubmit}
            />
        );

        // Buscamos el input
        const inputElement = screen.getByPlaceholderText(/buscar por título/i);
        
        // Buscamos el formulario que contiene al input y lo enviamos
        // Esto activa la función handleSubmit de tu componente de manera idéntica al clic/enter
        fireEvent.submit(inputElement);

        expect(mockOnSearchSubmit).toHaveBeenCalledTimes(1);
    });
});