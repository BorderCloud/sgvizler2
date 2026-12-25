# How participate to SGVIZLER2 ?

Please. Read this document before to participate.

## Fork the project in github

You can fork the project and debug or add a new chart in this project. At the end, you can send a pull request to merge
your code in this project.

## Update libs

 ```
yarn upgrade-interactive --latest
 ```

## Create a new chart

The class Table is a example of "chart".

When you create a new class of chart, you have to add it in :
* the namespace file
* the class sgvizler.Select
* Check it, if your chart exists and works via the SPARQL editor of tutorial.

Finally, you can create a new tutorial in the folder tutorial(duplicate the example of class Table) and change the file
tutorials.json.

## Create a new namespace

The project simulate the concept of namespace because there are again problems in typescript.

if you want create a new namespace, you can create a new folder with the same name and in the root add a file where you
export your new classes. See example :  file sgvizler.ts and sgvizler/namespace.ts

NB : need to precise in the classes their namespace with the tag jsdoc @memberof sgvizler.visualization

To check namespace :
 ```
 yarn docs:all
 ```

## Docs

* build only the docs

Command :
```
yarn docs:html
```

Read this docs before your first commit : [![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-yellow.svg)](https://conventionalcommits.org)

## Lib dynamic

### Add a new lib

In scripts/sync-lib.mjs for example with bootstrap-select :
```
const mappings = [
...
    {
        pkg: "bootstrap-select",
        from: "node_modules/bootstrap-select",
        to: "lib/bootstrap-select",
    },
];
```
Download the last version of the lib
```
yarn add -D bootstrap-select
```
Install the lib
```
yarn prebuild:refreshlib
```

## Tests and development

Command Development :
```
yarn dev:httpd

# Build all
yarn clean
yarn docs:all
```

You can see the result here : http://localhost:8000

## Tests 

Command :
```
yarn test:e2e
```

The test suite is in the file : tests/e2e/specs/tutorials.spec.mjs


## Make a new release

Commands :
```
yarn clean
yarn docs:all

#increment version in package.json
yarn changelog
# clean changelog.md

git tag -a v1.8.0 -m v1.8.0
git push --tags

# Avoid problems in yarn/npm publish
yarn pack
# check the package before to publish
# yarn publish sgvizler2-v1.8.0.tgz  --new-version 1.8.0
yarn publish sgvizler2-vVERSION.tgz  --new-version VERSION
# npm unpublish sgvizler2@1.8.0

yarn docs:publish
```

## Remove (before the first release and )

npm unpublish sgvizler@0.0.XXX

## Deprecate

npm deprecate my-thing@"< 0.2.3" "critical bug fixed in v0.2.3"

