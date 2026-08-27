import {  fireEvent, render, screen } from "@testing-library/react";
import {  beforeEach, describe, expect, test, vi } from "vitest";
import { FavoriteHeroContext, FavoriteHeroProvider } from "./FavoriteHeroContext";
import { use } from "react";
import type { Hero } from "../types/hero.interface";



//En el ámbito de las pruebas de software (testing), los mocks (o los objetos simulados) 
// sirven para aislar la unidad de código que deseas probar sustituyendo 
// sus dependencias externas por objetos falsos pero controlables.

const mockHero ={
    id: '1',
    name: 'batman',
}as Hero;


//este lo usamos para reemplazar algo que se encuentra en el ambiente global
const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    clear: vi.fn(),
}

//nuestro objeto global es el window
Object.defineProperty(window,'localStorage',{
    value: localStorageMock,
});


const TestComponent = () =>{
    const {favoriteCount,favorites,isFavorite,toggleFavorite} = use(FavoriteHeroContext);
    return(
        <div>
            <div data-testid="favorite-count">{favoriteCount}</div>
            <div data-testid="favorite-list">
                {
                    favorites.map((hero)=>(
                        <div key={hero.id} data-testid={`hero-${hero.id}`}>
                            {hero.name}
                        </div>
                    ))
                }
            </div>

            <button data-testid="toggle-favorite"
            onClick={()=>toggleFavorite(mockHero)}
            >
                Toggle Favorite
            </button>
            <div data-testid="is-favorite">{isFavorite(mockHero).toString()}</div>
        </div>
    )
}
    const renderContextTest= ()=>{
        return render(
        <FavoriteHeroProvider>
            <TestComponent/>
        </FavoriteHeroProvider>
    )}


describe('FavoriteHeroContext',()=>{
    beforeEach(()=>{
        vi.clearAllMocks();
    })

    test('Should initialize with default values',()=>{        
        renderContextTest();

        screen.debug();
        expect(screen.getByTestId('favorite-count').textContent).toBe('0');
        expect(screen.getByTestId('favorite-list').children.length).toBe(0);
    })


    test('Should add hero to favorites when toggleFavorite is called with new hero',()=>{
        renderContextTest();
        const button = screen.getByTestId('toggle-favorite');

        fireEvent.click(button);

        screen.debug();
        // console.log(localStorage.getItem('favorites'))
        expect(screen.getByTestId('is-favorite').textContent).toBe('true')
        expect(screen.getByTestId('hero-1').textContent).toBe('batman')
        expect(localStorageMock.setItem).toHaveBeenCalled()
        //cambia la implementacion de la otra prueba
        expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites',"[{\"id\":\"1\",\"name\":\"batman\"}]")


    });

    test('Should remove hero from favorites when toggleFavorite is called',()=>{
        localStorageMock.getItem.mockReturnValue(JSON.stringify([mockHero]));


        renderContextTest();
        expect(screen.getByTestId('favorite-count').textContent).toBe('1')
        expect(screen.getByTestId('is-favorite').textContent).toBe('true')
        expect(screen.getByTestId('hero-1').textContent).toBe('batman');

        
        const button = screen.getByTestId('toggle-favorite');
        fireEvent.click(button);


        expect(screen.getByTestId('favorite-count').textContent).toBe('0')
        expect(screen.getByTestId('is-favorite').textContent).toBe('false')
        expect(screen.queryByTestId('hero-1')).toBeNull();

        expect(localStorageMock.setItem).toHaveBeenCalled();
        expect(localStorageMock.setItem).toHaveBeenCalledWith('favorites','[]');


    })

})
