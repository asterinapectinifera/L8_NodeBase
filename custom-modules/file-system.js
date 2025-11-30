const fs = require('fs');
const path = require('path');

const fileSystem = {
    writeFile: function(filePath, data) {
        fs.writeFileSync(filePath, data);
        console.log('Файл записан: ' + filePath);
    },

    readFile: function(filePath) {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log('Файл прочитан: ' + filePath);
        return data;
    },

    updateFile: function(filePath, newData) {
        fs.writeFileSync(filePath, newData);
        console.log('Файл обновлен: ' + filePath);
    },

    deleteFileContent: function(filePath) {
        fs.writeFileSync(filePath, '');
        console.log('Содержимое файла удалено: ' + filePath);
    },

    cleanFile: function(filePath) {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/\d/g, '');
        content = content.toLowerCase();
        fs.writeFileSync(filePath, content);
        console.log('Файл очищен от шума: ' + filePath);
    },

    copyFile: function(sourcePath, targetPath) {
        const content = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(targetPath, content);
        console.log('Файл скопирован: ' + sourcePath + ' -> ' + targetPath);
    },

    createDirectory: function(dirPath) {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log('Директория создана: ' + dirPath);
        }
    },

    deleteDirectory: function(dirPath) {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true });
            console.log('Директория удалена: ' + dirPath);
        }
    },

    getAllFilePaths: function(startPath = '.') {
        const serviceFiles = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json'];
        const files = [];
        
        function scanDirectory(currentPath) {
            const items = fs.readdirSync(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                const stat = fs.statSync(fullPath);
                
                if (serviceFiles.includes(item)) continue;
                
                if (stat.isDirectory()) {
                    scanDirectory(fullPath);
                } else {
                    files.push(fullPath);
                }
            }
        }
        
        scanDirectory(startPath);
        console.log('Найдены файлы:');
        files.forEach(file => console.log(file));
        return files;
    },

    cleanProject: function(startPath = '.') {
        const serviceFiles = ['node_modules', '.git', '.env', 'package.json', 'package-lock.json'];
        
        function cleanDirectory(currentPath) {
            const items = fs.readdirSync(currentPath);
            
            for (const item of items) {
                const fullPath = path.join(currentPath, item);
                
                if (serviceFiles.includes(item)) continue;
                
                const stat = fs.statSync(fullPath);
                
                if (stat.isDirectory()) {
                    cleanDirectory(fullPath);
                    if (fs.readdirSync(fullPath).length === 0) {
                        fs.rmdirSync(fullPath);
                    }
                } else {
                    fs.unlinkSync(fullPath);
                    console.log('Удален файл: ' + fullPath);
                }
            }
        }
        
        cleanDirectory(startPath);
        console.log('Проект очищен');
    }
};

module.exports = fileSystem;