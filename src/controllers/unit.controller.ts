/**
 * @swagger
 * /api/v1/admin/units:
 *   get:
 *     summary: List all units
 *     tags: [Unit]
 *     responses:
 *       200:
 *         description: List of units
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Unit'
 *
 * /api/v1/admin/units/{id}:
 *   get:
 *     summary: Get unit by ID
 *     tags: [Unit]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Unit ID
 *     responses:
 *       200:
 *         description: Unit found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   $ref: '#/components/schemas/Unit'
 *       400:
 *         description: Invalid id
 *
 * components:
 *   schemas:
 *     Unit:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         name:
 *           type: string
 *         description:
 *           type: string
 */
import { Request, Response, NextFunction } from 'express';
import { unitService } from '../services/unit.service';
import { logger } from '../config/logger';

export class UnitController {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const data = await unitService.list();
      res.json({
        success: true,
        data
      });
    } catch (error) {
      logger.error('[UnitController] Error listing units:', error);
      next(error);
    }
  }

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
      }
      const unit = await unitService.getById(id);
      res.json({ data: unit });
    } catch (error) {
      logger.error('[UnitController] Error fetching unit:', error);
      next(error);
    }
  }
}

export const unitController = new UnitController();
