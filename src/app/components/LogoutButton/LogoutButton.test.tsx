// plop-templates/component/test.hbs
import { render, screen } from "@testing-library/react";
import { LogoutButton } from "./LogoutButton";

describe("LogoutButton", () => {
  it("renders successfully", () => {
    render(<LogoutButton />);
    // Add your test assertions here
  });
});
