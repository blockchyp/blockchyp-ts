import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.BrandingAssetRequest();
request.assetId = '<BRANDING ASSET ID>';

client.deleteBrandingAsset(request)
.then(function(httpResponse) {
    const response: BlockChyp.Acknowledgement = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
