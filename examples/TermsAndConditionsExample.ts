import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.TermsAndConditionsRequest();
request.test = true;
request.terminalName = 'Test Terminal';
request.tcAlias = 'hippa';
request.tcName = 'HIPPA Disclosure';
request.tcContent = 'Full contract text';
request.sigFormat = BlockChyp.SignatureFormat.PNG;
request.sigWidth = 200;
request.sigRequired = true;

client.termsAndConditions(request)
.then(function(httpResponse) {
    const response: BlockChyp.TermsAndConditionsResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
