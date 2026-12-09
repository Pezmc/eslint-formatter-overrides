/**
 * Formats eslint output as flat config objects that turn off each failing rule
 * for the files it fails in, e.g.:
 *
 * [
 *    {
 *        "rules": {
 *            "comma-dangle": "off"
 *        },
 *        "files": [
 *            "failing-file.js"
 *        ]
 *    },
 *    {
 *        "rules": {
 *            "comma-spacing": "off"
 *        },
 *        "files": [
 *            "another-failing-file.js"
 *        ]
 *    }
 * ]
 *
 * @param {*} messagesByFile 
 * @param {*} context 
 * @returns 
 */

module.exports = function (messagesByFile, context) {
    const filesByMessage = messagesByFile.reduce((map, file) => {
        const filePath = file.filePath

        for (const message of file.messages) {
            const messageId = message.ruleId
            // Parse errors and unused disable directives have no rule to turn off
            if (!messageId) {
                continue
            }

            if (!map.has(messageId)) {
                map.set(messageId, new Set())
            }

            map.get(messageId).add(filePath)
        }

        return map
    }, new Map())

    const rules = Array.from(filesByMessage)
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([messageId, files]) => {
            return {
                rules: {
                    [messageId]: 'off'
                },
                files: Array.from(files)
                    .sort()
                    .map((file) => file.replace(new RegExp(`${context.cwd}/?`), ''))
            }
        })

    console.log(`There were ${rules.length} rule failures in ${filesByMessage.size} files.\n`)
    
    console.log("Add the following config objects to the end of the array in your eslint.config.js to disable each rule failure:")

    return JSON.stringify(rules, null, 4)
}
