import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.RefundRequest();
request.transactionId = '<PREVIOUS TRANSACTION ID>';
request.amount = '5.00';

client.refund(request)
.then(function(httpResponse) {
    const response: BlockChyp.AuthorizationResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
