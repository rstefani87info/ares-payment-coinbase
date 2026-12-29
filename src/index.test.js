import { PaymentDatasource } from "@ares/payment-datasource";
import CoinbaseDatasource from "./index.js";

describe("CoinbaseDatasource", () => {
  it("should initialize as a PaymentDatasource", () => {
    const mockAres = {};
    const config = {
      name: "coinbase",
      environments: {
        dev: {
          default: {}
        }
      }
    };
    
    const ds = new CoinbaseDatasource(mockAres, config);
    expect(ds).toBeInstanceOf(PaymentDatasource);
    expect(ds.environments.dev.default.driver.name).toBe("RESTConnection");
  });
});
