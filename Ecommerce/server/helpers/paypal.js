const paypal = require("paypal-rest-sdk");

paypal.configure({
  mode: "sandbox",
  client_id: "AXOtInbaM8_H2-g5PG6xMITGayXQVtV4xJCw-AYVd43YIobmUNZLk8k9CsCTnilKXkrMYqrlOLqpSPLq",
  client_secret: "EIipiOGVYo_TIQa9VbJRUAOxdoRhaIDFCCZb71W8kL85NWIfDt7aT_Z-NtZAgGP4ITDTBplTO1mWOkPY",
});

module.exports = paypal;
