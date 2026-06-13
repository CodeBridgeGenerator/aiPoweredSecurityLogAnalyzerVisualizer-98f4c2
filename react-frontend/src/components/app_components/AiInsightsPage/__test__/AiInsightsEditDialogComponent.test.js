import React from "react";
import { render, screen } from "@testing-library/react";

import AiInsightsEditDialogComponent from "../AiInsightsEditDialogComponent";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../models";

test("renders aiInsights edit dialog", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AiInsightsEditDialogComponent show={true} />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("aiInsights-edit-dialog-component")).toBeInTheDocument();
});
