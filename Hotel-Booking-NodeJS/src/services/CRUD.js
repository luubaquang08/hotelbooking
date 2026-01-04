const db = require('../models/index');
import { nanoid } from 'nanoid';
const { Op } = require('sequelize');

class CRUD {
  //lấy tất cả loại phòng
  getAllRoomType() {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Type.findAll({
          attributes: { exclude: ['RoomRoomID'] },
          // attributes: ['url'],
          include: [
            {
              model: db.Image,
              as: 'imgData',
              attributes: ['url'],
              plain: true,
            },
          ],

          raw: false, //gộp lại k tách ra
          nest: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //lấy 1 loại phòng theo typeID
  getRoomTypeById(typeID) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Type.findByPk(typeID, {
          attributes: { exclude: ['RoomRoomID'] },
          include: [
            {
              model: db.Room,
              as: 'roomData',
              where: {
                status: {
                  [Op.ne]: ['đang dọn'],
                },
              },
              attributes: ['roomID', 'status'],
              plain: true,
            },
            {
              model: db.Image,
              as: 'imgData',
              attributes: ['url'],
              plain: true,
            },
          ],

          raw: false, //gộp lại k tách ra
          nest: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Tìm loại phòng phù hợp theo số lượng người lớn và trẻ em
  FindRoom(adult, children) {
    return new Promise(async (resolve, reject) => {
      try {
        if (adult == 4) children = 2;
        let data = await db.Type.findAll({
          attributes: { exclude: ['RoomRoomID'] },
          where: { adult: adult, children: children },
          include: [
            {
              model: db.Room,
              as: 'roomData',
              attributes: ['roomID', 'status'],
              plain: true,
            },
            {
              model: db.Image,
              as: 'imgData',
              attributes: ['url'],
              plain: true,
            },
          ],
          raw: false, //gộp lại k tách ra
          nest: true,
        });
        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Lấy danh sách phòng đã được đặt trong tương lai của một loại phòng nhất định
  getBookedRoomFromBooking(typeID, dayStart) {
    return new Promise(async (resolve, reject) => {
      let d = new Date().setHours(0, 0, 0, 0);
      try {
        let data = await db.Room.findAll({
          attributes: ['roomID'],
          where: {
            status: 'đã đặt',
            typeID: typeID,
          },
          include: [
            {
              model: db.Booking,
              where: {
                status: {
                  [Op.ne]: ['đang dọn'],
                },
              },
              as: 'bookingData',
              where: {
                [Op.or]: [
                  { checkin: { [Op.gte]: d } },
                  { checkout: { [Op.gte]: d } },
                ],
              },
              attributes: ['checkin', 'checkout'],
              plain: true,
            },
          ],
          raw: false, //gộp lại k tách ra
          nest: true,
        });

        resolve(data);
      } catch (error) {
        reject(error);
      }
    });
  }

  //Kiểm tra tính hợp lệ của mã giảm giá.
  CheckVoucherValid(voucherName) {
    return new Promise(async (resolve, reject) => {
      try {
        let data = await db.Voucher.findOne({
          attributes: ['discount', 'voucher_id'],
          where: { name: voucherName, status: 'active' },
          raw: true,
        });
        if (data) resolve({ message: 'voucher valid', data });
        else resolve({ message: 'voucher invalid' });
      } catch (error) {
        reject(error);
      }
    });
  }

  //Tạo một bản ghi đặt phòng mới
  CreateBooking(
    roomID,
    status,
    checkin,
    checkout,
    username,
    voucher_id,
    discount,
    total
  ) {
    return new Promise(async (resolve, reject) => {
      try {
        var id = nanoid(10);  //id được tạo ngẫu nhiên
        await db.Booking.create({
          bookingID: id,
          roomID,
          status,
          checkin,
          checkout,
          username,
          voucher_id,
          discount,
          total,
        });
        resolve('Success');
      } catch (error) {
        console.error('Error creating booking:', error);
        reject('Create Fail');
      }
    });
  }

  //Tạo một tài khoản người dùng mới với vai trò là "customer"
  CreateUserCustomer(username) {
    return new Promise(async (resolve, reject) => {
      try {
        await db.User.create({
          username,
          password: '12345',
          role: 'customer',
        });
        resolve(true);
      } catch (error) {
        reject(false);
      }
    });
  }
  //Tạo thông tin cá nhân cho khách hàng mới
  CreateInfoCustomer(username, fullName, email, phone) {
    return new Promise(async (resolve, reject) => {
      try {
        var id = nanoid(10); //id tạo ngẫu nhiên
        await db.Customer.create({
          customerID: id,
          username,
          fullName,
          email,
          phone,
        });
        resolve(true);
      } catch (error) {
        reject(false);
      }
    });
  }

  //Cập nhật trạng thái cho một phòng cụ thể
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
}

module.exports = new CRUD(); //xuất ra một đối tượng duy nhất của class CRUD để dùng ở nơi khác