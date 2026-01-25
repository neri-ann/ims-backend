/**
 * @swagger
 * /api/v1/admin/disposals/bus:
 *   get:
 *     summary: List all bus disposals
 *     tags: [Disposal]
 *     responses:
 *       200:
 *         description: List of bus disposals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Disposal'
 *
 * /api/v1/admin/disposals/stock:
 *   get:
 *     summary: List all stock disposals
 *     tags: [Disposal]
 *     responses:
 *       200:
 *         description: List of stock disposals
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Disposal'
 *
 * /api/v1/admin/disposals/{id}:
 *   get:
 *     summary: Get disposal by ID
 *     tags: [Disposal]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Disposal ID
 *     responses:
 *       200:
 *         description: Disposal found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Disposal'
 *       404:
 *         description: Not found
 *
 * components:
 *   schemas:
 *     Disposal:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         bus_id:
 *           type: integer
 *         stock_id:
 *           type: integer
 *         batch_id:
 *           type: integer
 *         disposal_date:
 *           type: string
 *           format: date-time
 *         reason:
 *           type: string
 *         bus:
 *           type: object
 *         stock:
 *           type: object
 *         batch:
 *           type: object
 */

import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// List BUS disposals (disposal.bus_id is not NULL)
async function listBusDisposals(_req: Request, res: Response) {
  try {
    const disposals = await prisma.disposal.findMany({
      where: { bus_id: { not: null } },
      include: {
        bus: true,
        batch: true,
        stock: true,
      },
      orderBy: { disposal_date: 'desc' },
    });
    res.json(disposals);
    return;
  } catch (err) {
    const error = err instanceof Error ? err : new Error('Unknown error');
    res.status(500).json({ error: error.message });
    return;
  }
}

// List Stock disposals (disposal.stock_id and batch_id are not NULL)
async function listStockDisposals(_req: Request, res: Response) {
  try {
    const disposals = await prisma.disposal.findMany({
      where: {
        stock_id: { not: null },
        batch_id: { not: null },
      },
      include: {
        stock: true,
        batch: true,
        bus: true,
      },
      orderBy: { disposal_date: 'desc' },
    });
    res.json(disposals);
    return;
  } catch (err) {
    const error = err instanceof Error ? err : new Error('Unknown error');
    res.status(500).json({ error: error.message });
    return;
  }
}

// Get disposal by id (joined)
async function getDisposalById(req: Request, res: Response) {
  try {
    const { id } = req.params;
    const disposal = await prisma.disposal.findUnique({
      where: { id: Number(id) },
      include: {
        bus: true,
        batch: true,
        stock: true,
      },
    });
    if (!disposal) {
      res.status(404).json({ error: 'Not found' });
      return;
    }
    res.json(disposal);
    return;
  } catch (err) {
    const error = err instanceof Error ? err : new Error('Unknown error');
    res.status(500).json({ error: error.message });
    return;
  }
}

export { listBusDisposals, listStockDisposals, getDisposalById };
