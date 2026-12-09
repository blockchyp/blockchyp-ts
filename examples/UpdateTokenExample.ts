import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.UpdateTokenRequest();
request.token = '<TOKEN>';
request.expiryMonth = '12';
request.expiryYear = '2040';

client.updateToken(request)
.then(function(httpResponse) {
    const response: BlockChyp.UpdateTokenResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
