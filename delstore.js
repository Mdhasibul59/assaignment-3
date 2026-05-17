/** Problem 04 - (Delete / Store) */


var fileName= "#slipdf.text";
//write your code here

if (fileName.endsWith('jpg') || 
    fileName.endsWith('pdf') || 
    fileName.endsWith('docx') || 
    fileName.startsWith('#')) {

        console.log('Store')
    }
    else{
    console.log('Delete')
    }
