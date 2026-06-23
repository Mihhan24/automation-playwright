// //BT 1
// for (let i = 0; i < 10; i++) {
//     console.log(`2 x ${i} = ${2 * i}`)
// }

// //BT 2
// let soKeo = 6;
// let soLanAn = 0;
// while (soKeo > 0) {
//     soKeo--;
//     soLanAn++;
//     console.log(`Bạn đã ăn ${soLanAn} viên kẹo, còn lại ${soKeo} viên`);
// };
// console.log("Hết kẹo rồi");

// //BT 4
// for (let i = 5; i > 0; i--) {
//     console.log(`${i}...`);
// };
// console.log("Bắt đầu!");

//BT 5
let myPlaylist = ['Muộn Rồi Mà Sao Còn', 'Nơi Này Có Anh', 'Chạy Ngay Đi', 'Hãy Trao Cho Anh'];
// //5.1
const myPlaylistLength = myPlaylist.length;
console.log(`Playlist của bạn hiện có ${myPlaylistLength} bài hát`);
// //5.2
const myPlaylistString = myPlaylist.join(', ');
console.log(`Playlist của bạn hiện có các bài hát: ${myPlaylistString}`);
//5.3
let chillPlaylist = ['Bài Này Chill Phết', 'Trốn Tìm'];
let megaPlaylist = myPlaylist.concat(chillPlaylist);
console.log(`Playlist của bạn hiện có các bài hát: ${megaPlaylist.join(', ')}`);
//5.4
console.log(`Bài hát đã xoá khỏi playlist là ${megaPlaylist.pop()}`);
console.log(`Playlist của bạn hiện có các bài hát: ${megaPlaylist.join(', ')}`);
//5.5
console.log(`Playlist hiện tại: ${megaPlaylist.join('🎵 ')}`);
//5.6
let miniPlaylist = megaPlaylist.slice(0, 3);
console.log(`Playlist share cho bạn bè: ${miniPlaylist.join('🎵 ')}`);

//BT 6
const links = [
    "https://itlearn.edu.vn",
    "http://old-website.com",
    "https://google.com",
    "ftp://server.com"
];
for(let i = 0; i < links.length; i++) {
    if(links[i].startsWith("https")) {
        console.log(`[Xanh] Link an toàn: ${links[i]}`);
    } else {
        console.log(`[Đỏ] Link không an toàn: ${links[i]}`);
    }
};
