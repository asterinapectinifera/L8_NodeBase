require('dotenv').config();

console.log('Имя: ' + process.env.FIRST_NAME);
console.log('Фамилия: ' + process.env.LAST_NAME);
console.log('Группа: ' + process.env.GROUP);
console.log('Номер по списку: ' + process.env.LIST_NUMBER);

const currentMode = process.env.MODE;
console.log('Текущий режим: ' + currentMode);

const osModule = require('./os-module');

if (osModule.checkAccessAndShowInfo()) {
    console.log('Доступ разрешен');
} else {
    console.log('Доступ запрещен');
}

const bcrypt = require('bcrypt');

async function benchmarkPasswords() {
    const passwords = [
        'password1', 'password2', 'password3', 'password4', 'password5',
        'password6', 'password7', 'password8', 'password9', 'password10',
        'password11', 'password12', 'password13'
    ];

    const saltRounds = 10;
    
    for (let i = 0; i < passwords.length; i++) {
        const startTime = Date.now();
        const hash = await bcrypt.hash(passwords[i], saltRounds);
        const endTime = Date.now();
        const duration = endTime - startTime;
        
        console.log('Пароль ' + (i + 1) + ' зашифрован за ' + duration + ' мс');
    }

    console.log('Вывод: время шифрования может варьироваться из-за разной сложности паролей и нагрузки на систему. Bcrypt использует адаптивный хэш-алгоритм, который намеренно медленный для защиты от brute-force атак.');
}

benchmarkPasswords();