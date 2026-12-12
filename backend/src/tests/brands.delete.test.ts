import { describe, it, expect, vi, beforeAll, afterAll, beforeEach } from "vitest"
import express from "express"
import type { Server } from "node:http"
import type { AddressInfo } from "node:net"

const findByPk = vi.hoisted(() => vi.fn())
const destroy = vi.hoisted(() => vi.fn())
const role = vi.hoisted(() => ({ value: "admin" as string | null }))

vi.mock("../models/index.ts", () => ({ Brand: { findByPk } }))
vi.mock("../middlewares/auth.ts", () => ({
  isAuthMiddleware: (req: any, res: any, next: any) => {
    if (role.value === null) return res.status(401).json({ message: "Forbidden" })
    req.user = { role: role.value }
    next()
  },
}))

import { BrandRoutes } from "../routes/brands.routes.ts"

let server: Server
let url: string

beforeAll(async () => {
  const app = express()
  app.use(express.json())
  app.use("/api/v1/brands", BrandRoutes.router)
  await new Promise<void>((resolve) => { server = app.listen(0, resolve) })
  url = `http://localhost:${(server.address() as AddressInfo).port}/api/v1/brands`
})

afterAll(() => { server.close() })

beforeEach(() => {
  role.value = "admin"
  destroy.mockReset()
  findByPk.mockReset()
  findByPk.mockImplementation(async (id: number) => (id === 1 ? { destroy } : null))
})

const del = (id: string) => fetch(`${url}/${id}`, { method: "DELETE" })

describe("DELETE /api/v1/brands/:id", () => {
  it("admin borra una marca existente y recibe 200", async () => {
    const res = await del("1")
    expect(res.status).toBe(200)
    expect(destroy).toHaveBeenCalledOnce()
  })

  it("devuelve 404 si la marca no existe", async () => {
    expect((await del("99")).status).toBe(404)
    expect(destroy).not.toHaveBeenCalled()
  })

  it("devuelve 400 si el id es invalido", async () => {
    expect((await del("abc")).status).toBe(400)
    expect(findByPk).not.toHaveBeenCalled()
  })

  it("devuelve 401 sin token", async () => {
    role.value = null
    expect((await del("1")).status).toBe(401)
    expect(destroy).not.toHaveBeenCalled()
  })

  it("devuelve 403 si el usuario no es admin", async () => {
    role.value = "customer"
    expect((await del("1")).status).toBe(403)
    expect(destroy).not.toHaveBeenCalled()
  })
})
