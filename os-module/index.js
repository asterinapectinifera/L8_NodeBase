const os = require('os');

function getOSInfo() {
    const platform = os.platform();
    const freeMemory = os.freemem();
    const totalMemory = os.totalmem();
    const homeDir = os.homedir();
    const hostname = os.hostname();
    const networkInterfaces = os.networkInterfaces();

    console.log('Платформа: ' + platform);
    console.log('Свободная память: ' + (freeMemory / 1024 / 1024 / 1024).toFixed(2) + ' GB');
    console.log('Общая память: ' + (totalMemory / 1024 / 1024 / 1024).toFixed(2) + ' GB');
    console.log('Главная директория: ' + homeDir);
    console.log('Имя компьютера: ' + hostname);
    console.log('Сетевые интерфейсы:');
    console.log(JSON.stringify(networkInterfaces, null, 2));
}

function checkFreeMemory() {
    const freeMemoryGB = os.freemem() / 1024 / 1024 / 1024;
    console.log('Свободная память: ' + freeMemoryGB.toFixed(2) + ' GB');
    
    if (freeMemoryGB > 4) {
        console.log('Свободной памяти больше 4 GB');
        return true;
    } else {
        console.log('Свободной памяти меньше 4 GB');
        return false;
    }
}

function checkAccessAndShowInfo() {
    const mode = process.env.MODE;
    const allowedModes = ['admin', 'user', 'development', 'production', 'domain'];
    
    if (allowedModes.includes(mode)) {
        console.log('Режим доступа разрешен: ' + mode);
        getOSInfo();
        checkFreeMemory();
        return true;
    } else {
        console.log('Режим доступа запрещен. Текущий режим: ' + mode);
        return false;
    }
}

module.exports = {
    getOSInfo,
    checkFreeMemory,
    checkAccessAndShowInfo
};