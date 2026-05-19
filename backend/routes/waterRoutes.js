const express = require('express');
const router = express.Router();
const {
    importDataset,
    getRegions,
    getByRegion,
    getOne,
    createOne,
    updateOne,
    deleteOne,
} = require('../controllers/waterController');

// POST /api/water/import — bulk import CSV
router.post('/import', (req, res, next) => {
    console.log('Import request received');
    next();
}, importDataset);

// GET /api/water/regions — list all distinct regions
router.get('/regions', getRegions);

// POST /api/water — create a single data point
router.post('/', createOne);

// GET /api/water/:region — all years for a region
router.get('/:region', getByRegion);

// GET /api/water/:region/:year — single data point
router.get('/:region/:year', getOne);

// PUT /api/water/:region/:year — update
router.put('/:region/:year', updateOne);

// DELETE /api/water/:region/:year — delete
router.delete('/:region/:year', deleteOne);

module.exports = router;
