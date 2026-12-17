
const http = require('http');

const server = http.createServer(async (req, res) => {

    // Разрешаем запросы от Live Server
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');

    const url = new URL(req.url, `http://${req.headers.host}`);

if (url.pathname === '/api/currency')  {

        try {
            const response = await fetch(
                'https://belarusbank.by/api/kursExchange'
            );

            const data = await response.text();

            res.writeHead(response.status);
            res.end(data);

        } catch (error) {
            res.writeHead(500);
            res.end(JSON.stringify({
                error: error.message
            }));
        }

    } else {
        res.writeHead(404);
        res.end(JSON.stringify({
            error: 'Страница не найдена'
        }));
    }
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, '0.0.0.0', () => {
    console.log(`Сервер запущен на порту ${PORT}`);
});


