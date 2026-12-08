//Delete
fs.unlink('example.txt', (err) => {
    if (err) {
        console.error('Error deleting file:', err);
    } else {
        console.log('\n4.File deleted successfully!');
    }
})
