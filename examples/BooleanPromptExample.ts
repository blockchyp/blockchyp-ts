import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.BooleanPromptRequest();
request.test = true;
request.terminalName = 'Test Terminal';
request.prompt = 'Would you like to become a member?';
request.yesCaption = 'Yes';
request.noCaption = 'No';

client.booleanPrompt(request)
.then(function(httpResponse) {
    const response: BlockChyp.BooleanPromptResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
