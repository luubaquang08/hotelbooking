const ADMIN = require('../../services/ADMIN');


class AdminHomeController {
  // trang chủ
  async Home(req, res) {
    let data = await ADMIN.AutoCancelBooking();
    if (data) console.log('ADMIN: các phòng quá hạn đã được hủy');
    let statistical = await ADMIN.Statistical();
    res.render('admin/home.ejs', { data: statistical });
  }
  async DataHome(req, res) {
    let data = await ADMIN.DataHome();
    res.send(data);
  }
}
module.exports = new AdminHomeController();
