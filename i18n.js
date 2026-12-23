// ═══════════════════════════════════════════════
// i18n.js — Project Moon 다국어 지원 모듈
// 지원 언어: ko(한국어), id(인도네시아어), en(영어), vi(베트남어)
// 2026-12-22(크로스, 사장님 12/22 '진행'): vi 열 추가 — common·shift·safety·molding·safetyItems·AUTO_TRANSLATE·placeholder, 용어는 hkht-ops/I18N_GLOSSARY.md(현지 직원 검토 전 초안).
//   vi 가 없는 글자는 아래 i18nPick 규칙대로 영어로 떨어진다. window.HKHT_LANG_VI = true 가 상단바(topnav.js) 🌐 목록에 베트남어를 켜는 스위치.
// 2026-12-21(크로스, 사장님 12/18 지시): 빈 번역은 한국어가 아니라 **영어**로 떨어진다 — 외국인 담당자가 한국어를 만나지 않게. 규칙: 고른 언어 → en → ko.
// ═══════════════════════════════════════════════

window.HKHT_LANG_VI = true;   // 상단바 🌐 언어 목록에 베트남어 표시(topnav.js). 끄려면 topnav.js 보다 앞에서 false.

const I18N = {
  // ── 공통 ──
  common: {
    submit:       { ko: '제출하기', id: 'Kirim', en: 'Submit', vi: 'Gửi' },
    submitting:   { ko: '제출 중...', id: 'Mengirim...', en: 'Submitting...', vi: 'Đang gửi...' },
    reset:        { ko: '초기화', id: 'Reset', en: 'Reset', vi: 'Đặt lại' },
    cancel:       { ko: '취소', id: 'Batal', en: 'Cancel', vi: 'Hủy' },
    delete:       { ko: '삭제', id: 'Hapus', en: 'Delete', vi: 'Xóa' },
    save:         { ko: '저장', id: 'Simpan', en: 'Save', vi: 'Lưu' },
    confirm:      { ko: '확인', id: 'Konfirmasi', en: 'Confirm', vi: 'Xác nhận' },
    close:        { ko: '닫기', id: 'Tutup', en: 'Close', vi: 'Đóng' },
    back:         { ko: '← 메인', id: '← Menu', en: '← Main', vi: '← Trang chủ' },
    loading:      { ko: '로딩 중...', id: 'Memuat...', en: 'Loading...', vi: 'Đang tải...' },
    noData:       { ko: '데이터가 없어요.', id: 'Tidak ada data.', en: 'No data.', vi: 'Không có dữ liệu.' },
    addRow:       { ko: '+ 행 추가', id: '+ Tambah baris', en: '+ Add row', vi: '+ Thêm dòng' },
    required:     { ko: '필수', id: 'Wajib', en: 'Required', vi: 'Bắt buộc' },

    // 날짜/시간
    workDate:     { ko: '작업 일자', id: 'Tanggal kerja', en: 'Work date', vi: 'Ngày làm việc' },
    startTime:    { ko: '시작시간', id: 'Waktu mulai', en: 'Start time', vi: 'Bắt đầu' },
    endTime:      { ko: '종료시간', id: 'Waktu selesai', en: 'End time', vi: 'Kết thúc' },
    worker:       { ko: '작업자', id: 'Pekerja', en: 'Worker', vi: 'Công nhân' },
    selectWorker: { ko: '선택하세요...', id: 'Pilih...', en: 'Select...', vi: 'Chọn...' },
    note:         { ko: '비고', id: 'Catatan', en: 'Note', vi: 'Ghi chú' },
    remarks:      { ko: '특이사항', id: 'Keterangan', en: 'Remarks', vi: 'Lưu ý' },
    remarksPlaceholder: { ko: '오늘 작업 중 특이사항을 입력하세요', id: 'Masukkan keterangan hari ini', en: 'Enter today\'s remarks', vi: 'Nhập lưu ý trong ca làm việc hôm nay' },
    problem:      { ko: '문제점', id: 'Masalah', en: 'Problem', vi: 'Vấn đề' },

    // 수량
    sabun:        { ko: '사번', id: 'Kode produk', en: 'Product code', vi: 'Mã sản phẩm' },
    productName:  { ko: '제품명', id: 'Nama produk', en: 'Product name', vi: 'Tên sản phẩm' },
    batchNo:      { ko: 'Batch No.', id: 'Batch No.', en: 'Batch No.', vi: 'Batch No.' },
    quantity:     { ko: '수량', id: 'Jumlah', en: 'Quantity', vi: 'Số lượng' },
    productionQty:{ ko: '생산수량', id: 'Jumlah produksi', en: 'Production qty', vi: 'Số lượng sản xuất' },
    defectQty:    { ko: '불량수량', id: 'Jumlah cacat', en: 'Defect qty', vi: 'Số lỗi' },

    // 토스트
    saveSuccess:  { ko: '✓ 저장 완료!', id: '✓ Tersimpan!', en: '✓ Saved!', vi: '✓ Đã lưu!' },
    saveFail:     { ko: '저장 실패', id: 'Gagal menyimpan', en: 'Save failed', vi: 'Lưu thất bại' },
    deleteConfirm:{ ko: '이 기록을 삭제할까요?', id: 'Hapus catatan ini?', en: 'Delete this record?', vi: 'Xóa bản ghi này?' },
    deleteSuccess:{ ko: '✓ 삭제 완료', id: '✓ Terhapus', en: '✓ Deleted', vi: '✓ Đã xóa' },
    resetConfirm: { ko: '입력한 내용을 모두 초기화할까요?', id: 'Reset semua input?', en: 'Reset all input?', vi: 'Đặt lại toàn bộ nội dung đã nhập?' },

    // 내 제출 내역
    myHistory:    { ko: '오늘 내 제출 내역', id: 'Riwayat hari ini', en: 'My submissions today', vi: 'Hôm nay tôi đã gửi' },
    noHistory:    { ko: '오늘 제출한 내역이 없습니다.', id: 'Belum ada data hari ini.', en: 'No submissions today.', vi: 'Hôm nay chưa gửi gì.' },
    totalCount:   { ko: '건', id: 'data', en: 'records', vi: 'mục' },
    submitTime:   { ko: '제출시간', id: 'Waktu kirim', en: 'Submit time', vi: 'Giờ gửi' },
    action:       { ko: '작업', id: 'Aksi', en: 'Action', vi: 'Thao tác' },

    // 접근 제한
    accessDenied: { ko: '접근 권한이 없어요', id: 'Akses ditolak', en: 'Access denied', vi: 'Không có quyền truy cập' },
    contactAdmin: { ko: '권한이 필요하시면 관리자에게 문의해주세요.', id: 'Hubungi admin untuk akses.', en: 'Contact admin for access.', vi: 'Vui lòng liên hệ quản trị viên để được cấp quyền.' },
    goMain:       { ko: '← 메인으로 돌아가기', id: '← Kembali ke menu', en: '← Back to main', vi: '← Về trang chủ' },
  },

  // ── 근무구분 ──
  shift: {
    title:        { ko: '근무구분', id: 'Shift', en: 'Shift', vi: 'Ca' },
    day:          { ko: '주간 (08:00~17:00)', id: 'Siang (08:00~17:00)', en: 'Day (08:00~17:00)', vi: 'Ca ngày (08:00~17:00)' },
    overtime:     { ko: '잔업 (17:30~20:30)', id: 'Lembur (17:30~20:30)', en: 'Overtime (17:30~20:30)', vi: 'Tăng ca (17:30~20:30)' },
  },

  // ── 설비 점검 ──
  safety: {
    title:        { ko: '일일 설비 점검 (작업 전 필수)', id: 'Pemeriksaan mesin harian (WAJIB)', en: 'Daily machine check (REQUIRED)', vi: 'Kiểm tra máy hàng ngày (BẮT BUỘC)' },
    checkItem:    { ko: '점검항목', id: 'Item periksa', en: 'Check item', vi: 'Hạng mục kiểm tra' },
    verdict:      { ko: '판정', id: 'Hasil', en: 'Result', vi: 'Kết quả' },
    inProgress:   { ko: '점검 진행 중', id: 'Sedang periksa', en: 'In progress', vi: 'Đang kiểm tra' },
    completed:    { ko: '점검 완료', id: 'Selesai', en: 'Completed', vi: 'Đã kiểm tra' },
    completeBtn:  { ko: '점검 완료', id: 'Selesai', en: 'Complete', vi: 'Hoàn tất' },
    allNormal:    { ko: '모든 항목 정상(○)으로 자동 설정됨', id: 'Semua item otomatis normal (○)', en: 'All items auto-set to normal (○)', vi: 'Tất cả hạng mục tự động đặt là bình thường (○)' },
    lockedMsg:    { ko: '설비 점검 완료 후 입력 가능', id: 'Isi setelah pemeriksaan selesai', en: 'Complete check first', vi: 'Hoàn tất kiểm tra máy trước khi nhập' },
    unusableWarn: { ko: '사용불가(×) 항목이 있습니다! 관리자에게 보고하셨나요?', id: 'Ada item tidak layak (×)! Sudah lapor ke admin?', en: 'Unusable (×) items found! Did you report to admin?', vi: 'Có hạng mục không dùng được (×)! Đã báo quản lý chưa?' },
    remarksPlaceholder: { ko: '설비점검 시 발견한 전체 특이사항을 입력하세요', id: 'Masukkan catatan pemeriksaan', en: 'Enter inspection remarks', vi: 'Nhập lưu ý phát hiện khi kiểm tra máy' },

    // 판정 기호 설명
    normal:       { ko: '○ 정상', id: '○ OK', en: '○ OK', vi: '○ Bình thường' },
    repair:       { ko: '△ 수리요망', id: '△ Perlu perbaikan', en: '△ Need repair', vi: '△ Cần sửa' },
    unusable:     { ko: '× 사용불가', id: '× Tidak layak', en: '× Unusable', vi: '× Không dùng được' },
    notuse:       { ko: '│ 미가동', id: '│ Tidak beroperasi', en: '│ Not running', vi: '│ Không chạy' },
  },

  // ── 성형 전용 ──
  molding: {
    title:        { ko: '성형 작업일지', id: 'Laporan Kerja Molding', en: 'Molding Work Report', vi: 'Báo cáo công việc Ép khuôn' },
    equipSelect:  { ko: '설비 선택', id: 'Pilih mesin', en: 'Select machine', vi: 'Chọn máy' },
    dormant:      { ko: '휴면설비', id: 'Mesin nonaktif', en: 'Dormant', vi: 'Máy ngừng dùng' },
    selected:     { ko: '선택됨', id: 'Terpilih', en: 'Selected', vi: 'Đã chọn' },
    
    // 성형 조건
    conditionTitle: { ko: '성형 조건', id: 'Kondisi Molding', en: 'Molding Conditions', vi: 'Điều kiện ép' },
    pressure:     { ko: '성형압력 (kgf/cm²)', id: 'Tekanan (kgf/cm²)', en: 'Pressure (kgf/cm²)', vi: 'Áp suất (kgf/cm²)' },
    upperTemp:    { ko: '상판온도 (℃)', id: 'Suhu atas (℃)', en: 'Upper temp (℃)', vi: 'Nhiệt độ trên (℃)' },
    lowerTemp:    { ko: '하판온도 (℃)', id: 'Suhu bawah (℃)', en: 'Lower temp (℃)', vi: 'Nhiệt độ dưới (℃)' },

    // 작업 내역
    workDetail:   { ko: '작업 내역', id: 'Detail kerja', en: 'Work details', vi: 'Chi tiết công việc' },
    cavity:       { ko: 'C/V', id: 'C/V', en: 'C/V', vi: 'C/V' },
    shotCount:    { ko: '실적판수', id: 'Shot', en: 'Shot count', vi: 'Số shot' },

    // 작업유형
    workType:     { ko: '작업유형', id: 'Jenis kerja', en: 'Work type', vi: 'Loại công việc' },
    typeStandard: { ko: '표준', id: 'Standar', en: 'Standard', vi: 'Tiêu chuẩn' },
    typeFirst:    { ko: '초품', id: 'Shot pertama', en: 'First shot', vi: 'Shot đầu' },
    typeMiddle:   { ko: '중품', id: 'Tengah', en: 'After lunch', vi: 'Shot giữa' },   // 2026-12-23 크로스: 'Shot siang'(뜻 어긋남) → 'Tengah'
    typeLast:     { ko: '종품', id: 'Shot terakhir', en: 'Last shot', vi: 'Shot cuối' },

    // 비가동
    downtimeTitle:{ ko: '비가동 사유', id: 'Alasan berhenti', en: 'Downtime reason', vi: 'Lý do dừng máy' },
    downtimeCode: { ko: '비가동 코드', id: 'Kode berhenti', en: 'Downtime code', vi: 'Mã dừng máy' },
    downtimeNone: { ko: '없음', id: 'Tidak ada', en: 'None', vi: 'Không' },
    downtimeMin:  { ko: '비가동 시간(분)', id: 'Waktu berhenti (menit)', en: 'Downtime (min)', vi: 'Thời gian dừng (phút)' },
    downtimeDetail:{ ko: '비가동 상세', id: 'Detail berhenti', en: 'Downtime detail', vi: 'Chi tiết dừng máy' },
    downtimeDetailPlaceholder:{ ko: '상세 사유 입력', id: 'Masukkan alasan detail', en: 'Enter detail reason', vi: 'Nhập lý do chi tiết' },

    // 비가동 코드 목록
    dtRawShort:   { ko: '생지부족', id: 'Kekurangan bahan baku', en: 'Raw material shortage', vi: 'Thiếu nguyên liệu' },
    dtMoldChange: { ko: '금형교체', id: 'Ganti cetakan', en: 'Mold change', vi: 'Thay khuôn' },
    dtMoldClean:  { ko: '금형세척', id: 'Bersihkan cetakan', en: 'Mold cleaning', vi: 'Vệ sinh khuôn' },
    dtMachineErr: { ko: '설비이상', id: 'Kerusakan mesin', en: 'Machine error', vi: 'Máy hỏng' },
    dtProductErr: { ko: '제품성형이상', id: 'Cacat produk', en: 'Product defect', vi: 'Sản phẩm ép lỗi' },
    dtMoldFix:    { ko: '금형수정', id: 'Perbaikan cetakan', en: 'Mold repair', vi: 'Sửa khuôn' },
    dtOther:      { ko: '기타', id: 'Lainnya', en: 'Other', vi: 'Khác' },
  },

  // ── 설비 점검 항목 (성형 8개) ──
  safetyItems: {
    item1: { ko: '스위치 작동 원활', id: 'Sakelar berfungsi baik', en: 'Switch operates smoothly', vi: 'Công tắc hoạt động tốt' },
    item2: { ko: '작동유 충만', id: 'Oli cukup', en: 'Hydraulic oil full', vi: 'Đủ dầu thủy lực' },
    item3: { ko: '누유 여부', id: 'Ada kebocoran oli', en: 'Oil leakage check', vi: 'Kiểm tra rò rỉ dầu' },
    item4: { ko: '이상음 발생', id: 'Suara abnormal', en: 'Abnormal noise', vi: 'Tiếng ồn bất thường' },
    item5: { ko: '열판온도 작동', id: 'Suhu plat panas', en: 'Hot plate temp', vi: 'Nhiệt độ tấm gia nhiệt' },
    item6: { ko: '콘트롤 박스', id: 'Panel kontrol', en: 'Control box', vi: 'Hộp điều khiển' },
    item7: { ko: '청결상태', id: 'Kebersihan', en: 'Cleanliness', vi: 'Vệ sinh' },
    item8: { ko: '비상정지 버튼', id: 'Tombol darurat', en: 'Emergency stop', vi: 'Nút dừng khẩn cấp' },
  },

  // ── CMB 전용 ──
  cmb: {
    title:        { ko: '🔥 혼련(CMB) 작업일지', id: '🔥 Laporan Kerja CMB', en: '🔥 CMB Work Report' },
    materialName: { ko: '재질명', id: 'Nama bahan', en: 'Material name' },
    totalWeight:  { ko: '총 투입량 (Kg)', id: 'Total berat (Kg)', en: 'Total weight (Kg)' },
    mixCount:     { ko: '배합 횟수', id: 'Jumlah campuran', en: 'Mix count' },
    batchNo:      { ko: '뱃지 No', id: 'No. Batch', en: 'Batch No.' },
    equipSelect:  { ko: '설비 선택', id: 'Pilih mesin', en: 'Select machine' },
    lotNo:        { ko: 'LOT No.', id: 'No. LOT', en: 'LOT No.' },
  },

  // ── 재단 전용 ──
  cutting: {
    title:        { ko: '✂️ 재단 작업일지', id: '✂️ Laporan Kerja Potong', en: '✂️ Cutting Work Report' },
    boxCount:     { ko: '재단박스수량(개)', id: 'Jumlah kotak', en: 'Box count' },
    totalQty:     { ko: '총재단수량(EA)', id: 'Total potong (EA)', en: 'Total cut qty (EA)' },
    scrapWeight:  { ko: '자투리 발생량(g)', id: 'Sisa potongan (g)', en: 'Scrap weight (g)' },
    sheetCount:   { ko: '장 수', id: 'Jumlah lembar', en: 'Sheet count' },
    lotNo:        { ko: '뱃지 No', id: 'No. Batch', en: 'Badge No.' },
  },

  // ── CMB 점검항목 ──
  cmbSafetyItems: {
    item1: { ko: '구동모터 이상유무', id: 'Motor penggerak normal', en: 'Drive motor check' },
    item2: { ko: '유압력 상태', id: 'Tekanan hidrolik', en: 'Hydraulic pressure' },
    item3: { ko: '냉각수 순환', id: 'Sirkulasi air pendingin', en: 'Cooling water circulation' },
    item4: { ko: '로터 상태', id: 'Kondisi rotor', en: 'Rotor condition' },
    item5: { ko: '투입구 상태', id: 'Kondisi hopper', en: 'Hopper condition' },
    item6: { ko: '온도조절기 작동', id: 'Pengatur suhu', en: 'Temp controller' },
    item7: { ko: '청결상태', id: 'Kebersihan', en: 'Cleanliness' },
    item8: { ko: '비상정지 버튼', id: 'Tombol darurat', en: 'Emergency stop' },
  },

  // ── 재단 점검항목 ──
  cuttingSafetyItems: {
    item1: { ko: '칼날 상태', id: 'Kondisi pisau', en: 'Blade condition' },
    item2: { ko: '가이드롤러 작동', id: 'Roller pemandu', en: 'Guide roller' },
    item3: { ko: '콘트롤 박스', id: 'Panel kontrol', en: 'Control box' },
    item4: { ko: '안전커버 장착', id: 'Penutup keamanan', en: 'Safety cover' },
    item5: { ko: '에어공급', id: 'Suplai udara', en: 'Air supply' },
    item6: { ko: '청결상태', id: 'Kebersihan', en: 'Cleanliness' },
    item7: { ko: '비상정지 버튼', id: 'Tombol darurat', en: 'Emergency stop' },
  },
};

// ═══════════════════════════════════════════════
// 번역 헬퍼 함수
// ═══════════════════════════════════════════════

// 현재 언어 가져오기 (localStorage에서)
function getCurrentLang() {
  return localStorage.getItem('hkht_lang') || 'ko';
}

// 번역 텍스트 가져오기: t('common', 'submit') → '제출하기' / 'Kirim' / 'Submit' / 'Gửi'
// 빈 번역 폴백 한 벌: 고른 언어 → en → ko (2026-12-21). 한국어를 골랐으면 ko 그대로.
function i18nPick(obj, lang) {
  if (!obj) return '';
  if (lang === 'ko') return obj.ko || '';
  return obj[lang] || obj.en || obj.ko || '';
}

function t(section, key) {
  const lang = getCurrentLang();
  try {
    const text = i18nPick(I18N[section][key], lang);
    return text || key;
  } catch(e) {
    return key;
  }
}

// 페이지 전체 한국어 → 외국어 자동 번역 (data-i18n 없는 요소도 처리)
const AUTO_TRANSLATE = {
  // 공통 라벨
  '작업 일자': { id: 'Tanggal kerja', en: 'Work date', vi: 'Ngày làm việc' },
  '작업일자': { id: 'Tanggal kerja', en: 'Work date', vi: 'Ngày làm việc' },
  '작성일': { id: 'Tanggal', en: 'Date', vi: 'Ngày lập' },
  '요일': { id: 'Hari', en: 'Day', vi: 'Thứ' },
  '근무구분': { id: 'Shift', en: 'Shift', vi: 'Ca' },
  '작업자': { id: 'Pekerja', en: 'Worker', vi: 'Công nhân' },
  '시작시간': { id: 'Waktu mulai', en: 'Start time', vi: 'Bắt đầu' },
  '종료시간': { id: 'Waktu selesai', en: 'End time', vi: 'Kết thúc' },
  '선택하세요...': { id: 'Pilih...', en: 'Select...', vi: 'Chọn...' },
  '비고': { id: 'Catatan', en: 'Note', vi: 'Ghi chú' },
  '제출하기': { id: 'Kirim', en: 'Submit', vi: 'Gửi' },
  '↻ 초기화': { id: '↻ Reset', en: '↻ Reset', vi: '↻ Đặt lại' },
  '+ 행 추가': { id: '+ Tambah baris', en: '+ Add row', vi: '+ Thêm dòng' },
  '특이사항': { id: 'Keterangan', en: 'Remarks', vi: 'Lưu ý' },
  
  // 점검 관련
  '일일 안전 점검 (작업 전 필수)': { id: 'Pemeriksaan Keselamatan Harian (WAJIB)', en: 'Daily Safety Check (REQUIRED)', vi: 'Kiểm tra an toàn hàng ngày (BẮT BUỘC)' },
  '일일 설비 점검 (작업 전 필수)': { id: 'Pemeriksaan Mesin Harian (WAJIB)', en: 'Daily Machine Check (REQUIRED)', vi: 'Kiểm tra máy hàng ngày (BẮT BUỘC)' },
  '점검항목': { id: 'Item periksa', en: 'Check item', vi: 'Hạng mục kiểm tra' },
  '판정': { id: 'Hasil', en: 'Result', vi: 'Kết quả' },
  '점검 진행 중': { id: 'Sedang periksa', en: 'In progress', vi: 'Đang kiểm tra' },
  '점검 완료 ✓': { id: 'Selesai ✓', en: 'Complete ✓', vi: 'Đã kiểm tra ✓' },
  '✓ 점검 완료': { id: '✓ Selesai', en: '✓ Completed', vi: '✓ Đã kiểm tra' },
  '✓ 모든 항목 정상(○)으로 자동 설정됨': { id: '✓ Semua item otomatis normal (○)', en: '✓ All items auto-set to normal (○)', vi: '✓ Tất cả hạng mục tự động đặt là bình thường (○)' },
  '정상': { id: 'OK', en: 'OK', vi: 'Bình thường' },
  '수리요망': { id: 'Perlu perbaikan', en: 'Need repair', vi: 'Cần sửa' },
  '사용불가': { id: 'Tidak layak', en: 'Unusable', vi: 'Không dùng được' },
  '미가동': { id: 'Tidak beroperasi', en: 'Not running', vi: 'Không chạy' },
  '✓ 작업 가능': { id: '✓ Bisa kerja', en: '✓ Ready to work', vi: '✓ Sẵn sàng làm việc' },
  
  // 테이블 헤더
  '사번': { id: 'Kode produk', en: 'Product code', vi: 'Mã sản phẩm' },
  '사번\n(제품코드)': { id: 'Kode produk', en: 'Product code', vi: 'Mã sản phẩm' },
  '제품명': { id: 'Nama produk', en: 'Product name', vi: 'Tên sản phẩm' },
  '품명': { id: 'Nama produk', en: 'Product name', vi: 'Tên sản phẩm' },
  '고객 품번': { id: 'No. pelanggan', en: 'Customer P/N', vi: 'Mã khách hàng' },
  '고객품번': { id: 'No. pelanggan', en: 'Customer P/N', vi: 'Mã khách hàng' },
  '수량': { id: 'Jumlah', en: 'Quantity', vi: 'Số lượng' },
  '생산수량': { id: 'Jumlah produksi', en: 'Production qty', vi: 'Số lượng sản xuất' },
  '불량수량': { id: 'Jumlah cacat', en: 'Defect qty', vi: 'Số lỗi' },
  '포장수량': { id: 'Jumlah kemasan', en: 'Packing qty', vi: 'Số lượng đóng gói' },
  '작업수량': { id: 'Jumlah kerja', en: 'Work qty', vi: 'Số lượng làm' },
  
  // 재단 전용
  '재질명': { id: 'Nama bahan', en: 'Material name', vi: 'Vật liệu' },
  '뱃지 No': { id: 'No. Batch', en: 'Badge No.', vi: 'Badge No.' },
  '재단박스\n수량(개)': { id: 'Kotak\n(pcs)', en: 'Box\ncount' },
  '총재단\n수량(EA)': { id: 'Total\npotong', en: 'Total\ncut qty' },
  '자투리\n발생량(g)': { id: 'Sisa\n(g)', en: 'Scrap\n(g)' },
  '총 재단박스': { id: 'Total kotak', en: 'Total boxes' },
  '총 재단수량': { id: 'Total potong', en: 'Total cut qty' },
  '총 자투리': { id: 'Total sisa', en: 'Total scrap' },
  '작업 건수': { id: 'Jumlah data', en: 'Work count' },
  '선택하세요...': { id: 'Pilih...', en: 'Select...', vi: 'Chọn...' },
  
  // CMB 전용
  '설비 선택': { id: 'Pilih mesin', en: 'Select machine', vi: 'Chọn máy' },
  '총 투입량': { id: 'Total berat', en: 'Total weight' },
  '배합 횟수': { id: 'Jumlah campuran', en: 'Mix count' },
  'LOT No.': { id: 'No. LOT', en: 'LOT No.' },
  
  // 안내 배너
  '안전이 우선입니다. 점검없이 작업금지!': { id: '⚠️ Keselamatan utama. Dilarang kerja tanpa pemeriksaan!', en: '⚠️ Safety first. No work without inspection!', vi: '⚠️ An toàn là trên hết. Không kiểm tra, không làm việc!' },
  
  // 요약
  '입력 행 수': { id: 'Jumlah baris', en: 'Row count', vi: 'Số dòng' },
  '총 작업수량': { id: 'Total kerja', en: 'Total work qty', vi: 'Tổng số lượng làm' },
  '총 포장수량': { id: 'Total kemasan', en: 'Total packing', vi: 'Tổng đóng gói' },
  '작업자 수': { id: 'Jumlah pekerja', en: 'Workers', vi: 'Số công nhân' },
  
  // 특이사항/비고 섹션
  '● 특이사항 / 비고': { id: '● Catatan / Keterangan', en: '● Remarks / Notes', vi: '● Lưu ý / Ghi chú' },
  '● 작업 특이사항 / 비고': { id: '● Catatan kerja / Keterangan', en: '● Work remarks / Notes', vi: '● Lưu ý công việc / Ghi chú' },
  '특이사항이 있으면 입력하세요 (선택)': { id: 'Masukkan catatan jika ada (opsional)', en: 'Enter remarks if any (optional)', vi: 'Nhập lưu ý nếu có (không bắt buộc)' },
  '작업 중 특이사항이 있으면 입력하세요 (선택)': { id: 'Masukkan catatan jika ada (opsional)', en: 'Enter remarks if any (optional)', vi: 'Nhập lưu ý nếu có (không bắt buộc)' },
  '📋 오늘 내 제출 내역': { id: '📋 Riwayat hari ini', en: '📋 My submissions today', vi: '📋 Hôm nay tôi đã gửi' },
  '오늘 내 제출 내역': { id: 'Riwayat hari ini', en: 'My submissions today', vi: 'Hôm nay tôi đã gửi' },
  '오늘 제출한 내역이 없습니다.': { id: 'Belum ada data hari ini.', en: 'No submissions today.', vi: 'Hôm nay chưa gửi gì.' },
  '로딩 중...': { id: 'Memuat...', en: 'Loading...', vi: 'Đang tải...' },
  '사번/항목': { id: 'Kode/Item', en: 'Code/Item', vi: 'Mã/Hạng mục' },
  
  // 작업 특이사항
  '💬 작업 특이사항 / 비고': { id: '💬 Catatan kerja / Keterangan', en: '💬 Work remarks / Notes', vi: '💬 Lưu ý công việc / Ghi chú' },
  '작업 특이사항 / 비고': { id: 'Catatan kerja / Keterangan', en: 'Work remarks / Notes', vi: 'Lưu ý công việc / Ghi chú' },
  '📝 특이사항': { id: '📝 Keterangan', en: '📝 Remarks', vi: '📝 Lưu ý' },
  '📝 전체 특이사항 (선택)': { id: '📝 Catatan keseluruhan (opsional)', en: '📝 Overall remarks (optional)', vi: '📝 Lưu ý chung (không bắt buộc)' },
  
  // 섹션 헤더
  '📋 재단 작업 내역': { id: '📋 Detail Kerja Potong', en: '📋 Cutting Work Details' },
  '📋 작업 내역': { id: '📋 Detail Kerja', en: '📋 Work Details', vi: '📋 Chi tiết công việc' },
  '🔒 안전 점검 완료 필요': { id: '🔒 Perlu pemeriksaan dulu', en: '🔒 Safety check required', vi: '🔒 Cần hoàn tất kiểm tra an toàn' },
  '🔒 안전 점검 완료 후 입력 가능': { id: '🔒 Isi setelah pemeriksaan selesai', en: '🔒 Complete check first', vi: '🔒 Hoàn tất kiểm tra trước khi nhập' },
  '🔒 설비 점검 완료 후 입력 가능': { id: '🔒 Isi setelah pemeriksaan selesai', en: '🔒 Complete check first', vi: '🔒 Hoàn tất kiểm tra máy trước khi nhập' },
  
  // CMB 전용
  '📋 혼련 작업 내역': { id: '📋 Detail Kerja CMB', en: '📋 CMB Work Details' },
  '혼련 Action 내역': { id: 'Detail Aksi CMB', en: 'CMB Action Details' },
  '🌡️ 시간대별 점검': { id: '🌡️ Pemeriksaan per jam', en: '🌡️ Hourly Check' },
  '시간대별 점검': { id: 'Pemeriksaan per jam', en: 'Hourly Check' },
  '📌 MIXING 순서:': { id: '📌 Urutan MIXING:', en: '📌 MIXING Order:' },
  '총 사용량 (재믹싱 제외)': { id: 'Total pemakaian (tanpa remix)', en: 'Total usage (excl. remix)' },
  'BATCH No.': { id: 'No. BATCH', en: 'BATCH No.' },
  '자동부여': { id: 'Otomatis', en: 'Auto' },
  '중량 (Kg)': { id: 'Berat (Kg)', en: 'Weight (Kg)' },
  '중량': { id: 'Berat', en: 'Weight' },
  '재믹싱': { id: 'Remix', en: 'Remix' },
  '평량': { id: 'Timbang', en: 'Weighing' },
  '정상투입': { id: 'Normal', en: 'Normal' },
  '점검 시간': { id: 'Waktu periksa', en: 'Check time' },
  '기준값': { id: 'Standar', en: 'Standard' },
  '에어압력': { id: 'Tekanan udara', en: 'Air pressure', vi: 'Áp suất khí' },
  '니다 온도 (℃)': { id: 'Suhu Kneader (℃)', en: 'Kneader Temp (℃)' },
  '로라 온도 (℃)': { id: 'Suhu Roller (℃)', en: 'Roller Temp (℃)' },
  '입수': { id: 'Masuk', en: 'In' },
  '출수': { id: 'Keluar', en: 'Out' },
  '입수 5~30': { id: 'Masuk 5~30', en: 'In 5~30' },
  '출수 10~35': { id: 'Keluar 10~35', en: 'Out 10~35' },
  '4~6': { id: '4~6', en: '4~6' },
  '(Kg/㎠)': { id: '(Kg/㎠)', en: '(Kg/㎠)' },
  'KNEADER (니더)': { id: 'KNEADER', en: 'KNEADER' },
  'ROLLER (로라)': { id: 'ROLLER', en: 'ROLLER' },
  '냉각기 (칠러)': { id: 'Pendingin (Chiller)', en: 'Chiller' },
  '고무시트 복합재단기': { id: 'Mesin potong komposit', en: 'Composite cutter' },
  '유압절단기': { id: 'Pemotong hidrolik', en: 'Hydraulic cutter' },

  
  // 재단 전용
  '📋 재단 작업 내역': { id: '📋 Detail Kerja Potong', en: '📋 Cutting Work Details' },
  '🔒 안전 점검 완료 필요': { id: '🔒 Pemeriksaan keselamatan diperlukan', en: '🔒 Safety check required', vi: '🔒 Cần hoàn tất kiểm tra an toàn' },
  '재단박스': { id: 'Kotak', en: 'Box' },
  '자투리': { id: 'Sisa', en: 'Scrap' },
  '총 재단박스': { id: 'Total kotak', en: 'Total boxes' },
  '총 재단수량': { id: 'Total potong', en: 'Total cut qty' },
  '총 자투리': { id: 'Total sisa', en: 'Total scrap' },
  '작업 건수': { id: 'Jumlah data', en: 'Work count' },
  
  // 재단 점검항목

  '안전커버 작동': { id: 'Penutup keamanan', en: 'Safety cover', vi: 'Nắp an toàn' },
  
  // 공통 추가
  '(제품코드)': { id: '(Kode produk)', en: '(Product code)' },
  '제품코드 (예:': { id: 'Kode produk (cth:', en: 'Product code (e.g.' },
  
  // 버튼/라벨 추가
  '초기화': { id: 'Reset', en: 'Reset', vi: 'Đặt lại' },
  '개': { id: 'pcs', en: 'pcs', vi: 'cái' },
  '건': { id: 'data', en: 'records', vi: 'mục' },
  '명': { id: 'orang', en: 'people', vi: 'người' },
  'EA': { id: 'EA', en: 'EA' },
  
  // 안내 배너 (CMB)
  '⚠️ 잠깐! 우리 회사 제품의 생명은 우리 공정에서부터 시작입니다. 확인! 확인! 확인!': { id: '⚠️ Perhatian! Kualitas produk dimulai dari proses kita. Periksa! Periksa! Periksa!', en: '⚠️ Attention! Product quality starts from our process. Check! Check! Check!' },
  
  // 점검 상태
  '✓ 작업 가능': { id: '✓ Bisa kerja', en: '✓ Ready', vi: '✓ Sẵn sàng làm việc' },
  '점검 완료': { id: 'Selesai', en: 'Completed', vi: 'Đã kiểm tra' },
  '✓ 점검 완료!': { id: '✓ Selesai!', en: '✓ Completed!', vi: '✓ Đã kiểm tra!' },
  
  // CMB 설비명
  '니더1호': { id: 'Kneader 1', en: 'Kneader 1' },
  '니더2호': { id: 'Kneader 2', en: 'Kneader 2' },
  '니더3호': { id: 'Kneader 3', en: 'Kneader 3' },
  '니더4호': { id: 'Kneader 4', en: 'Kneader 4' },
  
  // 재단 설비명
  '사림 1호': { id: 'Sarim 1', en: 'Sarim 1' },
  '사림 2호': { id: 'Sarim 2', en: 'Sarim 2' },
  '사림 3호': { id: 'Sarim 3', en: 'Sarim 3' },
  '사림 4호': { id: 'Sarim 4', en: 'Sarim 4' },
  '자동재단기 1': { id: 'Mesin potong otomatis 1', en: 'Auto cutter 1' },
  '자동재단기 2': { id: 'Mesin potong otomatis 2', en: 'Auto cutter 2' },
  '폭재단기 1': { id: 'Mesin potong lebar 1', en: 'Width cutter 1' },
  '폭재단기 2': { id: 'Mesin potong lebar 2', en: 'Width cutter 2' },
  
  // CMB 테이블 헤더
  '재질': { id: 'Bahan', en: 'Material' },
  '투입량(Kg)': { id: 'Berat (Kg)', en: 'Weight (Kg)' },
  '배합횟수': { id: 'Campuran', en: 'Mix count' },
  'LOT': { id: 'LOT', en: 'LOT' },
  
  // 재단 점검 항목 추가

  

  // ── 점검항목 번역 (전 공정 통합) ──
  '스위치 작동': { id: 'Sakelar berfungsi', en: 'Switch operation', vi: 'Công tắc hoạt động' },
  '기계작동 원활': { id: 'Mesin berjalan lancar', en: 'Machine runs smoothly', vi: 'Máy chạy êm' },
  '이상음/진동': { id: 'Suara/getaran abnormal', en: 'Abnormal noise / vibration', vi: 'Tiếng ồn/rung bất thường' },
  '조임상태': { id: 'Kekencangan baut', en: 'Bolt & screw tightening', vi: 'Độ siết bu-lông' },
  '조임상태(1~8번)': { id: 'Kekencangan baut (1~8)', en: 'Tightening (1~8)', vi: 'Độ siết (1~8)' },
  '압력 양호': { id: 'Tekanan normal', en: 'Pressure normal', vi: 'Áp suất bình thường' },
  '청결 상태': { id: 'Kebersihan', en: 'Cleanliness', vi: 'Vệ sinh' },
  '청결상태': { id: 'Kebersihan', en: 'Cleanliness', vi: 'Vệ sinh' },
  '비상정지 버튼': { id: 'Tombol darurat', en: 'Emergency stop button', vi: 'Nút dừng khẩn cấp' },
  '칼날 상태': { id: 'Kondisi pisau', en: 'Blade condition', vi: 'Tình trạng lưỡi dao' },
  '모터 이상음': { id: 'Suara motor abnormal', en: 'Motor abnormal noise', vi: 'Tiếng ồn mô-tơ bất thường' },
  '작동유 충만': { id: 'Oli cukup', en: 'Hydraulic oil full', vi: 'Đủ dầu thủy lực' },
  '안전커버 작동': { id: 'Penutup keamanan', en: 'Safety cover', vi: 'Nắp an toàn' },
  '에어압력': { id: 'Tekanan udara', en: 'Air pressure', vi: 'Áp suất khí' },
  '표준온도(20±5℃)': { id: 'Suhu standar (20±5℃)', en: 'Std temp (20±5℃)', vi: 'Nhiệt độ chuẩn (20±5℃)' },
  '순환/칠러펌프': { id: 'Pompa sirkulasi/chiller', en: 'Circulation/chiller pump', vi: 'Bơm tuần hoàn/chiller' },
  '압력(고/저/유)': { id: 'Tekanan (tinggi/rendah/oli)', en: 'Pressure (high/low/oil)', vi: 'Áp suất (cao/thấp/dầu)' },
  '누수 확인': { id: 'Cek kebocoran', en: 'Leakage check', vi: 'Kiểm tra rò rỉ nước' },
  '주모터 작동': { id: 'Motor utama', en: 'Main motor', vi: 'Mô-tơ chính' },
  '오일량(50%이상)': { id: 'Oli (min 50%)', en: 'Oil level (min 50%)', vi: 'Mức dầu (trên 50%)' },
  '절단기 압력(3~5kgf)': { id: 'Tekanan pemotong (3~5kgf)', en: 'Cutter pressure (3~5kgf)', vi: 'Áp suất máy cắt (3~5kgf)' },
  '냉각수 자동온도': { id: 'Suhu air pendingin otomatis', en: 'Auto cooling water temp', vi: 'Nhiệt độ nước làm mát tự động' },
  '경보 작동': { id: 'Alarm berfungsi', en: 'Alarm works', vi: 'Báo động hoạt động' },

  // 점검 placeholder
  '이상 시 입력': { id: 'Jika ada masalah', en: 'If abnormal', vi: 'Nhập khi bất thường' },
  
  // 범례
  '범례 (클릭 시 전체 적용):': { id: 'Legenda (klik untuk semua):', en: 'Legend (click to apply all):', vi: 'Chú giải (bấm để áp dụng tất cả):' },
  
  // 점검 항목 (재단)

  '칼날 상태': { id: 'Kondisi pisau', en: 'Blade condition', vi: 'Tình trạng lưỡi dao' },
  '모터 이상음': { id: 'Suara motor abnormal', en: 'Motor abnormal noise', vi: 'Tiếng ồn mô-tơ bất thường' },
  '작동유 충만': { id: 'Oli cukup', en: 'Hydraulic oil full', vi: 'Đủ dầu thủy lực' },
  '안전커버 작동': { id: 'Penutup keamanan', en: 'Safety cover', vi: 'Nắp an toàn' },
  '에어압력': { id: 'Tekanan udara', en: 'Air pressure', vi: 'Áp suất khí' },
  '청결 상태': { id: 'Kebersihan', en: 'Cleanliness', vi: 'Vệ sinh' },
  '비상정지 버튼': { id: 'Tombol darurat', en: 'Emergency stop', vi: 'Nút dừng khẩn cấp' },
  
  // 점검 항목 (CMB)
  '구동모터 이상유무': { id: 'Motor penggerak normal', en: 'Drive motor check', vi: 'Mô-tơ dẫn động' },
  '유압력 상태': { id: 'Tekanan hidrolik', en: 'Hydraulic pressure', vi: 'Áp suất thủy lực' },
  '냉각수 순환': { id: 'Sirkulasi air pendingin', en: 'Cooling water', vi: 'Tuần hoàn nước làm mát' },
  '로터 상태': { id: 'Kondisi rotor', en: 'Rotor condition', vi: 'Tình trạng rô-to' },
  '투입구 상태': { id: 'Kondisi hopper', en: 'Hopper condition', vi: 'Tình trạng phễu nạp' },
  '온도조절기 작동': { id: 'Pengatur suhu', en: 'Temp controller', vi: 'Bộ điều khiển nhiệt' },
  '청결상태': { id: 'Kebersihan', en: 'Cleanliness', vi: 'Vệ sinh' },
};

function autoTranslatePage() {
  const lang = getCurrentLang();
  if (lang === 'ko') return;
  
  // 1. 모든 요소의 직접 텍스트 교체
  const elements = document.querySelectorAll('label, th, td, span, button, option, h2, h1, h3, a');
  elements.forEach(el => {
    // langSelector 내부는 건너뛰기 (언어 변경 드롭다운 보호)
    if (el.closest('#langSelector')) return;
    // select 자체는 건너뛰기 (option만 처리)
    if (el.tagName === 'SELECT') return;
    // 자식에 input/select/textarea가 있으면 건너뛰기
    if (el.querySelector('input,select,textarea,table')) return;
    // 자식 요소가 많은 복합 요소는 건너뛰기
    if (el.children.length > 3) return;
    
    const text = el.textContent.trim();
    if (!text || text.length > 80) return;
    
    // 정확히 매칭
    if (AUTO_TRANSLATE[text] && i18nPick(AUTO_TRANSLATE[text], lang)) {
      const before = el.textContent.match(/^(\s*)/)[0];
      const after = el.textContent.match(/(\s*)$/)[0];
      el.textContent = before + i18nPick(AUTO_TRANSLATE[text], lang) + after;
      return;
    }
    
    // 자식이 없는 순수 텍스트 요소에서 부분 매칭 시도
    if (el.children.length === 0 && el.tagName !== 'OPTION') {
      let changed = text;
      for (const [ko, trans] of Object.entries(AUTO_TRANSLATE)) {
        if (i18nPick(trans, lang) && ko.length >= 2 && changed.includes(ko)) {
          changed = changed.replace(ko, i18nPick(trans, lang));
        }
      }
      if (changed !== text) {
        el.textContent = changed;
      }
    }
  });
  
  // 2. div 요소 중 직접 텍스트만 가진 것 처리
  document.querySelectorAll('div').forEach(el => {
    if (el.closest('#langSelector')) return;
    if (el.children.length > 0) return;
    const text = el.textContent.trim();
    if (!text || text.length > 80) return;
    if (AUTO_TRANSLATE[text] && i18nPick(AUTO_TRANSLATE[text], lang)) {
      el.textContent = i18nPick(AUTO_TRANSLATE[text], lang);
    }
  });
  
  // 3. placeholder 번역
  const placeholderMap = {
    '사번입력': { id: 'Kode produk', en: 'Product code', vi: 'Mã sản phẩm' },
    '제품코드 (예: 502': { id: 'Kode produk (cth: 502', en: 'Product code (e.g. 502', vi: 'Mã sản phẩm (vd: 502' },
    '제품코드': { id: 'Kode produk', en: 'Product code', vi: 'Mã sản phẩm' },
    '뱃지 No': { id: 'No. Batch', en: 'Badge No.', vi: 'Badge No.' },
    'Batch No.': { id: 'No. Batch', en: 'Batch No.', vi: 'Batch No.' },
    '이상 시 입력': { id: 'Jika ada masalah', en: 'If abnormal', vi: 'Nhập khi bất thường' },
    '오늘 작업 중 특이사항을 입력하세요': { id: 'Masukkan catatan hari ini', en: 'Enter today\'s remarks', vi: 'Nhập lưu ý trong ca làm việc hôm nay' },
    '작업 중 특이사항이 있으면 입력하세요': { id: 'Masukkan catatan jika ada', en: 'Enter remarks if any', vi: 'Nhập lưu ý nếu có' },
    '특이사항이 있으면 입력하세요': { id: 'Masukkan catatan jika ada', en: 'Enter remarks if any', vi: 'Nhập lưu ý nếu có' },
    '설비점검 시 발견한 전체 특이사항을 입력하세요': { id: 'Masukkan catatan pemeriksaan', en: 'Enter inspection remarks', vi: 'Nhập lưu ý phát hiện khi kiểm tra máy' },
    '설비점검 시 발견한': { id: 'Catatan pemeriksaan', en: 'Inspection remarks', vi: 'Lưu ý kiểm tra máy' },
    '선택하세요': { id: 'Pilih', en: 'Select', vi: 'Chọn' },
  };
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
    const ph = el.placeholder;
    for (const [ko, trans] of Object.entries(placeholderMap)) {
      if (ph.includes(ko) && i18nPick(trans, lang)) {
        el.placeholder = el.placeholder.replace(ko, i18nPick(trans, lang));
      }
    }
  });
  
  // 4. select option 번역 (langSelector 제외)
  document.querySelectorAll('select').forEach(sel => {
    if (sel.closest('#langSelector')) return;
    sel.querySelectorAll('option').forEach(opt => {
      const text = opt.textContent.trim();
      if (AUTO_TRANSLATE[text] && i18nPick(AUTO_TRANSLATE[text], lang)) {
        opt.textContent = i18nPick(AUTO_TRANSLATE[text], lang);
      }
    });
  });
}

// 사용법: <span data-i18n="common.submit">제출하기</span>
function applyI18N() {
  const lang = getCurrentLang();
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const [section, key] = el.dataset.i18n.split('.');
    const text = t(section, key);
    if (text) {
      if ((el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') && el.type !== 'button' && el.type !== 'submit') {
        el.placeholder = text;
      } else if (el.tagName === 'OPTION') {
        el.textContent = text;
      } else {
        el.textContent = text;
      }
    }
  });

  // title도 번역
  const titleEl = document.querySelector('[data-i18n-title]');
  if (titleEl) {
    const [section, key] = titleEl.dataset.i18nTitle.split('.');
    document.title = t(section, key) + ' - HKHT';
  }
  
  // 자동 번역 (data-i18n 없는 요소도 처리)
  autoTranslatePage();
}

// 언어 변경 함수 (설정 페이지나 드롭다운에서 호출)
function setLanguage(lang) {
  localStorage.setItem('hkht_lang', lang);
  
  // DB에도 저장 (로그인된 사용자)
  try {
    const dbI18n = window.supabase.createClient(
      'https://vpaixxlhzkwtgcllimvn.supabase.co',
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZwYWl4eGxoemt3dGdjbGxpbXZuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzYzNzk4NjMsImV4cCI6MjA5MTk1NTg2M30.V8Bj0cMbM0E2TFhklYYa7TM-vO6Fi70ctACA7uUf4Ig'
    );
    dbI18n.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        dbI18n.from('users').update({ language: lang }).eq('auth_user_id', session.user.id).then(() => {});
      }
    });
  } catch(e) { console.log('언어 DB 저장 스킵:', e); }
  
  applyI18N();
}

// 언어 선택 드롭다운 생성 (상단 바에 삽입용)
function createLangSelector(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;
  
  const lang = getCurrentLang();
  const options = [
    { code: 'ko', label: '🇰🇷 한국어' },
    { code: 'id', label: '🇮🇩 Indonesia' },
    { code: 'en', label: '🇬🇧 English' },
    { code: 'vi', label: '🇻🇳 Tiếng Việt' }
  ];

  const sel = document.createElement('select');
  sel.style.cssText = 'padding:6px 10px;border:1px solid #e0e4ed;border-radius:6px;font-size:12px;background:#f0f3f9;cursor:pointer;color:#333';
  sel.onchange = function() { setLanguage(this.value); location.reload(); };
  
  options.forEach(opt => {
    const o = document.createElement('option');
    o.value = opt.code;
    o.textContent = opt.label;
    if (opt.code === lang) o.selected = true;
    sel.appendChild(o);
  });
  
  container.appendChild(sel);
}
