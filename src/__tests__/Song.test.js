import React from "react";
import { render, screen} from "@testing-library/react";
import "@testing-library/jest-dom";
import Song from "../components/Song";

describe("Componente Song", () => {
    
    test("El titulo de la canción debería mostrarse correctamente", () => {
        render(<Song />);

        const tituloCancion = screen.getByRole("heading", {level:1});

        expect(tituloCancion).toBeInTheDocument();
        expect(tituloCancion).toHaveTextContent("De Música Ligera(Remastered)");
    });

    test("Debería mostrarse la información del álbum, artista, año y duración", () => {
        render(<Song />);

        expect(screen.getByText("Álbum")).toBeInTheDocument();
        expect(screen.getByText("Soda Stereo * 2007")).toBeInTheDocument();
        expect(screen.getByText("4:32")).toBeInTheDocument();
    });

    
})