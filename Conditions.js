// //BT3 Trợ lý gơi ý trang phục
// const goiYTrangPhuc = (mua, troiCoMua) => {
//     let trangPhuc = ''; 
//     switch (mua) {
//         case 'Xuan':
//             trangPhuc = 'Trang phục dạo phố nhẹ nhàng';
//             break;
//         case 'Ha':
//             trangPhuc = 'Áo thun, quần ngắn mát mẻ';
//             break;
//         case 'Thu':
//             trangPhuc = 'Áo khoác mỏng ấm áp';
//             break;
//         case 'Dong':
//             trangPhuc = 'Áo phao len thật dày';
//             break;
//         default:
//             trangPhuc = 'Đồ bộ thoải mái';
//     };
//     let loiKhuyen = '';
//     if (troiCoMua) {
//         loiKhuyen = ' ,nhớ mang theo ô hoặc áo mưa nhé';
//     } else {
//         loiKhuyen = ' ,thời tiết rất thích hợp để chụp ảnh';
//     };
//     return (`Gợi ý trang phục mùa ${mua}: Bạn nên mặc ${trangPhuc}${loiKhuyen}`)
// };
// console.log(goiYTrangPhuc('Xuan', true));


// // BT4 Tính giá vé
// const tinhGiaVe = (loaiVe, tuoi) => {
//     let giaVe = 0;
//     switch (loaiVe) {
//         case 'Thường':
//             giaVe = 60000;
//             console.log('Giá gốc là 60.000 VNĐ');
//             break;
//         case 'VIP':
//             giaVe = 120000;
//             console.log('Giá gốc là 120.000 VNĐ');
//             break;
//         default:
//             console.log('Loại vé không hợp lệ');
//     };
//     if (tuoi < 6) {
//         giaVe = giaVe * 0.5;
//         console.log('Giảm giá 50% giá vé gốc');
//     } else if (tuoi > 60) {
//         giaVe = giaVe * 0.7;
//         console.log('Giảm giá 30% giá vé gốc');
//     } else {
//         console.log('Không được giảm giá');
//     };
//     return (`Giá vé cho loại ${loaiVe} và ${tuoi} tuổi là: ${giaVe} VNĐ`);
// };
// console.log(tinhGiaVe('random', 5));    