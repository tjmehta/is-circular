// Type-checked by `npm run test:types` (tsc --noEmit); never executed.
import isCircular from '../../index.js'

const result: boolean = isCircular({ a: 1 })

// @ts-expect-error primitives throw a TypeError at runtime
isCircular(2)

export { result }
