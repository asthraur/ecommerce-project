import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import axios from 'axios';
import { HomePage } from './HomePage';

vi.mock('axios');

describe('HomePage component', () => {

    let loadCart;

    beforeEach(() => {
        loadCart = vi.fn();

        axios.get.mockImplementation(async (urlPath) => {
            if (urlPath === '/api/products') {
                return {
                    data: [
                        {
                            "id": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
                            "image": "images/products/green-elephant.jpg",
                            "name": "Green Elephant with Scarf and Pointy Hat",
                            "rating": {
                                "stars": 4.5,
                                "count": 87
                            },
                            "priceCents": 1090,
                            "keywords": ["single", "green", "elephant", "hat", "scarf"]
                        },
                        {
                            "id": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
                            "image": "images/products/honey-bear.jpg",
                            "name": "Honey Bear with Windswept Scarf",
                            "rating": {
                                "stars": 4,
                                "count": 127
                            },
                            "priceCents": 2095,
                            "keywords": ["single", "brown", "yellow", "bear", "scarf"]
                        }
                    ]
                }
            }
        });
    })

    it('displays the products correctly', async () => {
        render(
            <MemoryRouter>
                <HomePage cart={[]} loadCart={loadCart} />
            </MemoryRouter>
        );

        const productContainers = await screen.findAllByTestId('product-container');

        expect(productContainers.length).toBe(2);

        expect(
            within(productContainers[0])
                .getByText('Green Elephant with Scarf and Pointy Hat')
        ).toBeInTheDocument();

        expect(
            within(productContainers[1])
                .getByText('Honey Bear with Windswept Scarf')
        ).toBeInTheDocument();

    });

})