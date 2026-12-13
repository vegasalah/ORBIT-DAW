# ORBIT DAW — Starter Project

This is an early desktop application prototype, not yet a complete professional DAW.

## Create a Windows installer

### Automatic build (recommended)

The repository includes a GitHub Actions workflow at `.github/workflows/build-windows.yml`.
After uploading this project to a GitHub repository, open **Actions**, select **Build ORBIT DAW for Windows**, and run the workflow. Download the generated `ORBIT-DAW-Windows-Installer` artifact. It contains the Windows setup EXE.

### Build directly on Windows

Install Node.js, then double-click `BUILD_WINDOWS.bat`. It installs the project dependencies and builds the installer into the `release` folder. The installer offers a normal setup wizard and desktop shortcut.

The build uses `npm install --ignore-scripts` so npm does not block Electron's postinstall script. electron-builder downloads the matching Electron runtime as part of packaging.

## Current prototype features

- Electron desktop shell.
- Dark workstation interface with arrangement, browser, mixer and piano-roll panels.
- 16-step drum sequencer with generated percussion sounds.
- Tempo control and master output level.
- Add-track interaction.
- Basic MIDI-note visual editor.
- Save and open project files (`.json`).

## Important limitations

This is an initial interface/audio prototype, not a FL Studio replacement. It currently uses the browser Web Audio API. It does not yet include a professional low-latency native DSP engine, multitrack audio recording, VST hosting, full MIDI hardware support, advanced routing, or a complete instrument/effect library. Those require separate engineering work.

## Project structure

- `src/main.js` — Electron main process and project file dialogs.
- `src/preload.js` — secure bridge between UI and native project dialogs.
- `src/index.html` — workstation layout.
- `src/styles.css` — visual system.
- `src/renderer.js` — sequencer, synth percussion, transport and project state.
