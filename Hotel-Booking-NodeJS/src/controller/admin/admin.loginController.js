const { response } = require('express');
const e = require('express');
const ADMIN = require('../../services/ADMIN');
const USER = require('../../services/USER');
const jwt = require('jsonwebtoken');
const fs = require('fs');
const privateKey = fs.readFileSync('./key/pkcs8.key');
const publicKey = fs.readFileSync('./key/publickey.crt');

class AdminLoginController {
  // Xử lý khi người quản trị (Admin) truy cập trang login
  async Login(req, res) {
    let token = req.cookies.tokenAdmin;
    if (token) { //nếu có token
      try {
        //Dùng JWT để giải mã token bằng khóa công khai (publicKey)
        let deccoded = jwt.verify(token, publicKey, { algorithm: 'RS256' });

        //kiểm tra xem có preUrlAdmin trong cookie không
        let preUrlAdmin = req.cookies.preUrlAdmin;
        if (preUrlAdmin) {
          try {
            let url = jwt.verify(preUrlAdmin, 'preUrlAdmin'); //Giải mã URL lưu trong cookie và chuyển hướng (redirect) đến URL đó
            res.redirect(url);
          } catch (error) {
            return res.send('URL Failed');
          }
          return;
        } else return res.redirect('/admin');
      } catch {
        //token da bi thay doi || het han
        console.log('Token invalid');
        res.clearCookie('preUrl');
        res.clearCookie('token');
        return res.render('admin/login.ejs', { layout: false });
      }
    } else return res.render('admin/login.ejs', { layout: false });
  }
  //Xử lý quá trình đăng nhập của Admin
  async HandleLogin(req, res) {
    let username = req.body.username; //Nhận username từ form đăng nhập
    let password = req.body.password; //Nhận password từ form đăng nhập

    // // kiểm tra username và password
    let result = await USER.CheckAccountAdmin(username, password);
    let response;

    if (result.message == 'success') {
      //Tạo token JWT mới với thông tin của người dùng và ký nó bằng khóa riêng (privateKey)
      let token = jwt.sign(result, privateKey, { algorithm: 'RS256' });
      //lưu token vào cookie
      res.cookie('tokenAdmin', token, {
        expires: new Date(Date.now() + 900000), //thời gian lưu 15p
      });
      response = { message: 'success' };
    }

    if (
      result.message == 'wrong username' ||
      result.message == 'wrong password' ||
      result.message == 'Account Invalid'
    )
      response = result;

    return res.send(response);
  }
  // Middleware kiểm tra đăng nhập cho các route cần bảo vệ
  async CheckLogin(req, res, next) {
    let token = req.cookies.tokenAdmin; //Kiểm tra xem có tokenAdmin trong cookie không
    if (token) {
      try {
        let deccoded = jwt.verify(token, publicKey, { algorithm: 'RS256' }); //Giải mã token bằng khóa công khai (publicKey)
        return next();
      } catch (err) {
        console.log('token da bi thay doi');
        return res.redirect('/admin/login');
      }
    } else {
      //Lưu URL hiện tại vào cookie (preUrlAdmin) để sau khi đăng nhập thành công có thể quay lại trang trước đó
      let preUrlAdmin = jwt.sign(req.originalUrl, 'preUrlAdmin');
      res.cookie('preUrlAdmin', preUrlAdmin, {
        expires: new Date(Date.now() + 90000000000),
      });

      return res.redirect('/admin/login');
    }
  }

  //Xử lý đăng xuất
  async Logout(req, res) {
    res.clearCookie('preUrlAdmin');
    res.clearCookie('tokenAdmin');
    res.redirect('/admin');
  }
}
module.exports = new AdminLoginController();
