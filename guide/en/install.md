## Windows x64 {#windows}

| Download | Best for | Launch |
|---|---|---|
| [Setup EXE](release:RemoteAnything-Setup-x64.exe) | A regular workstation | Run the installer, then use the Start menu |
| [Portable ZIP](release:RemoteAnything-Portable-x64.zip) | Fast startup with a self-contained folder | Extract everything and run `RemoteAnything.exe` |
| [Single EXE](release:RemoteAnything.exe) | Occasional use | Open directly. It unpacks on each launch |

Desktop shortcuts and starting at sign-in are optional. Launching a second copy under the same OS account restores the existing window.

## Linux x86_64 {#linux}

Use a machine with a graphical desktop. Run the commands for your chosen package from the download directory.

**[DEB package](release:RemoteAnything-amd64.deb)** for compatible Debian or Ubuntu desktops. Start from the application menu or run `remoteanything`.

```bash
sudo apt install ./RemoteAnything-amd64.deb
```

**[Portable archive](release:RemoteAnything-Portable-x64.tar.gz)** for a separate working folder.

```bash
tar -xzf RemoteAnything-Portable-x64.tar.gz
cd RemoteAnything
./RemoteAnything
```

**[AppImage](release:RemoteAnything-x86_64.AppImage)** requires execute permission.

```bash
chmod +x RemoteAnything-x86_64.AppImage
./RemoteAnything-x86_64.AppImage
```

The [standalone Linux binary](release:RemoteAnything-linux-x86_64) also needs execute permission. For Chinese text, install a font such as Noto Sans CJK SC.

## Remote requirements {#server}

- Basic monitoring requires Linux, SSH, Python 3 and readable `/proc` data. The terminal uses Bash.
- NVIDIA metrics require `nvidia-smi` on the server. Other tools can work without a GPU.
- File transfer requires the SFTP subsystem. Port mapping requires TCP forwarding on the SSH server.
- [Git Graph](git-graph.html) requires `git` and `python3` on the server under your SSH account. **Browse** also uses SFTP. You can enter a known path manually.
- Starting TensorBoard requires Conda on the server and TensorBoard in the selected environment. Forwarding an existing service does not start another instance.

## Verify and upgrade {#upgrade}

Download [SHA256SUMS.txt](release:SHA256SUMS.txt) from the same release. Compare the hash for the exact filename. Examples for Windows PowerShell and Linux follow.

```powershell
Get-FileHash .\RemoteAnything-Setup-x64.exe -Algorithm SHA256
```

```bash
sha256sum RemoteAnything-amd64.deb
```

Quit from the tray before upgrading. For portable builds, preserve `archive` and `logs` and extract the matching runtime and executable together. Check [data locations](settings.html#storage) before changing package type. Moving to a different computer may require entering your credentials again.

## Windows maintenance {#maintenance}

Finish transfers and quit from the tray. Reopening the installer checks your account’s installation record. Update an older build or repair the same build. Downgrades are blocked. You can also start the uninstaller. Updates preserve data and uninstall keeps it by default. Back up local edits before explicitly removing the preview cache. Portable builds remain separate.


## Mobile {#mobile}

- [Android and HarmonyOS](mobile.html#install) includes the Android debug APK, unsigned ARM64 HAP and APP, the DevEco project, checksums and installation steps.
- [iPhone and iPad](apple.html#build) includes the unsigned ARM64 IPA, simulator build and signing instructions.
