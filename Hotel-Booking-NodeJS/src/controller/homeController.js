const { response } = require('express');
const e = require('express');

// Service dùng để xử lý các CRUD cơ bản ở database
const CRUD = require('../services/CRUD');
// Service dùng để xử lý thông tin user
const USER = require('../services/USER');
const jwt = require('jsonwebtoken');

class HomeController {
  async data(req, res) {
    res.render('client/home.ejs', { layout: false }); //không sử dụng layout mặc định
  }
  async Location(req, res) {
    res.render('client/location.ejs', { layout: false }); //không sử dụng layout mặc định
  }
  async Hotel(req, res) {
    res.render('client/hotel.ejs', { layout: false }); //không sử dụng layout mặc định
  }
  // trang chủ
  async Home(req, res) {
    let token = req.cookies.token; //kiểm tra xem có token nào trong cookie không
    let data;
    try {
      var decoded = jwt.verify(token, 'ok'); //giải mã token đã được mã hóa và kiểm tra tính hợp lệ của nó (với secret là 'ok')
      if (decoded) { //nếu có token
        let username = decoded.userName; //lấy username
        let info = await login.getInfoUser(username);  //truy vấn thông tin chi tiết người dùng từ cơ sở dữ liệu thông qua login.getInfoUser(username)
        data = { login: true, info: { name: info.fullName } }; //gửi dữ liệu login: true cùng với tên người dùng (fullName)
      }
    } catch (err) {
      data = { login: false };
    }
    res.render('client/home.ejs', { data: data, layout: false });
  }
}
module.exports = new HomeController();
