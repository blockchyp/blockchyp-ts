import * as BlockChyp from '@blockchyp/blockchyp-ts';

const client = BlockChyp.newClient({
  apiKey: 'YOUR_API_KEY',
  bearerToken: 'YOUR_BEARER_TOKEN',
  signingKey: 'YOUR_SIGNING_KEY'
});

const request = new BlockChyp.SurveyQuestion();
request.id = '<QUESTION ID>';
request.ordinal = 1;
request.questionText = 'Would you shop here again?';
request.questionType = 'yes_no';
request.enabled = true;

client.updateSurveyQuestion(request)
.then(function(httpResponse) {
    const response: BlockChyp.SurveyQuestion = httpResponse.data;
    console.log('Response: ' + JSON.stringify(response));
  })
  .catch(function (error: any) {
    console.log(error);
  });
