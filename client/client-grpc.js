const grpc = require('grpc');
const notesProto = grpc.load('../notes.proto');

const client = new notesProto.NoteService(
  'localhost:3333',
  grpc.credentials.createInsecure()
);

module.exports = client;