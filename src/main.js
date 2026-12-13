const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 900, minWidth: 1080, minHeight: 680,
    backgroundColor: '#101216',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile(path.join(__dirname, 'index.html'));
}
app.whenReady().then(() => {
  ipcMain.handle('project:save', async (_e, data) => {
    const r = await dialog.showSaveDialog({defaultPath:'Untitled.orbit.json', filters:[{name:'ORBIT Project',extensions:['json']}]});
    if (r.canceled || !r.filePath) return {canceled:true};
    await fs.writeFile(r.filePath, JSON.stringify(data,null,2),'utf8');
    return {canceled:false};
  });
  ipcMain.handle('project:open', async () => {
    const r = await dialog.showOpenDialog({properties:['openFile'],filters:[{name:'ORBIT Project',extensions:['json']}]});
    if (r.canceled || !r.filePaths.length) return {canceled:true};
    return {canceled:false,data:JSON.parse(await fs.readFile(r.filePaths[0],'utf8'))};
  });
  createWindow();
  app.on('activate',()=>{if(BrowserWindow.getAllWindows().length===0)createWindow();});
});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit();});