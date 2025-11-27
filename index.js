const grpc = require ('grpc');
const notesProto = grpc.load('notes.proto');

const notes = [
    {id: '1', title: 'Primeira nota', content: 'Conteúdo da primeira nota'},
    {id: '2', title: 'Segunda nota', content: 'Conteúdo da segunda nota'}
]

const server = new grpc.Server();

server.addService(notesProto.NoteService.service, {
    List: (_, callback) => {
        callback(null, {notes})
    }
})

server.bind('localhost:3333', grpc.ServerCredentials.createInsecure());
console.log('Server rodando no http://localhost:3333');
server.start();