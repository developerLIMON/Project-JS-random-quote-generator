const quoteElement =document.getElementById('quote');
const authorElement =document.getElementById('author');
const button =document.getElementById('button');

const apiUrl ='https://api.api-ninjas.com/v1/quotes';
const apiKey ='ldkhxsaoyfgf10xT+7VJ8Q==T52Qa1f9us4W9Yin';

const getQuote = () => {
    fetch(apiUrl,{
        headers: { 'X-Api-Key': apiKey},
    }).then(data => data.json()).then(item => {
        //console.log(item[0]);
        quoteElement.textContent=item[0].quote;
        authorElement.textContent=item[0].author;
    }).catch(error => {
        console.error('Error Fatching Quotes',Error);
    });
};
getQuote();
button.addEventListener('click',getQuote);