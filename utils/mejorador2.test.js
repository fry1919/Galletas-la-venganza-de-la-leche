import { describe, it, expect } from 'vitest'
import { mejoramor } from './mejorador2.js'

// mejoramor(cookies, cookies por click, precio, mejora)
// devuelve [cookies que quedan, cookies por click]
describe('mejoramor', () => {
  var deSobra = mejoramor(50, 1, 20, 3)
  var justoEncima = mejoramor(21, 1, 20, 3)
  var segundaCompra = mejoramor(45, 4, 20, 3)

  it(`con 50 cookies compra, da ${deSobra}`, () => {
    expect(deSobra).toEqual([20, 4])   // toEqual porque devuelve un array
  })
  it(`con 21 cookies compra, da ${justoEncima}`, () => {
    expect(justoEncima).toEqual([3, 4])
  })
  it(`si ya tenia la mejora la suma otra vez, da ${segundaCompra}`, () => {
    expect(segundaCompra).toEqual([25, 7])
  })
})
