import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.TransactionHistoryRequest();
request.maxResults = 10;
request.batchId = '<BATCH ID>';

client.transactionHistory(request)
.then(function(httpResponse) {
    const response: BlockChyp.TransactionHistoryResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
