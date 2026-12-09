import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.PaymentLinkRequest();
request.transactionRef = '<TX REF>';
request.amount = '199.99';
request.description = 'Widget';
request.subject = 'Widget invoice';

const transaction = new BlockChyp.TransactionDisplayTransaction();
transaction.subtotal = '195.00';
transaction.tax = '4.99';
transaction.total = '199.99';

const items = new BlockChyp.TransactionDisplayItem();
items.description = 'Widget';
items.price = '195.00';
items.quantity = 1;

transaction.items = [items];
request.transaction = transaction;
request.autoSend = true;

const customer = new BlockChyp.Customer();
customer.customerRef = 'Customer reference string';
customer.firstName = 'FirstName';
customer.lastName = 'LastName';
customer.companyName = 'Company Name';
customer.emailAddress = 'notifications@blockchypteam.m8r.co';
customer.smsNumber = '(123) 123-1231';
request.customer = customer;

client.sendPaymentLink(request)
.then(function(httpResponse) {
    const response: BlockChyp.PaymentLinkResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
