import { Router } from 'express';
import {
  getAllTables,
  getTableById,
  createTable,
  updateTable,
  deleteTable
} from '../controllers/table.controller';

const router = Router();

router.route('/')
  .get(getAllTables)
  .post(createTable);

router.route('/:id')
  .get(getTableById)
  .patch(updateTable)
  .delete(deleteTable);

export default router;