import { PaymentDatasource } from "@ares/payment-datasource";

export default class CoinbaseDatasource extends PaymentDatasource {
  /**
   * @description doclets.index.coinbaseDatasourceConstructor
   */
  constructor(aReS, dbConfig = {}) {
    super(aReS, dbConfig);
  }
}
