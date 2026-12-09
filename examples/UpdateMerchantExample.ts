import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.MerchantProfile();
request.merchantId = '<MERCHANT ID>';
request.test = true;
request.dbaName = 'Test Merchant';
request.companyName = 'Test Merchant';

const billingAddress = new BlockChyp.Address();
billingAddress.address1 = '1060 West Addison';
billingAddress.city = 'Chicago';
billingAddress.stateOrProvince = 'IL';
billingAddress.postalCode = '60613';
request.billingAddress = billingAddress;

client.updateMerchant(request)
.then(function(httpResponse) {
    const response: BlockChyp.MerchantProfileResponse = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
