const ADMIN = require('../../services/ADMIN'); /// gọi các hàm xử lý nghiệp vụ liên quan đến admin

class AdminHomeController {
  // trang chủ
  async Bill(req, res) {
    let since, arrive;
    if (req.query.dayStart && req.query.dayEnd) {  // Nếu có tham số lọc ngày
      try {
        since = new Date(req.query.dayStart);
        arrive = new Date(req.query.dayEnd);
        since = since.toISOString().split('T')[0]; //chuyển thành định dạng chuỗi ngày
        arrive.setDate(arrive.getDate() + 1);
        arrive = arrive.toISOString().split('T')[0];
      } catch (error) {
        return res.send('Lọc không hợp lệ');
      }
    } else { 
      since = new Date(); //ngày hiện tại
      since = since.toISOString().split('T')[0];
      arrive = new Date();
      arrive.setDate(arrive.getDate() + 2); //sau 2 ngày
      arrive = arrive.toISOString().split('T')[0];
    }

    let data = await ADMIN.getAllBillList(since, arrive);
    res.render('admin/bill.ejs', { data });
  }
  async Detail(req, res) {
    let billID = req.params.billID; //Lấy ID của hóa đơn từ tham số URL
    let dataBill = await ADMIN.getBillByBillID(billID); //Truy vấn cơ sở dữ liệu để lấy thông tin hóa đơn và voucher liên quan
    let voucherName = dataBill.voucher_id;
    let dataVoucher = await ADMIN.GetVoucherByVoucherName(voucherName);
    dataBill = JSON.parse(JSON.stringify(dataBill));  //Chuyển các đối tượng dữ liệu của Sequelize thành đối tượng thuần
    dataVoucher = JSON.parse(JSON.stringify(dataVoucher)); 
    var data = Object.assign(dataBill, dataVoucher);//Kết hợp dữ liệu hóa đơn và voucher
    return res.render('admin/detail-bill.ejs', { data });
  }
}
module.exports = new AdminHomeController();
