import { describe, expect, test, vi } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useHeroSummary } from "./useHeroSummary";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";
import { getSummaryAction } from "../actions/get-summary.action";
import type { SummaryInformationResponse } from "../types/summaryInformation.response";

vi.mock('../actions/get-summary.action', () => ({
  getSummaryAction: vi.fn()
}));

const mockGetSummaryAction = vi.mocked(getSummaryAction);

const tanSatckCustomProvider = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return ({ children }: PropsWithChildren) => (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  );
};

describe('useHeroSummary', () => {

  test('Should return the initial state (isLoading)', () => {
    mockGetSummaryAction.mockImplementation(() => new Promise(() => {}));

    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanSatckCustomProvider(),
    });

    expect(result.current.isLoading).toBe(true);
    expect(result.current.isError).toBe(false);
    expect(result.current.data).toBeUndefined();
  });

  test('should return success state with data when API call succeeds', async () => {
    const mockSummaryData = {
      strongestHero: {
        id: '1',
        name: 'Superman',
      },
      smartestHero: {
        id: '2',
        name: 'Batman',
      },
      heroCount: 18,
      villainCount: 7,
    } as SummaryInformationResponse;

    mockGetSummaryAction.mockResolvedValue(mockSummaryData);

    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanSatckCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(result.current.isError).toBe(false)
    expect(mockGetSummaryAction).toHaveBeenCalled();
    // expect(mockGetSummaryAction).toHaveBeenCalledWith();

  });


  test('Should return error state when Api call fails',async()=>{
    const mockError = new Error('Failed to fetch summary');
    mockGetSummaryAction.mockRejectedValue(mockError);




    const { result } = renderHook(() => useHeroSummary(), {
      wrapper: tanSatckCustomProvider(),
    });

    await waitFor(() => {
      expect(result.current.isError).toBe(true);
    });
    expect(result.current.error).toBeDefined();
    expect(result.current.isLoading).toBe(false);
    expect(mockGetSummaryAction).toHaveBeenCalled();
    // expect(mockGetSummaryAction).toHaveBeenCalledTimes(1);
    // expect(result.current.error?.message).toBe('')
    expect(result.current.error?.message).toBe('Failed to fetch summary');
  })

});