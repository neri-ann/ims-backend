/**
 * @swagger
 * /api/v1/admin/buses:
 *   get:
 *     summary: Get all buses
 *     tags: [Bus]
 *     responses:
 *       200:
 *         description: List of buses
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bus'
 *
 * /api/v1/admin/buses/{id}:
 *   get:
 *     summary: Get a bus by ID
 *     tags: [Bus]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Numeric ID of the bus
 *     responses:
 *       200:
 *         description: Bus found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bus'
 *       404:
 *         description: Bus not found
 *
 * components:
 *   schemas:
 *     Bus:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         status:
 *           type: string
 */
// src/controllers/bus.controller.ts
import { Request, Response } from 'express';
import * as busService from '../services/bus.service';


export const getAllBuses = async (_req: Request, res: Response) => {
  try {
    const buses = await busService.getAllBuses();
    res.json(buses);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
};


export const getBusById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (isNaN(id) || !Number.isFinite(id)) {
      res.status(400).json({ error: 'Invalid bus id' });
      return;
    }
    const bus = await busService.getBusById(id);
    if (!bus) {
      res.status(404).json({ error: 'Bus not found' });
      return;
    }
    res.json(bus);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
};
