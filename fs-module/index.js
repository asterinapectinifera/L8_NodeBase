const fs = require('fs');
const path = require('path');

const fileSystem = {
    writeFileSync: function(filePath, data) {
        fs.writeFileSync(filePath, data);
        console.log('Файл записан синхронно: ' + filePath);
    },

    readFileSync: function(filePath) {
        const data = fs.readFileSync(filePath, 'utf8');
        console.log('Файл прочитан синхронно: ' + filePath);
        return data;
    },

    updateFileSync: function(filePath, newData) {
        fs.writeFileSync(filePath, newData);
        console.log('Файл обновлен синхронно: ' + filePath);
    },

    deleteFileContentSync: function(filePath) {
        fs.writeFileSync(filePath, '');
        console.log('Содержимое файла удалено синхронно: ' + filePath);
    },

    cleanFileSync: function(filePath) {
        let content = fs.readFileSync(filePath, 'utf8');
        content = content.replace(/\d/g, '');
        content = content.toLowerCase();
        fs.writeFileSync(filePath, content);
        console.log('Файл очищен синхронно: ' + filePath);
    },

    copyFileSync: function(sourcePath, targetPath) {
        const content = fs.readFileSync(sourcePath, 'utf8');
        fs.writeFileSync(targetPath, content);
        console.log('Файл скопирован синхронно: ' + sourcePath + ' -> ' + targetPath);
    },

    createDirectorySync: function(dirPath) {
        if (!fs.existsSync(dirPath)) {
            fs.mkdirSync(dirPath, { recursive: true });
            console.log('Директория создана синхронно: ' + dirPath);
        }
    },

    deleteDirectorySync: function(dirPath) {
        if (fs.existsSync(dirPath)) {
            fs.rmSync(dirPath, { recursive: true });
            console.log('Директория удалена синхронно: ' + dirPath);
        }
    },

    writeFileAsync: function(filePath, data) {
        return new Promise((resolve, reject) => {
            fs.writeFile(filePath, data, (err) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Файл записан асинхронно: ' + filePath);
                    resolve();
                }
            });
        });
    },

    readFileAsync: function(filePath) {
        return new Promise((resolve, reject) => {
            fs.readFile(filePath, 'utf8', (err, data) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Файл прочитан асинхронно: ' + filePath);
                    resolve(data);
                }
            });
        });
    },

    updateFileAsync: function(filePath, newData) {
        return new Promise((resolve, reject) => {
            fs.writeFile(filePath, newData, (err) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Файл обновлен асинхронно: ' + filePath);
                    resolve();
                }
            });
        });
    },

    deleteFileContentAsync: function(filePath) {
        return new Promise((resolve, reject) => {
            fs.writeFile(filePath, '', (err) => {
                if (err) {
                    reject(err);
                } else {
                    console.log('Содержимое файла удалено асинхронно: ' + filePath);
                    resolve();
                }
            });
        });
    },

    cleanFileAsync: function(filePath) {
        return new Promise((resolve, reject) => {
            fs.readFile(filePath, 'utf8', (err, content) => {
                if (err) {
                    reject(err);
                    return;
                }
                
                content = content.replace(/\d/g, '');
                content = content.toLowerCase();
                
                fs.writeFile(filePath, content, (err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('Файл очищен асинхронно: ' + filePath);
                        resolve();
                    }
                });
            });
        });
    },

    copyFileAsync: function(sourcePath, targetPath) {
        return new Promise((resolve, reject) => {
            fs.readFile(sourcePath, 'utf8', (err, content) => {
                if (err) {
                    reject(err);
                    return;
                }
                
                fs.writeFile(targetPath, content, (err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('Файл скопирован асинхронно: ' + sourcePath + ' -> ' + targetPath);
                        resolve();
                    }
                });
            });
        });
    },

    createDirectoryAsync: function(dirPath) {
        return new Promise((resolve, reject) => {
            if (!fs.existsSync(dirPath)) {
                fs.mkdir(dirPath, { recursive: true }, (err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('Директория создана асинхронно: ' + dirPath);
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    },

    deleteDirectoryAsync: function(dirPath) {
        return new Promise((resolve, reject) => {
            if (fs.existsSync(dirPath)) {
                fs.rm(dirPath, { recursive: true }, (err) => {
                    if (err) {
                        reject(err);
                    } else {
                        console.log('Директория удалена асинхронно: ' + dirPath);
                        resolve();
                    }
                });
            } else {
                resolve();
            }
        });
    },

    getAllFilePathsSync: function(startPath = '.') {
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

    cleanProjectSync: function(startPath = '.') {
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
        console.log('Проект очищен синхронно');
    }
};

module.exports = fileSystem;