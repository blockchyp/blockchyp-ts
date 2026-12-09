import * as BlockChyp from '@blockchyp/blockchyp-ts';
import fs from 'fs';
const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.UploadMetadata();
request.fileName = 'aviato.png';
request.fileSize = 18843;
request.uploadId = '<RANDOM ID>';

const content = fs.readFileSync('aviato.png');

client.uploadMedia(request, content)
.then(function(httpResponse) {
    const response: BlockChyp.MediaMetadata = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
