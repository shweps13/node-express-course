const express = require('express')
const router = express.Router()
const { logon, hello } = require('../controllers/main')

const auth = require('../middleware/auth')

router.route('/hello').get(auth, hello)
router.route('/logon').post(logon)

module.exports = router
