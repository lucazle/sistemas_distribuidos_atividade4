const client = require('./client-grpc');

client.list({}, (err, notes) => {

    if (!err) {
        console.log(notes);
    } else {
        console.log(err);
    }
});