const { execFile } = require("child_process");

function isFolderExcluded(folderPath) {
    return new Promise((resolve, reject) => {
        const safePath = String(folderPath).replace(/'/g, "''");

        execFile(
            "powershell.exe",
            [
                "-NoProfile",
                "-NonInteractive",
                "-Command",
                `(Get-MpPreference).ExclusionPath -contains '${safePath}'`
            ],
            (error, stdout, stderr) => {
                if (error) {
                    return reject(new Error(
                        String(stderr || error.message).trim()
                    ));
                }

                resolve(stdout.trim().toLowerCase() === "true");
            }
        );
    });
}

module.exports = {
    isFolderExcluded
};
