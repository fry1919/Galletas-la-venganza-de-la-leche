import { describe, it, expect } from 'vitest'
import { mejoramor } from './mejorador2.js'

// mejoramor(cookies, cookies por click, precio, mejora)
// devuelve [cookies que quedan, cookies por click]
describe('mejoramor', () => {
  var deSobra = mejoramor(50, 1, 20, 3)
  var justoEncima = mejoramor(21, 1, 20, 3)
  var segundaCompra = mejoramor(45, 4, 20, 3)
  var justo = mejoramor(20, 1, 20, 3)
  var noLlega = mejoramor(19, 1, 20, 3)
  var otroPrecio = mejoramor(100, 1, 70, 20)

  it(`con 50 cookies compra, da ${deSobra}`, () => {
    expect(deSobra).toEqual([30, 4])   // toEqual porque devuelve un array
  })
  it(`con 21 cookies compra, da ${justoEncima}`, () => {
    expect(justoEncima).toEqual([1, 4])
  })
  it(`si ya tenia la mejora la suma otra vez, da ${segundaCompra}`, () => {
    expect(segundaCompra).toEqual([25, 7])
  })
  it(`con 20 cookies justas tiene que poder comprar, da ${justo}`, () => {
    expect(justo).toEqual([0, 4])
  })
  it(`con 19 cookies no compra y se queda igual, da ${noLlega}`, () => {
    expect(noLlega).toEqual([19, 1])   // App.jsx necesita siempre un array
  })
  it(`si la mejora cuesta 70 tiene que restar 70, da ${otroPrecio}`, () => {
    expect(otroPrecio).toEqual([30, 21])
  })
})
