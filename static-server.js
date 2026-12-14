var handler = require('serve-handler'),
    http = require('http');

http.createServer(function (request, response) {
    return handler(request, response, { public: '.', cleanUrls: false });
}).listen(3000);
