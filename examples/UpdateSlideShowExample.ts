import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.SlideShow();
request.name = 'Test Slide Show';
request.delay = 5;

const slides = new BlockChyp.Slide();
slides.mediaId = '<MEDIA ID>';

request.slides = [slides];

client.updateSlideShow(request)
.then(function(httpResponse) {
    const response: BlockChyp.SlideShow = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
