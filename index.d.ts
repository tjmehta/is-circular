/**
 * Checks whether an object (or array) contains a circular reference.
 *
 * @param obj - object to check for circular references
 * @returns true if obj is circular, false if it is not
 * @throws {TypeError} if obj is not an object (or does not inherit from Object)
 */
declare function isCircular (obj: object): boolean

export = isCircular
