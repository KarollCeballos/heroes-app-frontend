import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { CustomJumbotron } from '@/components/custom/CustomJumbotron';
import { HeroStats } from '@/heroes/components/HeroStats';
import { HeroGrid } from '@/heroes/components/HeroGrid';
// import {  useState } from 'react';
import { CustomPagination } from '@/components/custom/CustomPagination';
import { CustomBreadcrumbs } from '@/components/custom/CustomBreadcrumbs';
import { useSearchParams } from 'react-router';
import { use, useMemo } from 'react';
import { useHeroSummary } from '@/heroes/hooks/useHeroSummary';
import { usePaginatedHero } from '@/heroes/hooks/usePaginatedHero';
import { FavoriteHeroContext } from '@/heroes/context/FavoriteHeroContext';


export const HomePage = () => {

  const [searchParams , setSearchParamas] = useSearchParams();
  const {favoriteCount,favorites} = use(FavoriteHeroContext);

  // console.log(searchParams.get('page'));

  const activeTab =searchParams.get('tab')?? 'all';
  const page =searchParams.get('page')?? '1';
  const limit= searchParams.get('limit')?? '6';
  const category=searchParams.get('category') ?? 'all';



  const selectedTab = useMemo(()=>{
    const validTabs = ['all' , 'favorites' , 'heroes' ,,'villains'];
    return validTabs.includes(activeTab)? activeTab : 'all';
  },[activeTab]);


  const {data: heroesResponse} = usePaginatedHero(+page,+limit,category);

  const {data: summary} = useHeroSummary();
  


  //no es recomendable hacer peticiones de back en front
  // useEffect(() => {
  //   getHeroesByPage().then();
  // }, []);
  



  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron
          title="Universo de SuperHéroes"
          description="Descubre, explora y administra super héroes y villanos"
        />

        <CustomBreadcrumbs currentPage="Super Héroes" />

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all" onClick={() => setSearchParamas((prev)=>{
              prev.set('tab', 'all');
              prev.set('category', 'all');
              prev.set('page', '1');


              return prev;
            })}>
              All Characters ({summary?.totalHeroes})
            </TabsTrigger>
            <TabsTrigger
              value="favorites"
              className="flex items-center gap-2"
              onClick={() => setSearchParamas((prev)=>{
              prev.set('tab', 'favorites');

              return prev;
            })}
            >
              Favorites ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger value="heroes" onClick={() => setSearchParamas((prev)=>{
              prev.set('tab', 'heroes');
              prev.set('category', 'hero');
              prev.set('page', '1');


              return prev;
            })}>
              Heroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger
              value="villains"
              onClick={() => setSearchParamas((prev)=>{
              prev.set('tab', 'villains');
              prev.set('category', 'villain');
              prev.set('page', '1');


              return prev;
            })}
            >
              Villains ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="all">
            {/* Mostrar todos los personajes */}
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="favorites">
            {/* Mostrar todos los personajes favoritos */}
            <HeroGrid heroes={favorites} />
            <HeroGrid heroes={[]} />
          </TabsContent>
          <TabsContent value="heroes">
            {/* Mostrar todos los héroes */}
            <h1>Héroes</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
          <TabsContent value="villains">
            {/* Mostrar todos los Villanos */}
            <h1>Villanos</h1>
            <HeroGrid heroes={heroesResponse?.heroes ?? []} />
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {
          selectedTab !== 'favorites' &&(
            <CustomPagination totalPages={8} />
          )
        }

      </>
    </>
  );
};
