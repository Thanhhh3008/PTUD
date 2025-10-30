const pool = require('../config/db');

// 🧭 Lấy danh sách thông báo
exports.getAllThongBao = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM thongbao ORDER BY MaThongbao DESC');
    res.render('admin/thongbao', { 
      title: 'Quản lý thông báo',  
      thongbaos: rows 
    });
  } catch (err) {
    res.status(500).send('Lỗi khi lấy danh sách thông báo: ' + err.message);
  }
};

// ➕ Thêm thông báo mới
exports.addThongBao = async (req, res) => {
  const { TieuDe, NoiDung, DoiTuong } = req.body;
  try {
    await pool.query(
      'INSERT INTO thongbao (TieuDe, NoiDung, DoiTuong) VALUES (?, ?, ?)',
      [TieuDe, NoiDung, DoiTuong]
    );
    res.redirect('/admin/thongbao');
  } catch (err) {
    res.status(500).send('Lỗi khi thêm thông báo: ' + err.message);
  }
};

// 📝 Sửa thông báo
exports.editThongBao = async (req, res) => {
  const { id } = req.params;
  const { TieuDe, NoiDung, DoiTuong } = req.body;
  try {
    await pool.query(
      'UPDATE thongbao SET TieuDe=?, NoiDung=?, DoiTuong=? WHERE MaThongbao=?',
      [TieuDe, NoiDung, DoiTuong, id]
    );
    res.redirect('/admin/thongbao');
  } catch (err) {
    res.status(500).send('Lỗi khi sửa thông báo: ' + err.message);
  }
};

// ❌ Xóa thông báo
exports.deleteThongBao = async (req, res) => {
  const { id } = req.params;
  try {
    await pool.query('DELETE FROM thongbao WHERE MaThongBao=?', [id]);
    res.redirect('/admin/thongbao');
  } catch (err) {
    res.status(500).send('Lỗi khi xóa thông báo: ' + err.message);
  }
};
