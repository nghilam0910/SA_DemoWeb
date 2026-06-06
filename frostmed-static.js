const menuGroups = [
  {
    title: "Tổng quan",
    items: [{ href: "admin.html", label: "Dashboard" }],
  },
  {
    title: "Danh mục",
    items: [
      { href: "mh03-san-pham.html", label: "Quản lý sản phẩm" },
      { href: "mh04-lo-hang.html", label: "Quản lý lô hàng" },
      { href: "mh05-kho-lanh.html", label: "Quản lý kho lạnh" },
      { href: "mh06-xe-lanh.html", label: "Quản lý xe lạnh" },
      { href: "mh07-thiet-bi-bao-quan.html", label: "Thiết bị bảo quản lạnh" },
      { href: "mh08-thiet-bi-iot.html", label: "Thiết bị IoT" },
      { href: "mh09-khach-hang.html", label: "Quản lý khách hàng" },
      { href: "mh10-nha-cung-cap.html", label: "Quản lý nhà cung cấp" },
      { href: "mh11-nguoi-dung.html", label: "Quản lý người dùng" },
    ],
  },
  {
    title: "Nghiệp vụ chính",
    items: [
      { href: "mh12-don-hang.html", label: "Quản lý đơn hàng" },
      { href: "mh13-nhap-kho.html", label: "Quản lý nhập kho" },
      { href: "mh14-ton-kho.html", label: "Quản lý tồn kho" },
      { href: "mh15-xuat-kho.html", label: "Quản lý xuất kho" },
      { href: "mh16-chuyen-hang.html", label: "Quản lý chuyến hàng" },
      { href: "mh17-giao-nhan.html", label: "Quản lý giao nhận" },
      { href: "mh18-bao-tri.html", label: "Quản lý bảo trì" },
    ],
  },
  {
    title: "Giám sát & xử lý",
    items: [
      { href: "mh19-giam-sat-chuoi-lanh.html", label: "Giám sát chuỗi lạnh" },
      { href: "mh20-su-co.html", label: "Quản lý sự cố" },
      { href: "mh21-truy-xuat-thu-hoi.html", label: "Truy xuất & thu hồi" },
    ],
  },
  {
    title: "Báo cáo & quản trị",
    items: [
      { href: "mh22-bao-cao-kpi.html", label: "Báo cáo KPI vận hành" },
      { href: "mh23-ke-hoach-van-hanh.html", label: "Kế hoạch vận hành" },
      { href: "mh24-nhat-ky-he-thong.html", label: "Nhật ký hệ thống" },
    ],
  },
];

const products = [
  { id: "PRD-001", name: "Vắc xin cúm mùa Tetra", temp: "2°C - 8°C", zone: "A-02" },
  { id: "PRD-002", name: "Insulin Glargine 100IU/ml", temp: "2°C - 8°C", zone: "A-05" },
  { id: "PRD-003", name: "Sinh phẩm xét nghiệm PCR", temp: "-25°C đến -15°C", zone: "D-01" },
];

const batches = [
  { lot: "LOT-VAC-2409A", product: "Vắc xin cúm mùa Tetra", quantity: 1200, available: 860, zone: "A-02", temp: "4.7°C", exp: "2026-09-10", status: "Đạt" },
  { lot: "LOT-INS-2501B", product: "Insulin Glargine 100IU/ml", quantity: 900, available: 112, zone: "A-05", temp: "8.9°C", exp: "2026-07-18", status: "Cảnh báo" },
  { lot: "LOT-PCR-2502C", product: "Sinh phẩm xét nghiệm PCR", quantity: 500, available: 500, zone: "D-01", temp: "-18.4°C", exp: "2026-08-11", status: "Cách ly" },
];

const shipments = [
  { route: "BD-HCM-0830", vehicle: "51C-982.31", driver: "Phạm Quốc Bảo", origin: "Kho FrostMed Bình Dương", destination: "Bệnh viện Nhi Đồng 1", eta: "10:45", temp: "5.1°C", status: "Đang chạy" },
  { route: "BD-DN-1400", vehicle: "51D-443.20", driver: "Lê Minh Trí", origin: "Kho FrostMed Bình Dương", destination: "Nhà thuốc Long Châu Đà Nẵng", eta: "20:30", temp: "4.8°C", status: "Chờ điều phối" },
];

const incidents = [
  { id: "INC-001", title: "Nhiệt độ A-05 vượt ngưỡng 2-8°C", related: "Kho A-05 / LOT-INS-2501B", severity: "Cao", status: "Mở", owner: "QA/QC", temp: "8.9°C" },
  { id: "INC-002", title: "Mất tín hiệu cảm biến xe 51C-982.31", related: "Xe lạnh 51C-982.31", severity: "Trung bình", status: "Đang xử lý", owner: "Kỹ thuật", temp: "5.2°C" },
];

const maintenance = [
  { id: "MT-001", asset: "Máy lạnh kho A-05", type: "Bảo dưỡng định kỳ", due: "2026-06-03", status: "Đến hạn", technician: "Đội kỹ thuật 1" },
  { id: "MT-002", asset: "Xe lạnh 51C-982.31", type: "Kiểm định thùng lạnh", due: "2026-06-08", status: "Đã lên lịch", technician: "Carrier Service" },
  { id: "MT-003", asset: "Cảm biến FM-TEMP-A05-02", type: "Hiệu chuẩn cảm biến", due: "2026-05-31", status: "Gấp", technician: "QA FrostMed" },
];

const plans = [
  { id: "PLAN-001", name: "Ca sáng HCM", owner: "Nguyễn Minh An", start: "08:00", duration: "5 giờ", resource: "2 xe lạnh, 3 nhân sự kho" },
  { id: "PLAN-002", name: "Chuyển kho âm sâu", owner: "Trần Gia Hân", start: "10:00", duration: "3 giờ", resource: "Khu D-01, 1 QA" },
  { id: "PLAN-003", name: "Tuyến Đà Nẵng", owner: "Lê Minh Trí", start: "14:00", duration: "8 giờ", resource: "Xe 51D-443.20" },
];

const auditLogs = [
  { id: "LOG-001", actor: "Trần Gia Hân", action: "Cập nhật trạng thái lô", entity: "LOT-INS-2501B", time: "2026-06-04 09:21", result: "Thành công", ip: "10.0.8.34" },
  { id: "LOG-002", actor: "Nguyễn Minh An", action: "Đổi tần suất gửi dữ liệu", entity: "FM-TEMP-A05-02", time: "2026-06-04 08:57", result: "Thành công", ip: "10.0.8.21" },
];

const pages = {
  "mh13": {
    title: "MH13 - Quản lý nhập kho",
    description: "Tiếp nhận hàng vào kho lạnh, kiểm tra chứng từ, ghi nhận nhiệt độ lúc nhận và phân vùng lưu trữ.",
    stats: [["Phiếu chờ", "8"], ["Lô cần QA", "3"], ["Nhiệt độ đạt", "98%"], ["Nhập hôm nay", "1.860"]],
    tableTitle: "Danh sách phiếu nhập kho",
    columns: ["Mã nhập", "Lô hàng", "Sản phẩm", "Kho/Zone", "Nhiệt độ nhận", "Trạng thái"],
    rows: [
      ["NK-240601", "LOT-VAC-2409A", "Vắc xin cúm mùa Tetra", "Kho A / A-02", "4.6°C", status("Đã nhập", "ok")],
      ["NK-240602", "LOT-PCR-2502C", "Sinh phẩm xét nghiệm PCR", "Kho D / D-01", "-18.1°C", status("Chờ QA", "warn")],
      ["NK-240603", "LOT-INS-2501B", "Insulin Glargine", "Kho A / A-05", "8.4°C", status("Cần kiểm tra", "danger")],
    ],
    formTitle: "Thông tin nhập kho",
    fields: ["Mã phiếu nhập", "Nhà cung cấp", "Lô hàng", "Nhiệt độ lúc nhận", "Zone lưu trữ", "Người kiểm tra"],
  },
  "mh14": {
    title: "MH14 - Quản lý tồn kho",
    description: "Báo cáo tồn kho theo sản phẩm, lô, kho, zone, nhiệt độ hiện tại và hạn dùng.",
    stats: [["Tổng tồn", "1.472"], ["Sắp hết hạn", "1"], ["Ngoài ngưỡng", "1"], ["Zone sử dụng", "84%"]],
    tableTitle: "Bảng tồn kho",
    columns: ["Sản phẩm", "Lô", "Zone", "Tồn", "Nhiệt độ", "Hạn dùng", "Cảnh báo"],
    rows: batches.map((item) => [item.product, item.lot, item.zone, `${item.available}/${item.quantity}`, item.temp, item.exp, status(item.status, item.status === "Đạt" ? "ok" : "warn")]),
    formTitle: "Bộ lọc tồn kho",
    fields: ["Kho", "Sản phẩm", "Trạng thái cảnh báo", "Hạn dùng đến", "Zone", "Nhiệt độ"],
  },
  "mh15": {
    title: "MH15 - Quản lý xuất kho",
    description: "Lập phiếu xuất theo nguyên tắc FEFO, khóa lô có cảnh báo và xác nhận nhiệt độ trước khi rời kho.",
    stats: [["Phiếu xuất", "12"], ["Đang soạn", "4"], ["Đã bàn giao", "7"], ["Bị khóa", "1"]],
    tableTitle: "Danh sách phiếu xuất kho",
    columns: ["Mã xuất", "Đơn hàng", "Lô", "Số lượng", "Dock", "Trạng thái"],
    rows: [
      ["XK-240701", "ORD-HCM-0915", "LOT-VAC-2409A", "240", "Dock 01", status("Đang soạn", "info")],
      ["XK-240702", "ORD-DN-1400", "LOT-PCR-2502C", "80", "Dock lạnh", status("Chờ xe", "warn")],
      ["XK-240703", "ORD-HCM-1030", "LOT-INS-2501B", "120", "Dock 02", status("Khóa QA", "danger")],
    ],
    formTitle: "Thông tin xuất kho",
    fields: ["Mã phiếu xuất", "Đơn hàng", "Lô ưu tiên FEFO", "Số lượng", "Dock xuất", "Người soạn hàng"],
  },
  "mh16": {
    title: "MH16 - Quản lý chuyến hàng",
    description: "Lập kế hoạch chuyến, chọn đơn hàng, xe lạnh, tài xế, lộ trình và theo dõi nhiệt độ khoang lạnh.",
    stats: [["Đang chạy", "1"], ["Chờ điều phối", "1"], ["Xe sẵn sàng", "2"], ["ETA đúng", "96%"]],
    map: true,
    tableTitle: "Chuyến hàng",
    columns: ["Mã tuyến", "Xe", "Tài xế", "Điểm giao", "ETA", "Nhiệt độ", "Trạng thái"],
    rows: shipments.map((item) => [item.route, item.vehicle, item.driver, item.destination, item.eta, item.temp, status(item.status, item.status === "Đang chạy" ? "ok" : "info")]),
    formTitle: "Tạo chuyến mới",
    fields: ["Tài xế", "Xe lạnh", "Điểm giao", "Giờ xuất phát", "Nhiệt độ mục tiêu", "Người điều phối"],
  },
  "mh17": {
    title: "MH17 - Quản lý giao nhận",
    description: "Xác nhận giao hàng, ghi nhận nhiệt độ lúc giao, chữ ký điện tử và checkbox xác nhận của khách hàng.",
    stats: [["Đã giao", "18"], ["Đang giao", "5"], ["Chờ ký", "2"], ["e-POD đạt", "99%"]],
    timeline: ["Đã đóng gói", "Đã xác nhận", "Đang giao", "Đã giao"],
    tableTitle: "Phiếu giao nhận",
    columns: ["Mã tuyến", "Khách hàng", "Tài xế", "Nhiệt độ giao", "Xác nhận", "Trạng thái"],
    rows: shipments.map((item, index) => [item.route, item.destination, item.driver, item.temp, index === 0 ? "Đã ký e-POD" : "Chờ khách xác nhận", status(index === 0 ? "Đang theo dõi" : "Chờ giao", "info")]),
    formTitle: "Biên bản giao nhận",
    fields: ["Người nhận", "Nhiệt độ lúc giao", "Tình trạng niêm phong", "Ảnh chứng từ", "Chữ ký điện tử", "Ghi chú"],
  },
  "mh18": {
    title: "MH18 - Quản lý bảo trì",
    description: "Theo dõi lịch bảo trì kho, xe lạnh, máy nén, cảm biến IoT và trạng thái hiệu chuẩn định kỳ.",
    stats: [["Đến hạn", "2"], ["Đã lên lịch", "1"], ["Tài sản", "36"], ["Hoàn tất tháng", "91%"]],
    tableTitle: "Lịch bảo trì",
    columns: ["Mã", "Tài sản", "Loại bảo trì", "Hạn xử lý", "Kỹ thuật viên", "Trạng thái"],
    rows: maintenance.map((item) => [item.id, item.asset, item.type, item.due, item.technician, status(item.status, item.status === "Gấp" ? "danger" : item.status === "Đến hạn" ? "warn" : "ok")]),
    formTitle: "Phiếu bảo trì",
    fields: ["Tài sản", "Loại bảo trì", "Ngày hẹn", "Kỹ thuật viên", "Mức ưu tiên", "Ghi chú"],
  },
  "mh19": {
    title: "MH19 - Giám sát chuỗi lạnh",
    description: "Theo dõi realtime nhiệt độ, độ ẩm, tín hiệu cảm biến và cảnh báo vượt ngưỡng trên kho và xe lạnh.",
    stats: [["Cảm biến online", "94%"], ["Nhiệt độ TB", "5.4°C"], ["Cảnh báo mở", "2"], ["Độ ẩm TB", "59%"]],
    timeline: ["08:00 - A-02 ổn định 4.4°C", "09:00 - A-05 tăng lên 7.9°C", "09:15 - A-05 vượt ngưỡng 8.9°C"],
    tableTitle: "Điểm giám sát",
    columns: ["Thiết bị", "Vị trí", "Nhiệt độ", "Độ ẩm", "Pin", "Kết nối"],
    rows: [
      ["FM-TEMP-A02-01", "Kho lạnh A-02", "4.7°C", "58%", "88%", status("Online", "ok")],
      ["FM-TEMP-A05-02", "Kho lạnh A-05", "8.9°C", "62%", "42%", status("Cảnh báo", "warn")],
      ["FM-TRUCK-51C-98231", "Xe 51C-982.31", "5.1°C", "55%", "76%", status("Online", "ok")],
    ],
    formTitle: "Ngưỡng cảnh báo",
    fields: ["Vị trí", "Nhiệt độ tối thiểu", "Nhiệt độ tối đa", "Độ ẩm tối đa", "Tần suất gửi", "Người nhận cảnh báo"],
  },
  "mh20": {
    title: "MH20 - Quản lý sự cố",
    description: "Tạo ticket sự cố, phân loại mức độ, khóa lô liên quan, ghi nhận hành động khắc phục và thời gian phản hồi.",
    stats: [["Sự cố mở", "2"], ["Mức cao", "1"], ["SLA phản hồi", "12 phút"], ["Đã xử lý", "86%"]],
    tableTitle: "Danh sách sự cố",
    columns: ["Mã", "Tiêu đề", "Liên quan", "Mức độ", "Chủ trì", "Trạng thái"],
    rows: incidents.map((item) => [item.id, item.title, item.related, item.severity, item.owner, status(item.status, item.severity === "Cao" ? "danger" : "warn")]),
    formTitle: "Ticket sự cố",
    fields: ["Tiêu đề", "Đối tượng liên quan", "Mức độ", "Người phụ trách", "Hành động khắc phục", "Thời hạn SLA"],
  },
  "mh21": {
    title: "MH21 - Truy xuất & thu hồi",
    description: "Truy xuất đường đi của sản phẩm theo lô, từ nhập kho, lưu trữ, xuất kho đến điểm giao cuối cùng.",
    stats: [["Lô truy xuất", "3"], ["Điểm giao", "12"], ["Lệnh thu hồi", "1"], ["Độ phủ dữ liệu", "100%"]],
    timeline: ["Nhập kho: LOT-INS-2501B tại A-05", "Xuất kho: ORD-HCM-1030", "Vận chuyển: xe 51C-982.31", "Giao nhận: Bệnh viện Nhi Đồng 1"],
    tableTitle: "Kết quả truy xuất",
    columns: ["Lô", "Sản phẩm", "Vị trí hiện tại", "Số lượng", "Khách hàng", "Hành động"],
    rows: [
      ["LOT-INS-2501B", "Insulin Glargine", "A-05", "112", "Bệnh viện Nhi Đồng 1", status("Theo dõi", "warn")],
      ["LOT-VAC-2409A", "Vắc xin cúm mùa Tetra", "A-02", "860", "Nhiều điểm giao", status("Đủ hồ sơ", "ok")],
    ],
    formTitle: "Truy xuất lô hàng",
    fields: ["Mã lô", "Sản phẩm", "Khoảng thời gian", "Khách hàng", "Lý do thu hồi", "Người phê duyệt"],
  },
  "mh22": {
    title: "MH22 - Báo cáo KPI vận hành",
    description: "Tổng hợp KPI giao đúng giờ, tỷ lệ cảnh báo nhiệt độ, hiệu suất sử dụng kho và số sự cố theo kỳ.",
    stats: [["Giao đúng giờ", "96%"], ["Sự cố", "15"], ["Sử dụng kho", "79%"], ["Tuân thủ nhiệt", "98.4%"]],
    tableTitle: "KPI tuần",
    columns: ["Ngày", "Đúng giờ", "Sự cố", "Sử dụng kho", "Tuân thủ nhiệt", "Ghi chú"],
    rows: [
      ["Thứ 2", "96%", "3", "74%", "98.1%", status("Đạt", "ok")],
      ["Thứ 3", "94%", "4", "79%", "97.8%", status("Theo dõi", "warn")],
      ["Thứ 6", "98%", "1", "84%", "99.2%", status("Tốt", "ok")],
    ],
    formTitle: "Bộ lọc báo cáo",
    fields: ["Từ ngày", "Đến ngày", "Kho", "Tuyến giao", "Nhóm sản phẩm", "Định dạng xuất"],
  },
  "mh23": {
    title: "MH23 - Kế hoạch vận hành",
    description: "Lập lịch ca vận hành, phân bổ xe, kho, nhân sự QA và nguồn lực cho từng khung giờ.",
    stats: [["Kế hoạch hôm nay", "3"], ["Xe phân bổ", "3"], ["Nhân sự", "9"], ["Xung đột", "0"]],
    timeline: plans.map((item) => `${item.start} - ${item.name}: ${item.resource}`),
    tableTitle: "Kế hoạch trong ngày",
    columns: ["Mã", "Tên kế hoạch", "Phụ trách", "Bắt đầu", "Thời lượng", "Nguồn lực"],
    rows: plans.map((item) => [item.id, item.name, item.owner, item.start, item.duration, item.resource]),
    formTitle: "Tạo kế hoạch",
    fields: ["Tên kế hoạch", "Người phụ trách", "Giờ bắt đầu", "Thời lượng", "Nguồn lực", "Rủi ro cần theo dõi"],
  },
  "mh24": {
    title: "MH24 - Nhật ký hệ thống",
    description: "Tra cứu audit log thay đổi dữ liệu, người thao tác, IP, đối tượng tác động và kết quả xử lý.",
    stats: [["Log hôm nay", "248"], ["Thành công", "246"], ["Thất bại", "2"], ["Người thao tác", "14"]],
    tableTitle: "Audit log",
    columns: ["Mã", "Người thao tác", "Hành động", "Đối tượng", "Thời gian", "IP", "Kết quả"],
    rows: auditLogs.map((item) => [item.id, item.actor, item.action, item.entity, item.time, item.ip, status(item.result, "ok")]),
    formTitle: "Bộ lọc nhật ký",
    fields: ["Người thao tác", "Hành động", "Đối tượng", "Từ ngày", "Đến ngày", "IP"],
  },
};

function status(text, tone) {
  return `<span class="status status-${tone}">${text}</span>`;
}

function renderShell() {
  const pageId = document.body.dataset.page;
  const page = pages[pageId];
  const path = location.pathname.split("/").pop();
  document.title = page.title;
  document.getElementById("sidebar").innerHTML = `
    <div class="logo-box">
      <img src="logo.png" alt="Logo hệ thống">
      <h2>Cold Chain System</h2>
      <p>Quản lý chuỗi lạnh</p>
    </div>
    ${menuGroups.map((group) => `
      <div class="menu-title">${group.title}</div>
      ${group.items.map((item) => `<a href="${item.href}" class="menu-item ${item.href === path ? "active" : ""}">${item.label}</a>`).join("")}
    `).join("")}
  `;
  document.getElementById("page-title").textContent = page.title;
  document.getElementById("page-description").textContent = page.description;
  document.getElementById("content").innerHTML = `
    <div class="stats-grid">
      ${page.stats.map(([label, value]) => `<div class="stat-card"><strong>${value}</strong><span>${label}</span></div>`).join("")}
    </div>
    ${renderBody(page)}
  `;
}

function renderBody(page) {
  const visual = page.map ? renderMap() : page.timeline ? renderTimeline(page.timeline) : renderForm(page);
  return `
    <div class="page-grid">
      <div>
        ${renderTable(page)}
      </div>
      <div>
        ${visual}
        ${page.map || page.timeline ? renderForm(page) : ""}
      </div>
    </div>
  `;
}

function renderTable(page) {
  return `
    <div class="card">
      <h2>${page.tableTitle}</h2>
      <div class="toolbar">
        <input type="text" class="search-input" id="searchInput" placeholder="Tìm kiếm theo mã, tên hoặc trạng thái...">
        <select><option>Tất cả trạng thái</option><option>Đạt</option><option>Cảnh báo</option><option>Đang xử lý</option></select>
        <button class="btn btn-primary" onclick="showForm()">Thêm mới</button>
        <button class="btn btn-light" onclick="notifyAction('Sửa dữ liệu đã chọn')">Sửa</button>
        <button class="btn btn-danger" onclick="notifyAction('Xóa dữ liệu đã chọn')">Xóa</button>
        <button class="btn btn-light" onclick="notifyAction('Xuất Excel')">Xuất Excel</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr>${page.columns.map((column) => `<th>${column}</th>`).join("")}</tr></thead>
          <tbody id="dataTable">${page.rows.map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join("")}</tr>`).join("")}</tbody>
        </table>
      </div>
    </div>
  `;
}

function renderForm(page) {
  return `
    <div class="card" id="detailForm">
      <h2>${page.formTitle}</h2>
      <div class="form-grid">
        ${page.fields.map((field, index) => `
          <div class="form-group">
            <label>${field}</label>
            ${index === page.fields.length - 1 ? `<textarea placeholder="Nhập ${field.toLowerCase()}"></textarea>` : `<input type="text" placeholder="Nhập ${field.toLowerCase()}">`}
          </div>
        `).join("")}
      </div>
      <div class="form-actions">
        <button class="btn btn-light" onclick="notifyAction('Hủy thao tác')">Hủy</button>
        <button class="btn btn-primary" onclick="notifyAction('Lưu thông tin')">Lưu</button>
      </div>
    </div>
  `;
}

function renderTimeline(items) {
  return `
    <div class="timeline-card">
      <h2>Luồng xử lý</h2>
      <div class="timeline">
        ${items.map((item, index) => `<div class="timeline-item"><strong>Bước ${index + 1}</strong><span>${item}</span></div>`).join("")}
      </div>
    </div>
  `;
}

function renderMap() {
  return `
    <div class="map-card">
      <div class="map-line"></div>
      ${shipments.map((item, index) => `
        <div class="map-pin" style="left:${10 + index * 38}%;top:${28 + index * 18}%">
          <strong>${item.vehicle}</strong>
          <span>${item.driver}</span><br>
          <span>${item.temp} - ETA ${item.eta}</span>
        </div>
      `).join("")}
    </div>
  `;
}

function showForm() {
  document.getElementById("detailForm")?.scrollIntoView({ behavior: "smooth" });
}

function notifyAction(action) {
  alert(`${action}. Đây là giao diện HTML demo, chưa kết nối backend.`);
}

document.addEventListener("DOMContentLoaded", () => {
  renderShell();
  document.getElementById("searchInput")?.addEventListener("keyup", function () {
    const keyword = this.value.toLowerCase();
    document.querySelectorAll("#dataTable tr").forEach((row) => {
      row.style.display = row.innerText.toLowerCase().includes(keyword) ? "" : "none";
    });
  });
});
