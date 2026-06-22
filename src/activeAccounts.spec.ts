import { getActiveAccounts } from "./activeAccounts";

describe("activeAccounts", () => {
  it("returns active accounts formatted as name_id", async () => {
    const result = await getActiveAccounts();

    expect(result).toEqual(["David_4", "Alice_1", "Carol_3", "Frank_6"]);
  });
});
