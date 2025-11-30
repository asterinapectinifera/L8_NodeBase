const https = require('https');

function loadData(url) {
    return new Promise((resolve) => {
        const result = {
            data: [],
            isLoading: true,
            error: null
        };

        https.get(url, (response) => {
            let data = '';

            response.on('data', (chunk) => {
                data += chunk;
            });

            response.on('end', () => {
                result.isLoading = false;
                try {
                    result.data = JSON.parse(data);
                    resolve(result);
                } catch (error) {
                    result.error = error.message;
                    resolve(result);
                }
            });

        }).on('error', (error) => {
            result.isLoading = false;
            result.error = error.message;
            resolve(result);
        });
    });
}

module.exports = { loadData };