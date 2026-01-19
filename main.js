function SanPham(ma, ten, gia, soLuong, danhMuc, conBan) {
  this.ma = ma
  this.ten = ten
  this.gia = gia
  this.soLuong = soLuong
  this.danhMuc = danhMuc
  this.conBan = Boolean(conBan)
}

const danhSachSanPham = [
  new SanPham('P001', 'Tai nghe', 25, 10, 'Accessories', true),
  new SanPham('P002', 'Sạc nhanh', 35, 0, 'Accessories', true),
  new SanPham('P003', 'Điện thoại A1', 300, 5, 'Electronics', true),
  new SanPham('P004', 'Áo thun', 15, 20, 'Clothing', true),
  new SanPham('P005', 'Máy ảnh', 500, 2, 'Electronics', false),
  new SanPham('P006', 'Ốp lưng', 10, 50, 'Accessories', true),
]

const tenVaGia = danhSachSanPham.map(sanPham => ({
  ten: sanPham.ten,
  gia: sanPham.gia,
}))
console.log('Câu 3:', tenVaGia)

const sanPhamConHang = danhSachSanPham.filter(sanPham => sanPham.soLuong > 0)
console.log('Câu 4:', sanPhamConHang)

const coSanPhamGiaTren30 = danhSachSanPham.some(sanPham => sanPham.gia > 30)
console.log('Câu 5:', coSanPhamGiaTren30)

const tatCaPhuKienDangBan = danhSachSanPham
  .filter(sanPham => sanPham.danhMuc === 'Accessories')
  .every(sanPham => sanPham.conBan === true)
console.log('Câu 6:', tatCaPhuKienDangBan)

const tongGiaTriKho = danhSachSanPham.reduce(
  (tong, sanPham) => tong + sanPham.gia * sanPham.soLuong,
  0
)
console.log('Câu 7:', tongGiaTriKho)

console.log('Câu 8:')
for (const sanPham of danhSachSanPham) {
  const trangThai = sanPham.conBan ? 'Đang bán' : 'Ngừng bán'
  console.log(`${sanPham.ten} - ${sanPham.danhMuc} - ${trangThai}`)
}

console.log('Câu 9:')
for (const sanPham of danhSachSanPham) {
  for (const thuocTinh in sanPham) {
    console.log(thuocTinh)
    console.log(sanPham[thuocTinh])
  }
  console.log('---')
}

const tenSanPhamDangBanVaConHang = danhSachSanPham
  .filter(sanPham => sanPham.conBan && sanPham.soLuong > 0)
  .map(sanPham => sanPham.ten)
console.log('Câu 10:', tenSanPhamDangBanVaConHang)
