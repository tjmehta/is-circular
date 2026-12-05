// Type-checked by `npm run test:types` (tsc --noEmit); never executed.
import isCircular = require('../..')

const circular: { self?: object } = {}
circular.self = circular

const result: boolean = isCircular(circular)
isCircular({ a: 1 })
isCircular([1, 2, 3])
isCircular(function () {})

// @ts-expect-error primitives throw a TypeError at runtime
isCircular(2)
// @ts-expect-error primitives throw a TypeError at runtime
isCircular('string')
// @ts-expect-error null throws a TypeError at runtime
isCircular(null)
// @ts-expect-error obj is required
isCircular()
// @ts-expect-error the result is a boolean
const wrong: string = isCircular({})

export { result, wrong }
