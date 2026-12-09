import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.BalanceRequest();
request.test = true;
request.terminalName = 'Test Terminal';
request.cardType = BlockChyp.CardType.EBT;

client.balance(request)
.then(function(httpResponse) {
    const response: BlockChyp.BalanceResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
