import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.AddGatewayMerchantRequest();

const profile = new BlockChyp.MerchantProfile();
profile.dbaName = 'DBA Name';
profile.companyName = 'Corporate Entity Name';
request.profile = profile;

client.addGatewayMerchant(request)
.then(function(httpResponse) {
    const response: BlockChyp.MerchantProfileResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
