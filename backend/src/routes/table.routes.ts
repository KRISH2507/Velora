import { Router } from 'express';
import {
  getAllTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable
} from '../controllers/table.controller';
import { requireAuth, requireManager } from '../middleware/auth';

const router = Router();

router.use(requireAuth, requireManager);

router.route('/')
  .get(getAllTables)
  .post(createTable);

router.route('/:id')
  .get(getTableById)
  .patch(updateTable)
  .delete(deleteTable);

export default router;