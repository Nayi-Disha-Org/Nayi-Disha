import express from 'express';
import { getFleetDiagnostics, receiveTelemetry } from '../controllers/hardwareController.js';

const router = express.Router();

router.get('/fleet', getFleetDiagnostics);
router.post('/telemetry', receiveTelemetry);

export default router;