const express = require('express');
const router = express.Router();
const thongbaoController = require('../controller/thongbaoController');


router.get('/', thongbaoController.getAllThongBao);
router.post('/add', thongbaoController.addThongBao);
router.post('/edit/:id', thongbaoController.editThongBao);
router.get('/delete/:id', thongbaoController.deleteThongBao);

module.exports = router;
