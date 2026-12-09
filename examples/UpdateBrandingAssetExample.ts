import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.BrandingAsset();
request.mediaId = '<MEDIA ID>';
request.padded = true;
request.ordinal = 10;
request.startDate = '01/06/2021';
request.startTime = '14:00';
request.endDate = '11/05/2024';
request.endTime = '16:00';
request.notes = 'Test Branding Asset';
request.preview = false;
request.enabled = true;

client.updateBrandingAsset(request)
.then(function(httpResponse) {
    const response: BlockChyp.BrandingAsset = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
