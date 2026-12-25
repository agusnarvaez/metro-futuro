import { expect, test } from "vitest"
import fs from "fs"
import path from "path"
import { formatAddress } from "./utils/textFunctions"

const files = (dir) => fs.readdirSync(dir,{withFileTypes:true}).flatMap(f=>
    f.isDirectory() ? files(path.join(dir,f.name)) : path.join(dir,f.name))

//* Metro Futuro ya no es cliente: la demo no le manda visitas ni mensajes
test("ningún enlace lleva al sitio, al login ni al WhatsApp de Metro Futuro", () => {
    const bad = files(__dirname).filter(f=>f.endsWith(".jsx")).filter(f=>
        /(href|to|route)=\{?["'`][^"'`]*(metro-futuro\.com|whatsapp\.com|wa\.me)/.test(fs.readFileSync(f,"utf8")))
    expect(bad).toEqual([])
})

test("la dirección omite las partes que faltan", () => {
    expect(formatAddress({street:"", city:"Sevilla ", country:"España"})).toBe("Sevilla, España")
    expect(formatAddress({})).toBe("")
})
