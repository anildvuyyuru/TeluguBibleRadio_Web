import { render, screen } from "@testing-library/react";
import AboutUs from "./AboutUs";

describe("AboutUs", () => {
  it("renders only the requested sections", () => {
    const { container } = render(<AboutUs />);
    const ids = Array.from(container.querySelectorAll("section")).map(
      (s) => s.id,
    );
    expect(ids).toEqual([
      "who-we-are",
      "mission-vision",
      "identity-community",
      "beliefs",
    ]);
    for (const name of [
      "Who We Are",
      "Mission",
      "Vision",
      "Our Identity",
      "Our Community",
      "What We Believe",
    ]) {
      expect(screen.getByRole("heading", { name })).toBeInTheDocument();
    }

    expect(container.querySelectorAll("img")).toHaveLength(1);
    expect(container.querySelectorAll(".store-badges")).toHaveLength(0);
    expect(container.querySelectorAll(".aboutus-belief [aria-hidden=\"true\"]")).toHaveLength(0);
  });
});
