import { beforeEach, describe, expect, test } from "vitest";
import { getHeroesByPageAction } from "./get-heroes-by-page.actions";

import AxiosMockAdapter from 'axios-mock-adapter'
import { heroApi } from "../api/hero.api";


const BASE_URL= import.meta.env.VITE_API_URL;



describe('getHeroesByPageAction',()=>{

    const heroesApiMock = new AxiosMockAdapter(heroApi);

    beforeEach(()=>{
        heroesApiMock.reset();
    })

    test('Should return default heroes',async()=>{
        heroesApiMock.onGet('/').reply(200,{
            total:10,
            pages:2,
            heroes: [
                {
                    image: '1.jpg',
                },
                {
                    image: '2.jpg',
                }
            ]
        })

        const response = await getHeroesByPageAction(1);

        expect(response).toStrictEqual(
            {
                total: 10,
                pages: 2,
                heroes: [
                    { image: `${BASE_URL}/images/1.jpg` },
                    { image: `${BASE_URL}/images/2.jpg` }
                ]
            }
        )

    })

    test('Should call the Api with the correct params',async()=>{

        const responseObject ={
            total:10,
            page:1,
            heroes:[]
        }
        heroesApiMock.onGet('/').reply(200, responseObject);
        heroesApiMock.resetHistory();

        await getHeroesByPageAction(2,10,'heroes');

        const params = heroesApiMock.history.get[0].params;
        console.log(params)

        expect(params).toStrictEqual({ limit: 10, offset: 10, category: 'heroes' });

    })




})