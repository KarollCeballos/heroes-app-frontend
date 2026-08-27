import { beforeEach, describe, expect, test, vi } from "vitest";
import { usePaginatedHero } from "./usePaginatedHero";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { getHeroesByPageAction } from "../actions/get-heroes-by-page.actions";

vi.mock('../actions/get-heroes-by-page.actions', () => ({
  getHeroesByPageAction: vi.fn()
}));

const mockGetHeroesByPageAction = vi.mocked(getHeroesByPageAction);

// 1. Instancia global para las pruebas
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

// 2. Usar la instancia global en el wrapper
const tanSatckCustomProvider = () => {
  return ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('usePaginatedHero', () => {

  // 3. Limpiar mocks y la caché de React Query antes de CADA test
  beforeEach(() => {
    vi.clearAllMocks();
    queryClient.clear();
  });

  test('Should return the initial state (isLoading)', () => {
    mockGetHeroesByPageAction.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => usePaginatedHero(1, 6), {
      wrapper: tanSatckCustomProvider(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.data).toBeUndefined();
  });

  test('Should call getHerosByPageAction with arguments', async () => {
    const mockHeroesData = {
      total: 20,
      pages: 4,
      heroes: [],
    };
    
    mockGetHeroesByPageAction.mockResolvedValue(mockHeroesData);

    const { result } = renderHook(() => usePaginatedHero(2, 16, 'heroesABC'), {
      wrapper: tanSatckCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.status).toBe('success');
    expect(mockGetHeroesByPageAction).toHaveBeenCalled();
    expect(mockGetHeroesByPageAction).toHaveBeenCalledWith(2, 16, "heroesABC");
  });

});