import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { CustomPagination } from "./CustomPagination";
import { MemoryRouter } from "react-router";
import type React from "react";
import type { PropsWithChildren } from "react";

vi.mock('../ui/button',()=>({
  Button:({children,...props}: PropsWithChildren)=>(
    <button{...props}>{children}</button>
  )
}))



const renderWithRouter= (
  component: React.ReactElement,
  initialEntries?: string[]
)=>{

  return render(
    <MemoryRouter initialEntries={initialEntries}>
      {component}
    </MemoryRouter>
  )
}





describe('CustomPagination',()=>{
  test('Should render component with default values', ()=>{

    renderWithRouter(<CustomPagination totalPages={5 }/>)
    // screen.debug();
    expect(screen.getByText('Anteriores')).toBeDefined();
    expect(screen.getByText('Siguientes')).toBeDefined();


    expect(screen.getByText('1')).toBeDefined();
    expect(screen.getByText('2')).toBeDefined();
    expect(screen.getByText('3')).toBeDefined();
    expect(screen.getByText('4')).toBeDefined();
    expect(screen.getByText('5')).toBeDefined();

  })


  test('Should disabled previous button when page is 1',()=>{

    renderWithRouter(<CustomPagination totalPages={5 }/>)

    const previousButton =screen.getByText('Anteriores');
    // screen.debug(previousButton);
    expect(previousButton.getAttributeNames()).toContain('disabled');
  })

  test('Should disable next button when we are in the next page',()=>{

    renderWithRouter(<CustomPagination totalPages={5}/>,['/?page=5'])

    const nextButton =screen.getByText('Siguientes');
    // screen.debug(nextButton);
    expect(nextButton.getAttributeNames()).toContain('disabled');
  })

  test('Should disable button 3 when we are in the page 3',()=>{

    renderWithRouter(<CustomPagination totalPages={10}/>,['/?page=3'])

    const button2 =screen.getByText('2');
    const button3 =screen.getByText('3');
    screen.debug(button2);
    screen.debug(button3);
    expect(button2.getAttribute('variant')).toBe('outline');
    expect(button3.getAttribute('variant')).toBe('default');
  })
  test('Should chenge page when clik on number button',()=>{
    renderWithRouter(<CustomPagination totalPages={10}/>,['/?page=3'])

    const button2 =screen.getByText('2');
    const button3 =screen.getByText('3');
    expect(button2.getAttribute('variant')).toBe('outline');
    expect(button3.getAttribute('variant')).toBe('default');


    fireEvent.click(button2);
    // screen.debug();
    expect(button2.getAttribute('variant')).toBe('default');
    expect(button3.getAttribute('variant')).toBe('outline');

  })
})