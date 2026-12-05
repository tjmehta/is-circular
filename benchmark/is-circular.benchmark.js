// Run with `npm run benchmark`
const isCircular = require('../index')

const obj = {
  a: {
    a: { a: 1, b: 2, c: 3 },
    b: { a: 1, b: 2, c: 3 },
    c: { a: 1, b: 2, c: 3 }
  },
  b: {
    a: { a: 1, b: 2, c: 3 },
    b: { a: 1, b: 2, c: 3 },
    c: { a: 1, b: 2, c: 3 }
  },
  c: {
    a: { a: 1, b: 2, c: 3 },
    b: { a: 1, b: 2, c: 3 },
    c: { a: 1, b: 2, c: 3 }
  }
}

const iterations = 1e6

for (let i = 0; i < 1e4; i++) isCircular(obj) // warm up

const start = process.hrtime.bigint()
for (let i = 0; i < iterations; i++) isCircular(obj)
const seconds = Number(process.hrtime.bigint() - start) / 1e9

console.log(`isCircular x ${Math.round(iterations / seconds).toLocaleString()} ops/sec`)
