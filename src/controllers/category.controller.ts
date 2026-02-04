/**
 * @swagger
 * /api/v1/admin/categories:
 *   get:
 *     summary: List all categories
 *     tags: [Category]
 *     responses:
 *       200:
 *         description: List of categories
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Category'
 *   post:
 *     summary: Create a new category
 *     tags: [Category]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
 *     responses:
 *       201:
 *         description: Category created
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *
 * /api/v1/admin/categories/{id}:
 *   get:
 *     summary: Get category by ID
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Category ID
 *     responses:
 *       200:
 *         description: Category found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *       400:
 *         description: Invalid id
 *   put:
 *     summary: Update a category
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Category ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CategoryInput'
 *     responses:
 *       200:
 *         description: Category updated
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Category'
 *   delete:
 *     summary: Delete a category
 *     tags: [Category]
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: integer
 *         required: true
 *         description: Category ID
 *     responses:
 *       204:
 *         description: Category deleted
 *
 * components:
 *   schemas:
 *     Category:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *         category_name:
 *           type: string
 *         description:
 *           type: string
 *     CategoryInput:
 *       type: object
 *       required:
 *         - category_name
 *       properties:
 *         category_name:
 *           type: string
 *         description:
 *           type: string
 */
import { Request, Response, NextFunction } from 'express';
import { categoryService } from '../services/category.service';
import type { CategoryCreateData, CategoryUpdateData } from '../services/category.service';
import { logger } from '../config/logger';
import { AuthRequest } from '../middleware/auth';

export class CategoryController {
  async list(_req: Request, res: Response, next: NextFunction) {
    try {
      const result = await categoryService.list();
      res.json(result);
    } catch (error) {
      logger.error('[CategoryController] Error listing categories:', error);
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
      const c = await categoryService.getById(id);
      res.json({ data: c });
    } catch (error) {
      logger.error('[CategoryController] Error fetching category:', error);
      next(error);
    }
  }

  async create(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const data: CategoryCreateData = {
        category_name: req.body.categoryName || req.body.category_name,
        description: req.body.categoryDescription || req.body.description,
      };

      const userId = req.user?.sub || 'system';
      const category = await categoryService.create(data, userId);

      // Map to frontend expected format
      const response = {
        id: category.id,
        categoryCode: category.category_code,
        categoryName: category.category_name,
        categoryDescription: category.description || '',
        date_created: category.created_at,
        date_updated: category.updated_at,
      };

      res.status(201).json(response);
    } catch (error) {
      logger.error('[CategoryController] Error creating category:', error);
      next(error);
    }
  }

  async update(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
      }

      const data: CategoryUpdateData = {
        category_name: req.body.categoryName || req.body.category_name,
        description: req.body.categoryDescription || req.body.description,
      };

      const userId = req.user?.sub || 'system';
      const category = await categoryService.update(id, data, userId);

      // Map to frontend expected format
      const response = {
        success: true,
        data: {
          id: category.id,
          categoryCode: category.category_code,
          categoryName: category.category_name,
          categoryDescription: category.description || '',
          date_created: category.created_at,
          date_updated: category.updated_at,
        },
      };

      res.json(response);
    } catch (error) {
      logger.error('[CategoryController] Error updating category:', error);
      next(error);
    }
  }

  async delete(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        res.status(400).json({ error: 'Invalid id' });
        return;
      }

      const userId = req.user?.sub || 'system';
      const result = await categoryService.delete(id, userId);

      res.json(result);
    } catch (error) {
      logger.error('[CategoryController] Error deleting category:', error);
      next(error);
    }
  }
}

export const categoryController = new CategoryController();
