// Service dùng để xử lý các CRUD cơ bản ở database
const CRUD = require('../services/CRUD');
// Service dùng để xử lý thông tin user
const USER = require('../services/USER');
const jwt = require('jsonwebtoken');


//nhận một tham số lỗi từ URL và hiển thị lại lỗi đó ra trình duyệt
class ErrorController {
  async Err(req, res) {
    let err = req.params['err'];
    res.send(err);
  }
}
module.exports = new ErrorController();
