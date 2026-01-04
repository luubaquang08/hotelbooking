const db = require('../models/index');
import { nanoid } from 'nanoid';
const { Op } = require('sequelize');

class ADMIN {
  //Lấy danh sách booking
  getAllBookingList(checkin, checkout) {
    return new Promise(async (resolve, reject) => {
      // console.log(checkin);
      // console.log(checkout);
      try {
        let data = await db.Booking.findAll({
          where: {
            checkin: {
              [Op.gte]: checkin,
            },
            checkout: {
              [Op.lt]: checkout,
            },
          },
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.User,
              as: 'userData',
              plain: true,
              include: [
                {
                  model: db.Customer,
                  as: 'info',
                  plain: true,
                },
              ],
            },
            {
              model: db.Room,
              as: 'bookingData',
              plain: true,
              include: [{ model: db.Type, as: 'roomData', plain: true }],
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  // Lấy danh sách hóa đơn
  getAllBillList(checkin, checkout) {
    return new Promise(async (resolve, reject) => {
      // console.log(checkin);
      // console.log(checkout);
      try {
        let data = await db.Bill.findAll({
          where: {
            checkin: {
              [Op.gte]: checkin, //giá trị checkin truyền vào
            },
            checkout: {
              [Op.lt]: checkout, //giá trị checkout truyền vào
            },
          },
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.Customer,
              as: 'customerData',
              plain: true,
            },
            {
              model: db.Room,
              as: 'billData',
              plain: true,
              include: [{ model: db.Type, as: 'roomData', plain: true }],
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Lấy thông tin hóa đơn của một booking cụ thể dựa trên bookingID
  getBillByBookingID(bookingID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Bill.findOne({
          where: { bookingID },
          raw: false, //gộp lại k tách ra
          nest: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy thông tin hóa đơn cụ thể dựa trên billID
  getBillByBillID(billID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Bill.findByPk(billID, {
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.Customer,
              as: 'customerData',
              plain: true,
            },
            {
              model: db.Room,
              as: 'billData',
              plain: true,
              include: [{ model: db.Type, as: 'roomData', plain: true }],
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy thông tin booking (đặt phòng) theo bookingID
  getBookingByBookingID(bookingID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Booking.findByPk(bookingID, {
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.User,
              as: 'userData',
              plain: true,
              include: [
                {
                  model: db.Customer,
                  as: 'info',
                  plain: true,
                },
              ],
            },
            {
              model: db.Room,
              as: 'bookingData',
              plain: true,
              include: [{ model: db.Type, as: 'roomData', plain: true }],
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Cập nhật trạng thái của một phòng cụ thể
  UpdateStatusRoomByID(roomID, status) {
    return new Promise(async (resolve, reject) => {
      try {
        await db.Room.update(
          { status },
          {
            where: {
              roomID,
            },
          }
        );
        resolve(true);
      } catch (error) {
        reject(false);
      }
    });
  }

  //Cập nhật trạng thái của tất cả các phòng dựa trên tình trạng booking
  UpdateAllRoom() {
    return new Promise(async (resolve, reject) => {
      try {
        let dataPayment = await db.Booking.findAll({
          where: {
            [Op.or]: [
              { status: 'hủy' },
              { status: 'đã trả phòng và thanh toán' },
            ],
          },
          raw: false, //gộp lại k tách ra
          nest: true,
        });
        let listRoomID = [];
        dataPayment.forEach((item) => listRoomID.push(item.roomID));

        listRoomID.forEach(async (item) => {
          let dt = await db.Booking.findAll({
            where: {
              roomID: item,
              [Op.or]: [{ status: 'đã đặt' }, { status: 'đã nhận phòng' }],
            },
            raw: false, //gộp lại k tách ra
            nest: true,
          });
          if (dt.length == 0) {
            let updateStatus = await this.UpdateStatusRoomByID(item, 'trống');
            resolve(updateStatus);
          }
          resolve(true);
        });
      } catch (error) {
        reject(false);
      }
    });
  }

  //Kiểm tra nếu một phòng không có booking nào, cập nhật trạng thái của phòng đó thành "trống"
  UpdateRoomReady(roomID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Booking.findAll({
          where: {
            roomID,
            [Op.or]: [{ status: 'đã đặt' }, { status: 'đã nhận phòng' }],
          },
          raw: false, //gộp lại k tách ra
          nest: true,
        });
        if (data.length == 0) {
          let updateStatus = await this.UpdateStatusRoomByID(roomID, 'trống');
          resolve(updateStatus);
        }
        resolve(true);
      } catch (error) {
        reject(false);
      }
    });
  }

  //Cập nhật trạng thái của một booking cụ thể
  UpdateBooking(bookingID, stt) {
    return new Promise(async (resolve, reject) => {
      try {
        await db.Booking.update(
          { status: stt },
          {
            where: {
              bookingID,
            },
          }
        );
        resolve(true);
      } catch (error) {
        reject(false);
      }
    });
  }

  //Tự động hủy các booking đã đặt mà chưa check-in và đã quá ngày check-in. Sau khi hủy, phòng sẽ được đánh dấu là "trống"
  AutoCancelBooking() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Booking.findAll({
          raw: true, //không gộp lại
          nest: true,
        });

        let now = new Date();
        now.setHours(0, 0, 0, 0);
        data.forEach(async (item) => {
          let checkin = new Date(item.checkin);
          if (checkin < now && item.status == 'đã đặt') {
            let updateBooking = await this.UpdateBooking(item.bookingID, 'hủy');
            // console.log(updateBooking);
            let updateRoom = await this.UpdateRoomReady(item.roomID);
            // console.log(updateRoom);
          }
        });
        resolve(true);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Tạo một hóa đơn mới cho một booking cụ thể với các thông tin như bookingID, customerID, roomID, tổng tiền, và phương thức thanh toán
  CreateBill(data) {
    return new Promise(async (resolve, reject) => {
      try {
        var id = nanoid(10);
        await db.Bill.create({
          billID: id,
          bookingID: data.bookingID,
          customerID: data.userData.info.customerID,
          roomID: data.roomID,
          voucher_id: data.voucher_id,
          checkin: data.checkin,
          checkout: data.checkout,
          totalMoney: data.total,
          payment: 'trực tiếp',
        });
        resolve({ message: 'success' });
      } catch (error) {
        reject(error);
      }
    });
  }

  //Lấy thông tin của một voucher dựa trên tên voucher
  GetVoucherByVoucherName(name) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Voucher.findOne({
          where: { name },
          raw: false, //gộp lại k tách ra
          plain: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Trả về thống kê về số lượng phòng, người dùng, booking và hóa đơn trong hệ thống
  Statistical() {
    return new Promise(async (resolve, reject) => {
      try {
        let countRoom = await db.Room.findAll(); //trả về bản ghi
        let countUser = await db.User.findAll();
        let countBooking = await db.Booking.findAll();
        let countBill = await db.Bill.findAll();

        resolve({
          countRoom: countRoom.length, // đếm
          countUser: countUser.length,
          countBooking: countBooking.length,
          countBill: countBill.length,
        });
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy dữ liệu về tất cả các bill và booking hiện có trong hệ thống
  DataHome() {
    return new Promise(async (resolve, reject) => {
      try {
        let dataBill = await db.Bill.findAll();
        let dataBooking = await db.Booking.findAll();

        resolve({ dataBill, dataBooking });
      } catch (error) {
        reject(error);
      }
    });
  }

  //Lấy danh sách tất cả các phòng trong khách sạn, bao gồm thông tin về loại phòng và hình ảnh
  GetAllRoom() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Room.findAll({
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.Type,
              as: 'roomData',
              plain: true,
              include: [
                {
                  model: db.Image,
                  as: 'imgData',
                  plain: true,
                },
              ],
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy danh sách tất cả các loại phòng trong khách sạn, bao gồm thông tin về hình ảnh
  GetAllRoomType() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Type.findAll({
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.Image,
              as: 'imgData',
              plain: true,
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy thông tin chi tiết về một loại phòng cụ thể theo typeID, bao gồm hình ảnh
  GetAllRoomTypeByTypeID(typeID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Type.findByPk(typeID, {
          raw: false, //gộp lại k tách ra
          nest: true,
          include: [
            {
              model: db.Image,
              as: 'imgData',
              plain: true,
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Lấy thông tin chi tiết của một phòng cụ thể theo roomID
  GetRoomByRoomID(roomID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Room.findByPk(roomID, {
          raw: false, //gộp lại k tách ra
          nest: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Tạo một phòng mới với thông tin loại phòng và tầng của nó. Trạng thái mặc định của phòng là "trống"
  CreateRoom(typeID, floor) {
    return new Promise(async (resolve, reject) => {
      try {
        var roomID = nanoid(10);
        let data = await db.Room.create({
          roomID,
          typeID,
          floor: parseInt(floor),
          status: 'trống',
        });
        resolve('succes');
      } catch (error) {
        reject('fail');
      }
    });
  }
  //Cập nhật thông tin của một phòng, bao gồm tầng và loại phòng
  async UpdateRoom(roomID, floor, typeID) {
    await db.Room.update(
      { floor, typeID },
      {
        where: {
          roomID,
        },
      }
    );
  }
  //Cập nhật thông tin của một loại phòng, bao gồm tên loại phòng, giá, số người lớn, trẻ em, loại giường, mô tả và hướng phòng
  async UpdateRoomType(
    typeID,
    nameType,
    price,
    adult,
    children,
    bed,
    description,
    view
  ) {
    await db.Type.update(
      {
        nameType,
        price,
        adult: parseInt(adult),
        children: parseInt(children),
        bed,
        description,
        view,
      },
      {
        where: {
          typeID,
        },
      }
    );
  }
  //Lấy danh sách tất cả các loại phòng trong hệ thống
  GetAllType() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Type.findAll();
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Lấy danh sách tất cả các admin trong hệ thống
  GetAllAdmin() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Admin.findAll();
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Kiểm tra tính hợp lệ của một tài khoản admin dựa trên username
  CheckUserValid(username) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.User.findAll({
          where: { username, role: 'admin' },
        });
        // if (data.length > 0) resolve(false);
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Tạo một tài khoản admin mới với username và password
  CreateAccountAdmin(username, password) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.User.create({
          username,
          password,
          role: 'admin',
        });
        resolve('Success');
      } catch (error) {
        reject('Fail');
      }
    });
  }
  //Tạo thông tin cho một admin mới với các thông tin như họ tên, email, số điện thoại và giới tính
  CreateInfoAdmin(username, fullName, email, phone, gender) {
    return new Promise(async (resolve, reject) => {
      try {
        var adminID = nanoid(10);
        let data = await db.Admin.create({
          adminID,
          username,
          fullName,
          email,
          phone,
          gender,
        });
        resolve('Success');
      } catch (error) {
        reject('Fail');
      }
    });
  }
  //Lấy thông tin chi tiết của một admin dựa trên adminID
  getAdminById(adminID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Admin.findByPk(adminID, {
          raw: false, //gộp lại k tách ra
          plain: true,
          include: [
            {
              model: db.User,
              as: 'acc',
              raw: false, //gộp lại k tách ra
              plain: true,
            },
          ],
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }
  //Cập nhật thông tin của một admin, bao gồm tên người dùng, mật khẩu, họ tên, email, số điện thoại và giới tính.
  async UpdateAdmin(
    adminID,
    username,
    fullName,
    email,
    password,
    phone,
    gender
  ) {
    await db.Admin.update(
      { fullName, email, phone, gender },
      {
        where: {
          adminID,
        },
      }
    );
    await db.User.update(
      { password },
      {
        where: {
          username,
        },
      }
    );
  }
}

module.exports = new ADMIN();
