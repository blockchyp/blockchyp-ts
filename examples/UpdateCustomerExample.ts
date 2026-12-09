import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.UpdateCustomerRequest();

const customer = new BlockChyp.Customer();
customer.id = '<CUSTOMER ID>';
customer.customerRef = 'Customer reference string';
customer.firstName = 'FirstName';
customer.lastName = 'LastName';
customer.companyName = 'Company Name';
customer.emailAddress = 'notifications@blockchypteam.m8r.co';
customer.smsNumber = '(123) 123-1231';
request.customer = customer;

client.updateCustomer(request)
.then(function(httpResponse) {
    const response: BlockChyp.CustomerResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
