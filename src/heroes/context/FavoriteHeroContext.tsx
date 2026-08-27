import { createContext, useEffect, useState, type PropsWithChildren } from "react";
import type { Hero } from "../types/hero.interface";

interface FavoriteHeroContext{
    //piezas de estado
    favorites: Hero[];
    favoriteCount: number;

    //metodos
    isFavorite: (hero: Hero) =>boolean;
    toggleFavorite: (hero: Hero) => void;
}

export const FavoriteHeroContext =createContext<FavoriteHeroContext>({}as FavoriteHeroContext);


export const FavoriteHeroProvider= ({children}: PropsWithChildren)=>{


    const getFavoritesFromLocalStorage = ():Hero[] =>{
        const favorites =localStorage.getItem('favorites');
        return favorites ? JSON.parse(favorites) : [];
    }   


    const [favorites, setFavorites] = useState<Hero[]>(getFavoritesFromLocalStorage);


    const toggleFavorite = (hero: Hero) =>{
        const heroExist = favorites.find(h => h.id === hero.id)
        if(heroExist){
            const newFavorites =(favorites.filter(h => h.id !== hero.id))
            setFavorites(newFavorites);
            return;
        }
        setFavorites([...favorites, hero]);
    }

    const isFavorite =(hero: Hero) =>{
        return favorites.some(h =>h.id === hero.id)
    };


    useEffect(()=>{
        localStorage.setItem('favorites', JSON.stringify(favorites))
    },[favorites])



    return(
        <FavoriteHeroContext
        value={{
            //estados de pieza
            favorites: favorites,
            favoriteCount:favorites.length,

            //metodos
            isFavorite: isFavorite,
            toggleFavorite: toggleFavorite,
        }}
        >

        {children}
        </FavoriteHeroContext>
    )

}