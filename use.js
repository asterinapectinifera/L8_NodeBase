const dataLoader = require('./custom-modules/data-loader');
const stringSorter = require('./custom-modules/string-sorter');
const fileSystem = require('./custom-modules/file-system');

async function main() {
    console.log('Загрузка данных...');
    
    const result = await dataLoader.loadData('https://jsonplaceholder.typicode.com/users');
    
    if (result.error) {
        console.log('Ошибка: ' + result.error);
        return;
    }
    
    console.log('Данные загружены успешно');
    
    const names = result.data.map(user => user.name);
    console.log('Исходные имена:');
    console.log(names);
    
    const sortedNames = stringSorter.sortStringsIgnoreSpaces(names);
    console.log('Отсортированные имена:');
    console.log(sortedNames);
    
    const emails = result.data.map(user => user.email);
    
    fileSystem.createDirectory('users');
    
    fileSystem.writeFile('users/names.txt', sortedNames.join('\n'));
    fileSystem.writeFile('users/emails.txt', emails.join('\n'));
    
    console.log('Файлы созданы успешно');
    console.log('Структура проекта создана:');
    console.log('users/names.txt - содержит отсортированные имена');
    console.log('users/emails.txt - содержит email адреса');
}

main();