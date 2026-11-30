import { describe, it, expect } from 'vitest'
import { contador } from './contador.js'

describe('contador', () => {
  var primerClick = contador(0, 1)   // primer click, sin mejoras
  var conMejora = contador(10, 4)    // click con la mejora de +3 (1 + 3)
  var dosMejoras = contador(100, 24) // click con las dos mejoras (1 + 3 + 20)

  it(`primer click sin mejoras, da ${primerClick}`, () => {
    expect(primerClick).toBe(1)
  })
  it(`con 10 cookies y la mejora de +3, da ${conMejora}`, () => {
    expect(conMejora).toBe(14)
  })
  it(`con 100 cookies y las dos mejoras, da ${dosMejoras}`, () => {
    expect(dosMejoras).toBe(124)
  })
  it(`tres clicks seguidos van sumando`, () => {
    var cookies = contador(0, 1)
    cookies = contador(cookies, 1)
    cookies = contador(cookies, 1)
    expect(cookies).toBe(3)
  })
})
