# is-circular [![CI](https://github.com/tjmehta/is-circular/actions/workflows/ci.yml/badge.svg?branch=master)](https://github.com/tjmehta/is-circular/actions/workflows/ci.yml) [![npm version](https://img.shields.io/npm/v/is-circular.svg)](https://www.npmjs.com/package/is-circular) [![npm downloads](https://img.shields.io/npm/dm/is-circular.svg)](https://www.npmjs.com/package/is-circular) [![js-standard-style](https://img.shields.io/badge/code%20style-standard-brightgreen.svg?style=flat)](https://standardjs.com/)

High-performance circular reference check for objects (or arrays) w/ no dependencies

# Installation

`npm install is-circular`

# Usage

```js
var isCircular = require('is-circular')

var circularObj = {
  foo: 1,
  bar: 2
}
circularObj.qux = circularObj

isCircular(circularObj) // true

var obj = {
  foo: 1,
  bar: 2,
  qux: 3
}

isCircular(obj) // false

isCircular(2) // throws TypeError: "obj" must be an object (or inherit from it)
```

`isCircular(obj)` returns `true` if `obj` (an object, array or function) contains a circular reference anywhere in its nested properties, and `false` otherwise. It throws a `TypeError` for anything that is not an object, including `null` and objects created with `Object.create(null)`.

# TypeScript

Type definitions are included, so there is no `@types` package to install.

```ts
import isCircular = require('is-circular')
// or, with esModuleInterop or from an ES module:
import isCircular from 'is-circular'

isCircular({ a: 1 }) // boolean
```

# License
MIT
