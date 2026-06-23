// //BT1
// const phepChia = (a, b) => {
//     try {
//         if (b === 0) {
//             throw new Error("Không thể chia cho 0");
//         }
//         if (typeof a !== "number" || typeof b !== "number") {
//             throw new Error("Vui lòng nhập vào các chữ số");
//         }
//         return a / b;
//     } catch (error) {
//         console.error(error.message);
//     }
// };
// console.log(phepChia(10, 0));

// //BT2
// const rutTien = (soTienCanRut) => {
//     let soTienTrongTaiKhoan = 500000;
//     try {
//         if (soTienCanRut <= 0) {
//             throw new Error("Số tiền cần rút phải lớn hơn 0");
//         }
//         if (soTienCanRut > soTienTrongTaiKhoan) {
//             throw new Error("Tài khoản không đủ số dư");
//         }
//         soTienTrongTaiKhoan = soTienTrongTaiKhoan - soTienCanRut;
//         console.log(`Rút tiền thành công: ${soTienTrongTaiKhoan} VNĐ. Xin nhận tiền ở khe cắm.`);
//     } catch (error) {
//         console.error(error.message);
//     }
// };
// console.log(rutTien(350000));

//BT3
const goiTongDai = (phimBam) => {
    try {
        if (typeof phimBam !== "number") {
            throw new Error("Vui lòng chỉ nhập phím số, không nhập chữ!");
        }
        switch (phimBam) {
            case 1:
                return "Đang kết nối đến phòng Chăm sóc khách hàng..."; break;
            case 2:
                return "Đang kết nối đến phòng Kỹ thuật..."; break;
            case 3:
                return "Đang kết nối đến phòng Kinh doanh..."; break;
            default:
                return "Phím bấm không hợp lệ. Cuộc gọi tự động kết thúc!"; 
        }
    } catch (error) {
        return `Tít...tít... ${error.message}`;
    }
};
console.log(goiTongDai(1));
console.log(goiTongDai(2));
console.log(goiTongDai(3));
console.log(goiTongDai("1"));
console.log(goiTongDai(4));