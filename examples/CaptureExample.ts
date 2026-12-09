import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.CaptureRequest();
request.test = true;
request.transactionId = '<ORIGINAL TRANSACTION ID>';
request.amount = '32.00';

client.capture(request)
.then(function(httpResponse) {
    const response: BlockChyp.CaptureResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
