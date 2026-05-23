import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Library from "../components/Library"; 

describe("Componente Library", () => {
    
    const mockLibrarySongs = [
        {
            id: "track-1",
            img: "soda_album.png",
            album: "Signos",
            title: "De Música Ligera",
            artist: "Soda Stereo",
            length: "4:32"
        },
        {
            id: "track-2",
            img: "rush_album.png",
            album: "Moving Pictures",
            title: "Tom Sawyer",
            artist: "Rush",
            length: "4:33"
        }
    ];

    let mockOnRemoveSong;

    beforeEach(() => {
        
        mockOnRemoveSong = jest.fn();
    });

    test("1. Muestra un mensaje si la biblioteca no tiene canciones", () => {
        render(<Library librarySongs={[]} onRemoveSong={mockOnRemoveSong} />);
        
        expect(screen.getByText(/aún no agregaste canciones/i)).toBeInTheDocument();
    });

    test("2. La lista de canciones se muestra correctamente con sus datos", () => {
        render(<Library librarySongs={mockLibrarySongs} onRemoveSong={mockOnRemoveSong} />);

        
        expect(screen.getByRole("heading", { level: 3, name: "De Música Ligera" })).toBeInTheDocument();
        expect(screen.getByRole("heading", { level: 3, name: "Tom Sawyer" })).toBeInTheDocument();

        
        expect(screen.getByText("Soda Stereo")).toBeInTheDocument();
        expect(screen.getByText("Rush")).toBeInTheDocument();
        expect(screen.getByText("Signos")).toBeInTheDocument();
    });

    test("3. Cada canción tiene un botón eliminar que ejecuta la función al hacer clic", () => {
        render(<Library librarySongs={mockLibrarySongs} onRemoveSong={mockOnRemoveSong} />);

        
        const botonesEliminar = screen.getAllByRole("button", { name: /eliminar de la biblioteca/i });
        
        
        expect(botonesEliminar).toHaveLength(2);

        
        fireEvent.click(botonesEliminar[0]);

        
        expect(mockOnRemoveSong).toHaveBeenCalledTimes(1);
        expect(mockOnRemoveSong).toHaveBeenCalledWith("track-1");
    });
});