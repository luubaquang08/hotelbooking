const ADMIN = require('../../services/ADMIN');
const CRUD = require('../../services/CRUD');
import { nanoid } from 'nanoid';

class AdminBookingController {
  //hiển thị danh sách phiếu đặt phòng trong khoảng thời gian từ dayStart đến dayEnd nếu có tham số lọc
  async BookingList(req, res) {
    let since, arrive;
    if (req.query.dayStart && req.query.dayEnd) {
      try {
        since = new Date(req.query.dayStart);
        arrive = new Date(req.query.dayEnd);
        since = since.toISOString().split('T')[0];
        arrive.setDate(arrive.getDate() + 1);
        arrive = arrive.toISOString().split('T')[0];
      } catch (error) {
        return res.send('Lọc không hợp lệ');
      }
    } else {
      since = new Date();
      since = since.toISOString().split('T')[0];
      arrive = new Date();
      arrive.setDate(arrive.getDate() + 2);
      arrive = arrive.toISOString().split('T')[0];
    }

    let data = await ADMIN.getAllBookingList(since, arrive);

    res.render('admin/booking-list.ejs', { data });
  }

  //xử lý API lọc phiếu đặt phòng. Nó nhận dữ liệu checkin và checkout từ body yêu cầu và tìm danh sách phiếu đặt phòng trong khoảng thời gian này
  async FindBookingList(req, res) {
    let checkin = req.body.data.checkin,
      checkout = req.body.data.checkout;
    let since = new Date(checkin);
    since = since.toISOString().split('T')[0];
    let arrive = new Date(checkout);
    arrive.setDate(arrive.getDate() + 1);
    arrive = arrive.toISOString().split('T')[0];
    let data = await ADMIN.getAllBookingList(since, arrive);

    res.send(data);
  }

  //hiển thị giao diện thanh toán cho một phiếu đặt phòng
  async Payment(req, res) {
    let bookingID = req.params.bookingID;
    let data = await ADMIN.getBookingByBookingID(bookingID);
    if (data.status != 'đã nhận phòng')
      return res.send('Hành động không hợp lệ');
    return res.render('admin/payment.ejs', { data });
  }

  //xử lý việc hủy một phiếu đặt phòng
  async Cancel(req, res) {
    let bookingID = req.params.bookingID;
    let data = await ADMIN.getBookingByBookingID(bookingID);
    if (data.status != 'đã đặt') return res.send('Hành động không hợp lệ');
    else {
      let checkout = await ADMIN.UpdateBooking(bookingID, 'hủy');
      return res.redirect(req.get('referer'));
    }
  }

  //xử lý việc hoàn tất việc nhận phòng của khách
  async Checkout(req, res) {
    let bookingID = req.params.bookingID;
    let data = await ADMIN.getBookingByBookingID(bookingID);
    if (data.status != 'đã đặt') return res.send('Hành động không hợp lệ');
    // res.send(data);
    else {
      let checkout = await ADMIN.UpdateBooking(bookingID, 'đã nhận phòng');
      return res.redirect(req.get('referer'));
    }
  }
  //xử lý việc thanh toán và trả phòng cho một phiếu đặt phòng
  async HandlePayment(req, res) {
    let bookingID = req.body.data.bookingID.trim();
    let data = await ADMIN.getBookingByBookingID(bookingID);
    if (data.status != 'đã nhận phòng')
      return res.send({
        message: 'Failed',
      });
    let createBill = await ADMIN.CreateBill(data);
    if (createBill.message == 'success') {
      let updateBooking = await ADMIN.UpdateBooking(
        bookingID,
        'đã trả phòng và thanh toán'
      );
      let ud = await ADMIN.UpdateAllRoom();
      if (ud)
        console.log('Phiếu đặt phòng: trạng thái phòng vừa được cập nhật');
      let AutoCancelBooking = await ADMIN.AutoCancelBooking();
      createBill.bookingID = bookingID;
      return res.send(createBill);
    }
    return res.send({
      createBill,
    });
  }

  // hiển thị chi tiết thông tin của một phiếu đặt phòng cụ thể
  async Detail(req, res) {
    let bookingID = req.params.bookingID;

    let data = await ADMIN.getBookingByBookingID(bookingID);
    
    return res.render('admin/detail-booking.ejs', { data });
  }

  //hiển thị thông tin chi tiết hóa đơn từ một phiếu đặt phòng
  async DetailBillFromBookingID(req, res) {
    let bookingID = req.params.bookingID;
    let check = await ADMIN.getBookingByBookingID(bookingID);
    if (check.status != 'đã trả phòng và thanh toán')
      return res.send('Hành động không hợp lệ');
    let data = await ADMIN.getBillByBookingID(bookingID);
    let billID = data.billID;
    res.redirect(`/admin/bill/detail/${billID}`);
  }

  //đặt phòng tại quầy
  async Booking(req, res) {
    res.render('admin/booking.ejs');
  }

  //danh sách phòng
  async RoomList(req, res) {
    let data = await CRUD.getAllRoomType();
    res.render('admin/room-list.ejs', { data });
  }

  //trang đặt phòng
  async RoomListBooing(req, res) {
    let typeID = req.params.typeID;
    let data = await CRUD.getRoomTypeById(typeID);
    if (!data) {
      return res.json({ message: 'Phòng không hợp lệ' });
    } else {
      return res.render('admin/roomlist-booking.ejs', { data });
    }
  }

  //kiểm tra tình trạng phòng trong một khoảng thời gian nhất định
  async CheckRoom(req, res) {
    //input
    let checkin = req.body.checkin;
    let checkout = req.body.checkout;
    let typeID = req.body.typeID;
    let amount = parseInt(req.body.amount);
    let listRoom = await CRUD.getRoomTypeById(typeID);

    //output
    let dataRes = {};

    // Kiểm tra xem loại phòng có tồn tại hay không
    if (listRoom.length == 0)
      return res.send((dataRes.message = 'Data Invalid'));
     // Kiểm tra nếu thiếu thông tin checkin, checkout, hoặc typeID
    if (!checkin || !checkout || !typeID)
      return res.send((dataRes.message = 'Data Invalid'));

    // Danh sách phòng trống
    let listDataRoom = listRoom.roomData,
      dem = 0,
      listRoomIDReady = [];
    //đếm xem có bao nhiêu phòng còn trống
    listDataRoom.forEach((room) => {
      if (room.status == 'trống') {
        listRoomIDReady.push(room.roomID);
        dem++;
      }
    });
    // Nếu số lượng phòng trống đủ so với yêu cầu, trả về thông tin phòng trống
    if (dem >= amount) {
      dataRes.message = 'Available';
      dataRes.roomReady = listRoomIDReady;
      return res.send(dataRes);
    }

    // Kiểm tra các phòng đã đặt trong khoảng thời gian checkin và checkout
    let bookedRoom = await CRUD.getBookedRoomFromBooking(typeID, checkin);
    let flag = false;
    // Kiểm tra xem các phòng đã được đặt có trùng với thời gian yêu cầu không
    bookedRoom.forEach((room) => {
      let listDateBooking = room.bookingData;
      for (let i = 0; i < listDateBooking.length; i++) {
        if (
          checkin == listDateBooking[i].checkin ||
          checkin == listDateBooking[i].checkout ||
          checkout == listDateBooking[i].checkin ||
          checkout == listDateBooking[i].checkout
        ) {
          flag = false;
          break;
        } else flag = true;
      }
      if (flag) {
        listRoomIDReady.push(room.roomID);
        dem++;
      }
    });

    // Nếu sau khi kiểm tra, số phòng trống đủ, trả về thông tin phòng trống
    if (dem >= amount) {
      dataRes.message = 'Available';
      dataRes.roomReady = listRoomIDReady;
    } else {
      // Nếu không đủ, trả về thông tin phòng không có sẵn
      dataRes.message = 'Unavailable';
      dataRes.roomReady = null;
    }
    return res.send(dataRes);
  }

  //xử lý việc đặt phòng cho khách
  async BookingRoom(req, res) {
    let roomReady = req.body.listRoom;
    let amount = parseInt(req.body.amount);
    let total = req.body.totalMoney;
    var id = nanoid(10); //id được tạo ngẫu nhiên
    let username = `Đặt trực tiếp ${id}`;
    //create user
    let customer = await CRUD.CreateUserCustomer(username);
    if (!customer) return res.send('Không tạo được tài khoản khách hàng');

    //tạo thông tin chi tiết khách hàng
    let info = await CRUD.CreateInfoCustomer(
      username,
      req.body.fullName,
      req.body.email,
      req.body.phone
    );
    if (!info) res.send('Không tạo được thông tin khách hàng');
    //Lặp qua số lượng phòng và tạo phiếu đặt phòng
    for (let i = 0; i < amount; i++) {
      let booking = await CRUD.CreateBooking(
        roomReady[i],
        'đã đặt',
        req.body.checkin,
        req.body.checkout,
        username,
        'Không có',
        '0',
        total
      );
      if (booking == 'Create Fail') res.send('Fail');

      let udr = await CRUD.UpdateStatusRoomByID(roomReady[i], 'đã đặt');
    }
    return res.send('Success');
  }
}
module.exports = new AdminBookingController();
