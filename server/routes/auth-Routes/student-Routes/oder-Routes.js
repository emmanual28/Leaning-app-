const express = require('express')
const {createOder,capturePaymentandFinalizeOder} = require('../../../controllers/auth-controllers/studentcontroller/odercontroller')
const router  = express.Router()
router.post('/create',createOder)
router.post('/capture',capturePaymentandFinalizeOder)

module.exports = router;
