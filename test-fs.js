const fileSystem = require('./fs-module/index');

function testFileSystem() {
    console.log('=== Тестирование файловой системы ===');
    
    console.log('\n1. Синхронные операции:');
    try {
        fileSystem.writeFileSync('test.txt', 'Hello World 123 ABC');
        console.log('Файл создан');
        
        const content = fileSystem.readFileSync('test.txt');
        console.log('Прочитано: ' + content);
        
        fileSystem.cleanFileSync('test.txt');
        console.log('Файл очищен');
        
        const cleanedContent = fileSystem.readFileSync('test.txt');
        console.log('После очистки: ' + cleanedContent);
        
    } catch (error) {
        console.log('Ошибка: ' + error);
    }
}

testFileSystem();