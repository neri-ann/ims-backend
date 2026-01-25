/**
 * @swagger
 * /api/v1/admin/supplier-items:
 *   get:
 *     summary: List supplier-item relations
 *     tags: [SupplierItem]
 *     parameters:
 *       - in: query
 *         name: item_id
 *         schema:
 *           type: string
 *         description: Filter by item ID
 *       - in: query
 *         name: supplier_id
 *         schema:
 *           type: integer
 *         description: Filter by supplier ID
 *     responses:
 *       200:
 *         description: List of supplier-item relations
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/SupplierItem'
 *   post:
 *     summary: Create a supplier-item relation
 *     tags: [SupplierItem]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SupplierItemInput'
 *     responses:
 *       201:
 *         description: Supplier-item created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SupplierItem'
 *   patch:
 *     summary: Update a supplier-item relation
 *     tags: [SupplierItem]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SupplierItemPatch'
 *     responses:
 *       200:
 *         description: Supplier-item updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SupplierItem'
 *   delete:
 *     summary: Delete a supplier-item relation
 *     tags: [SupplierItem]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SupplierItemDelete'
 *     responses:
 *       200:
 *         description: Supplier-item deleted
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *
 * /api/v1/admin/supplier-items/{supplierCode}/{itemCode}:
 *   get:
 *     summary: Get supplier-item by supplier and item code
 *     tags: [SupplierItem]
 *     parameters:
 *       - in: path
 *         name: supplierCode
 *         schema:
 *           type: string
 *         required: true
 *         description: Supplier code
 *       - in: path
 *         name: itemCode
 *         schema:
 *           type: string
 *         required: true
 *         description: Item code
 *     responses:
 *       200:
 *         description: Supplier-item found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/SupplierItem'
 *       404:
 *         description: Not found
 *
 * /api/v1/admin/supplier-items/relation:
 *   post:
 *     summary: Create supplier-item relation (from purchase request)
 *     tags: [SupplierItem]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SupplierItemRelationInput'
 *     responses:
 *       201:
 *         description: Relation created
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 data:
 *                   $ref: '#/components/schemas/SupplierItem'
 *
 * components:
 *   schemas:
 *     SupplierItem:
 *       type: object
 *       properties:
 *         supplier_id:
 *           type: integer
 *         item_id:
 *           type: integer
 *         supplier_unit_id:
 *           type: integer
 *         conversion_amount:
 *           type: number
 *         unit_price:
 *           type: number
 *         description:
 *           type: string
 *         is_recorded:
 *           type: boolean
 *     SupplierItemInput:
 *       type: object
 *       required:
 *         - supplier_id
 *         - item_id
 *         - unit_price
 *       properties:
 *         supplier_id:
 *           type: integer
 *         item_id:
 *           type: integer
 *         unit_price:
 *           type: number
 *         description:
 *           type: string
 *     SupplierItemPatch:
 *       type: object
 *       required:
 *         - supplier_id
 *         - item_id
 *       properties:
 *         supplier_id:
 *           type: integer
 *         item_id:
 *           type: integer
 *         unit_price:
 *           type: number
 *         description:
 *           type: string
 *     SupplierItemDelete:
 *       type: object
 *       required:
 *         - supplier_id
 *         - item_id
 *       properties:
 *         supplier_id:
 *           type: integer
 *         item_id:
 *           type: integer
 *     SupplierItemRelationInput:
 *       type: object
 *       required:
 *         - supplierCode
 *         - itemCode
 *         - unitPrice
 *       properties:
 *         supplierCode:
 *           type: string
 *         itemCode:
 *           type: string
 *         unitPrice:
 *           type: number
 *         supplierUnitId:
 *           type: integer
 *         conversionAmount:
 *           type: number
 *         description:
 *           type: string
 *         createdBy:
 *           type: string
 */
import { Request, Response, NextFunction } from 'express';
import { supplierItemService } from '../services/supplierItem.service';
import { logger } from '../config/logger';

export class SupplierItemController {
  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const item_id = req.query.item_id as string | undefined;
      const supplier_id = req.query.supplier_id ? Number(req.query.supplier_id) : undefined;
      const result = await supplierItemService.list({ item_id, supplier_id });
      // Return shape expected by frontend: { data: [...] }
      res.json(result);
    } catch (error) {
      logger.error('[SupplierItemController] Error listing:', error);
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const body = req.body;
      const created = await supplierItemService.create(body);
      // service already returns the 'out' shape expected by frontend
      res.status(201).json(created);
    } catch (error) {
      logger.error('[SupplierItemController] Error creating supplier-item:', error);
      next(error);
    }
  }

  async patch(req: Request, res: Response, next: NextFunction) {
    try {
      const supplierId = Number(req.body.supplier_id ?? req.body.supplierId ?? req.body.id);
      const itemId = Number(req.body.item_id ?? req.body.itemId);
      if (Number.isNaN(supplierId) || Number.isNaN(itemId)) {
        res.status(400).json({ error: 'Invalid ids' });
        return;
      }

      const updated = await supplierItemService.patch(supplierId, itemId, req.body);
      // Return shape matching frontend: { data: updated, date_updated, updated_at }
      res.json(updated);
      return;
    } catch (error) {
      logger.error('[SupplierItemController] Error patching supplier-item:', error);
      next(error);
    }
  }

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      const supplierId = Number(req.body.supplier_id ?? req.body.supplierId ?? req.body.id);
      const itemId = Number(req.body.item_id ?? req.body.itemId);
      if (Number.isNaN(supplierId) || Number.isNaN(itemId)) {
        res.status(400).json({ error: 'Invalid ids' });
        return;
      }
      const result = await supplierItemService.remove(supplierId, itemId);
      res.json(result);
      return;
    } catch (error) {
      logger.error('[SupplierItemController] Error deleting supplier-item:', error);
      next(error);
    }
  }

  /**
   * Get supplier_item by supplier_code and item_code
   * GET /api/v1/admin/supplier-items/:supplierCode/:itemCode
   */
  async getBySupplierAndItemCodes(req: Request, res: Response, next: NextFunction) {
    try {
      const { supplierCode, itemCode } = req.params;
      
      if (!supplierCode || !itemCode) {
        res.status(400).json({ error: 'Supplier code and item code are required' });
        return;
      }

      const result = await supplierItemService.getBySupplierAndItemCodes(supplierCode, itemCode);
      res.json(result);
    } catch (error) {
      logger.error('[SupplierItemController] Error fetching supplier-item by codes:', error);
      next(error);
    }
  }

  /**
   * Create supplier-item relation (from purchase request)
   * POST /api/v1/admin/supplier-items/relation
   */
  async createRelation(req: Request, res: Response, next: NextFunction) {
    try {
      const { supplierCode, itemCode, unitPrice, supplierUnitId, conversionAmount, description, createdBy } = req.body;

      if (!supplierCode || !itemCode || unitPrice === undefined) {
        res.status(400).json({ error: 'Supplier code, item code, and unit price are required' });
        return;
      }

      const result = await supplierItemService.createSupplierItemRelation({
        supplierCode,
        itemCode,
        unitPrice,
        supplierUnitId,
        conversionAmount,
        description,
        createdBy: createdBy || 'purchase-request',
      });

      res.status(201).json({
        success: true,
        data: {
          supplier_id: result.supplier_id,
          item_id: result.item_id,
          supplier_unit_id: result.supplier_unit_id,
          conversion_amount: result.conversion_amount,
          unit_price: result.unit_price,
          description: result.description,
          is_recorded: result.is_recorded,
        },
      });
      return;
    } catch (error) {
      logger.error('[SupplierItemController] Error creating supplier-item relation:', error);
      next(error);
    }
  }
}

export const supplierItemController = new SupplierItemController();
