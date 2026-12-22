const { execFile } = require("child_process");

function escapePowerShellString(value) {
    return String(value).replace(/'/g, "''");
}

function runPowerShell(command) {
    return new Promise((resolve, reject) => {
        execFile(
            "powershell.exe",
            ["-NoProfile", "-NonInteractive", "-Command", command],
            (error, stdout, stderr) => {
                if (error) {
                    return reject(new Error(String(stderr || error.message).trim()));
                }

                resolve(stdout.trim());
            }
        );
    });
}

function runPowerShellAsAdmin(command) {
    return new Promise((resolve, reject) => {
        // El comando se codifica en UTF-16LE para evitar problemas de comillas
        // y caracteres especiales al pasarlo al proceso elevado.
        const encodedCommand = Buffer
            .from(command, "utf16le")
            .toString("base64");

        const launcherCommand =
            `$process = Start-Process -FilePath 'powershell.exe' ` +
            `-Verb RunAs -Wait -PassThru ` +
            `-ArgumentList '-NoProfile -NonInteractive -EncodedCommand ${encodedCommand}'; ` +
            `exit $process.ExitCode`;

        execFile(
            "powershell.exe",
            ["-NoProfile", "-NonInteractive", "-Command", launcherCommand],
            (error, stdout, stderr) => {
                if (error) {
                    // Si se cancela el cuadro UAC, Windows normalmente devuelve
                    // un error de acceso denegado. No se debe marcar como éxito.
                    return reject(new Error(
                        String(stderr || error.message).trim()
                    ));
                }

                resolve(stdout.trim());
            }
        );
    });
}

async function addExclusion(folderPath) {
    const safePath = escapePowerShellString(folderPath);

    await runPowerShellAsAdmin(
        `Add-MpPreference -ExclusionPath '${safePath}'; ` +
        `if (-not ((Get-MpPreference).ExclusionPath -contains '${safePath}')) { exit 1 }`
    );

    return true;
}

async function removeExclusion(folderPath) {
    const safePath = escapePowerShellString(folderPath);

    await runPowerShellAsAdmin(
        `Remove-MpPreference -ExclusionPath '${safePath}'`
    );

    return true;
}

async function isExcluded(folderPath) {
    const safePath = escapePowerShellString(folderPath);

    const result = await runPowerShell(
        `(Get-MpPreference).ExclusionPath -contains '${safePath}'`
    );

    return result.toLowerCase() === "true";
}

async function getExclusions() {
    const result = await runPowerShell(
        "(Get-MpPreference).ExclusionPath -join \"`n\""
    );

    return result ? result.split(/\r?\n/) : [];
}

module.exports = {
    addExclusion,
    removeExclusion,
    isExcluded,
    getExclusions
};
