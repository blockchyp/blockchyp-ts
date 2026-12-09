import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.CaptureSignatureRequest();
request.terminalName = 'Test Terminal';
request.sigFormat = BlockChyp.SignatureFormat.PNG;
request.sigWidth = 200;

client.captureSignature(request)
.then(function(httpResponse) {
    const response: BlockChyp.CaptureSignatureResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
