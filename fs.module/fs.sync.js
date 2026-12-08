const fs = require('fs');

if (!fs.existsSync('sample folder')) {
    fs.mkdirSync('sample folder');
    console.log('New folder is created successfully');
} else {
    console.log('Folder already exists');
}

if (fs.existsSync('secastudent.txt')) {
    console.log('File exists');
} else {
    console.log('File not found, need to create this file');
}