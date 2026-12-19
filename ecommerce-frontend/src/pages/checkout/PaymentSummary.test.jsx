import { MemoryRouter} from "react-router";
import { render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, vi, it } from "vitest";
import { PaymentSummary } from "./PaymentSummary";
import userEvent from "@testing-library/user-event";
import axios from "axios";

vi.mock('axios');

describe('PaymentSummary component', () => {

    let loadCart, paymentSummary, user;

    beforeEach(() => {
        loadCart = vi.fn();

        user = userEvent.setup();

        paymentSummary = {
            "totalItems": 3,
            "productCostCents": 4275,
            "shippingCostCents": 499,
            "totalCostBeforeTaxCents": 4774,
            "taxCents": 477,
            "totalCostCents": 5251
        };
    });

    it('displays shows the correct product cost', async () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        )

        const productCostRow = await screen.findByTestId('product-cost-row');
        const shippingCostRow = await screen.findByTestId('shipping-cost-row');
        const beforeTaxCostRow = await screen.findByTestId('total-before-tax-cost-row');
        const taxCostRow = await screen.findByTestId('tax-cost-row');
        const totalCostRow = await screen.findByTestId('total-cost-row');

        expect(
            within(productCostRow)
                .getByText('$42.75')
        ).toBeInTheDocument();

        expect(
            within(shippingCostRow)
                .getByText('$4.99')
        ).toBeInTheDocument();

        expect(beforeTaxCostRow).toHaveTextContent('$47.74')
        expect(taxCostRow).toHaveTextContent('$4.77');
        expect(totalCostRow).toHaveTextContent('$52.51');
    })

    it('places an order', async() => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>
        )

        const placeOrderButton = await screen.findByTestId("place-order-button");
        await user.click(placeOrderButton);

        expect(axios.post).toHaveBeenCalledWith(
            '/api/orders/'
        )

        expect(loadCart).toHaveBeenCalled();

        const location = await screen.findByTestId('url-path');
        expect(location).toHaveTextContent('/orders')
    })
})