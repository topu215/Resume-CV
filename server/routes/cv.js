const express = require('express');
const protect = require('../middleware/authMiddleware');
const {
  getMyCVs,
  getCVById,
  createCV,
  updateCV,
  deleteCV,
} = require('../controllers/cvController');

const router = express.Router();

router.use(protect);

router.get('/', getMyCVs);
router.get('/:id', getCVById);
router.post('/', createCV);
router.put('/:id', updateCV);
router.delete('/:id', deleteCV);

module.exports = router;