import { Router } from 'express';
import { listarVendas, obterVenda } from '../controllers/vendasController.js';
import { autenticar, exigirPapel } from '../middleware/auth.js';
const router = Router();
router.get('/', autenticar, listarVendas);
router.get('/:id', autenticar, exigirPapel('admin'), obterVenda);
export default router;
