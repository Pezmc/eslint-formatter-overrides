# eslint-formatter-overrides

> [ESLint](https://eslint.org) formatter that outputs rule overrides to disable any file with an existing failure. 

## TL;DR

This formatter outputs a set of ESLint overrides that disable each rule for each file that it fails.

This is useful when increasing lint requirements for an existing code base, or when introducing eslint for the first time.

## Best Practices

- Add your new ESLint rules to, or set up ESLint in, an existing project
- Run this plugin to generate a set of overrides so all lint checks pass
- Add those overrides to your eslint config
- Over time, aim to remove all overrides from the eslint file

## How to use

### Install

If you're using `yarn` just run

```shell
yarn add -D eslint-formatter-overrides
```

otherwise with `npm` run

```shell
npm i eslint-formatter-overrides
```

### Run

When you run ESLint just specify `eslint-formatter-overrides` as the formatter:

```shell
eslint -f overrides [file|dir|glob]*
```

Requires ESLint 9 or 10 with a flat config (`eslint.config.js`). For ESLint 8 or `.eslintrc` configs, use version 0.x of this formatter.

See https://eslint.org/docs/latest/use/command-line-interface#-f---format

### Overriding Rules

The formatter will output an array of config objects, like the following:

```json
[
    {
        "rules": {
            "comma-spacing": "off"
        },
        "files": [
            "failing-file.js"
        ]
    }
]
```

Add these to the end of the array in your [eslint config file](https://eslint.org/docs/latest/use/configure/configuration-files), after your own rules so they take precedence:

```js
export default [
    // ...your existing config
    {
        rules: {
            "comma-spacing": "off"
        },
        files: [
            "failing-file.js"
        ]
    }
]
```

Now, all rule failures in your eslint project are disabled on a per file basis.

### Remove

The formatters work is now done, so you can uninstall it:


If you're using `yarn` just run

```shell
yarn remove eslint-formatter-overrides
```

otherwise with `npm` run

```shell
npm remove eslint-formatter-overrides
```

