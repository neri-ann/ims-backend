/**
 * @swagger
 * /api/v1/admin/bus-operation:
 *   get:
 *     summary: Get active buses for operation
 *     tags: [BusOperation]
 *     responses:
 *       200:
 *         description: List of active buses for operation
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/BusOperationBus'
 *
 * components:
 *   schemas:
 *     BusOperationBus:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         license_plate:
 *           type: string
 *         body_number:
 *           type: string
 *         type:
 *           type: string
 *         capacity:
 *           type: integer
 */
// src/controllers/busOperation.controller.ts
import { Request, Response } from 'express';
import * as busService from '../services/bus.service';

export const getActiveBusesForOperation = async (_req: Request, res: Response) => {
  try {
    const buses = await busService.getActiveBusesForOperation();
    const mapped = buses.map(bus => ({
      id: bus.id,
      license_plate: bus.plate_number,
      body_number: bus.body_number,
      type: bus.bus_type,
      capacity: bus.seat_capacity,
    }));
    res.json(mapped);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Internal server error';
    res.status(500).json({ error: message });
  }
};
