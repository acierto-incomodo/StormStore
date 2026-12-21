const { execFile } = require("child_process");

function runPowerShell(command) {
    return new Promise((resolve, reject) => {
        execFile(
            "powershell.exe",
            ["-NoProfile", "-NonInteractive", "-Command", command],
            (error, stdout, stderr) => {
                if (error) return reject(stderr || error.message);
                resolve(stdout.trim());
            }
        );
    });
}

async function addExclusion(folderPath) {
    const path = folderPath.replace(/'/g, "''");

    await runPowerShell(
        `Add-MpPreference -ExclusionPath '${path}'`
    );

    return true;
}

async function removeExclusion(folderPath) {
    const path = folderPath.replace(/'/g, "''");

    await runPowerShell(
        `Remove-MpPreference -ExclusionPath '${path}'`
    );

    return true;
}

async function isExcluded(folderPath) {
    const path = folderPath.replace(/'/g, "''");

    const result = await runPowerShell(
        `(Get-MpPreference).ExclusionPath -contains '${path}'`
    );

    return result.toLowerCase() === "true";
}

async function getExclusions() {
    const result = await runPowerShell(
        "(Get-MpPreference).ExclusionPath -join \"`n\""
    );

    return result ? result.split("\n") : [];
}

module.exports = {
    addExclusion,
    removeExclusion,
    isExcluded,
    getExclusions
};