// Đặt tất cả hàm trong một đối tượng chung (Global Object) để dễ quản lý.
var TienIchChung = TienIchChung || {};

/**
 * Xử lý chức năng tìm kiếm cơ bản: Lọc và ẩn/hiện các phần tử dựa trên từ khóa.
 * Yêu cầu: Cần nhúng thư viện jQuery trước file này.
 *
 * @param {string} oNhapSelector - Selector của ô input nhập từ khóa (jQuery selector).
 * @param {string} khoiMucTieuSelector - Selector của khối lớn chứa tất cả các mục cần lọc (jQuery selector).
 * @param {string} mucTieuSelector - Selector của từng mục con cần được ẩn/hiện (jQuery selector).
 */
TienIchChung.xuLyTimKiemChung = function(oNhapSelector, khoiMucTieuSelector, mucTieuSelector) {
    // 1. Khai báo biến (Dùng 'var' theo chuẩn ES5)
    var $khoiMucTieu = $(khoiMucTieuSelector);
    var $oNhap = $(oNhapSelector);

    // 2. Kiểm tra phần tử (Sửa lỗi logic kiểm tra ban đầu)
    if ($oNhap.length === 0 || $khoiMucTieu.length === 0) {
        console.error("[Tìm Kiếm] Không tìm thấy phần tử nhập (" + oNhapSelector + ") hoặc khối mục tiêu (" + khoiMucTieuSelector + ").");
        return;
    }

    // 3. Định nghĩa hàm lọc (Dùng 'function' và jQuery)
    var locVanBan = function() {
        var tuKhoa = $oNhap.val().trim().toLowerCase();
        var soLuongHienThi = 0;

        // Lấy tất cả các mục tiêu con bên trong khối mục tiêu
        var $cacMucTieu = $khoiMucTieu.find(mucTieuSelector);

        $cacMucTieu.each(function() {
            var $mucTieu = $(this);
            // Lấy nội dung văn bản của mục tiêu
            var noiDungMucTieu = $mucTieu.text().toLowerCase();

            if (noiDungMucTieu.indexOf(tuKhoa) !== -1) {
                $mucTieu.show(); // Hiển thị bằng jQuery
                soLuongHienThi++;
            } else {
                $mucTieu.hide(); // Ẩn bằng jQuery
            }
        });

        console.log("[Tìm Kiếm] Đã tìm thấy " + soLuongHienThi + " mục khớp với từ khóa: \"" + tuKhoa + "\"");
    };

    // 4. Gắn sự kiện (Dùng jQuery .on() cho sự kiện 'input')
    $oNhap.on('input', locVanBan);

    console.log("[Tìm Kiếm] Đã khởi tạo lắng nghe cho ô nhập: " + oNhapSelector);
};

TienIchChung.khoiTaoCarousel = function(containerSelector, tuyChonBoSung) {
    // 1. Kiểm tra thư viện (Không dùng typeof Swiper, mà dùng Window object)
    if (typeof window.Swiper === "undefined") {
        console.error("[KhoiTaoCarousel] Lỗi: Không tìm thấy thư viện Swiper. Vui lòng nhúng file JS của thư viện.");
        return;
    }

    // 2. Khai báo biến
    var $container = $(containerSelector);

    // 3. Kiểm tra phần tử
    if ($container.length === 0) {
        // Sửa lỗi: Nếu không tìm thấy, chỉ cảnh báo, không tiếp tục khởi tạo
        console.error("[Carousel] Không tìm thấy khối: " + containerSelector);
        return;
    }
    
    // 4. Định nghĩa cấu hình
    console.log("[Carousel] Bắt đầu khởi tạo slider cho khối: " + containerSelector);
    
    var tuyChonMacDinh = {
        loop: true,
        spaceBetween: 20,
        slidesPerView: 1,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false
        },
        // Sửa navigator thành navigation theo chuẩn Swiper và dùng jQuery tìm selector
        navigation: {
            nextEl: $container.find('.NutChuyen.AnhSau')[0], // [0] để lấy DOM element gốc
            prevEl: $container.find('.NutChuyen.AnhTruoc')[0] // [0] để lấy DOM element gốc
        }
    };
    
    // 5. Kết hợp cấu hình (Không dùng spread operator, mà dùng jQuery.extend)
    var tuyChonCuoiCung = $.extend({}, tuyChonMacDinh, tuyChonBoSung);

    // 6. Khởi tạo Swiper
    var slider = new window.Swiper($container[0], tuyChonCuoiCung); // [0] để lấy DOM element gốc

    console.log("[Carousel] Khởi tạo thành công cho khối: " + containerSelector);
};

TienIchChung.xuLyChuyenTab = function(nutTabSelector, classHoatDong) {
    var $cacNutTab = $(nutTabSelector);

    if($cacNutTab.length === 0){
        console.error("[XuLyChuyenTab] Không tìm thấy khối: " + nutTabSelector);
        return;
    }

    $cacNutTab.on('click', function(e){
        var $nutHienTai = $(this);
        var idMucTieu = $nutHienTai.data('target');

        e.preventDefault();

        $cacNutTab.removeClass(classHoatDong);
        $nutHienTai.addClass(classHoatDong);

        var $khoiCha = $nutHienTai.closest('.KhoiChuaTab');
        if($khoiCha.length === 0){
            console.error("[XuLyChuyenTab] Không tìm thấy khối: " + '.KhoiChuaTab');
            return;
        }

        $khoiCha.find('.NoiDungTab').hide();
        $(idMucTieu).show();

        console.log("[XuLyChuyenTab] Chuyển tab: " + idMucTieu);
    });

    $cacNutTab.filter('.' + classHoatDong).trigger('click');
};

TienIchChung.xuLyMenuDiDong = function(nutMenuSelector, menuSelector, classMoMenu) {
    var $nutMenu = $(nutMenuSelector);
    var $menu = $(menuSelector);
    var $body = $('body'); 

    if($nutMenu.length === 0){
        console.error("[XuLyMenuDiDong] Không tìm thấy khối: " + nutMenuSelector);
        return;
    }

    $nutMenu.on('click', function(e){
        e.preventDefault();

        $body.toggleClass(classMoMenu);

        var trangThai = $body.hasClass(classMoMenu) ? 'Mo' : 'Dong';
        console.log("[XuLyMenuDiDong] Trang thai menu: " + trangThai); 
    });
};

TienIchChung.xuLyDemNguoc = function(thoiDiemKetThuc, khoiHienThiSelector){
    var thoiGianKetThuc = new Date(thoiDiemKetThuc).getTime();
    var khoiHienThi = $(khoiHienThiSelector);

    if($khoiHienThi.length === 0 || isNaN(thoiGianKetThuc)){
        console.error("[XuLyDemNguoc] Không tìm thấy khối: " + khoiHienThiSelector);
        return;
    }

    var capNhapDongHo = function(){
        var thoiGianHienTai = new Date().getTime();
        var khoangThoiGian = thoiGianKetThuc - thoiGianHienTai;

        if(khoangThoiGian < 0){
            clearInterval(demNguocInterval);
            $khoiHienThi.html("<span>Da ket thuc</span>");
            console.log("[XuLyDemNguoc] Thoi gian ket thuc");
            return;
        }

        var ngay = Math.floor(khoangThoiGian / (1000 * 60 * 60 * 24));
        var gio = Math.floor((khoangThoiGian % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        var phut = Math.floor((khoangThoiGian % (1000 * 60 * 60)) / (1000 * 60));
        var giay = Math.floor((khoangThoiGian % (1000 * 60)) / 1000);

        var dinhDangSo = function(so){
            return (so < 10) ? ("0" + so) : so;
        };

        var $thanhDem = $khoiHienThi.find('.ThanhDem');

        if($thanhDem.length >= 4){
            $($thanhDem[0]).contents().filter(function(){ return this.nodeType === 3; }).first().replaceWith(dinhDangSo(ngay));
            $($thanhDem[1]).contents().filter(function(){ return this.nodeType === 3; }).first().replaceWith(dinhDangSo(gio));
            $($thanhDem[2]).contents().filter(function(){ return this.nodeType === 3; }).first().replaceWith(dinhDangSo(phut));
            $($thanhDem[3]).contents().filter(function(){ return this.nodeType === 3; }).first().replaceWith(dinhDangSo(giay));
        }else{
            $khoiHienThi.text(dinhDangSo(ngay) + "d" + dinhDangSo(gio) + "h" + dinhDangSo(phut) + "m" + dinhDangSo(giay) + "s");
        }
    };
    capNhapDongHo();
    var demNguocInterval = setInterval(capNhapDongHo, 1000);

    console.log("[XuLyDemNguoc] Dem nguoc: " + thoiDiemKetThuc);
};

TienIchChung.xuLyQuayLaiDauTrang = function(nutQuayLaiSelector, nguongCuon){
    var nutQuayLai = $(nutQuayLaiSelector);

    if(nutQuayLai.length === 0){
        console.error("[XuLyQuayLaiDauTrang] Không tìm thấy khối: " + nutQuayLaiSelector);
        return;
    }

    $(window).on('scroll',function(){
        var viTriCuon = $(window).scrollTop();

        if (viTriCuon > nguongCuon){
            if($nutQuayLai.is(':hidden')){
                $nutQuayLai.fadeIn();
            }
        }else{
            $nutQuayLai.fadeOut(300);
        }
    });
}

TienIchChung.xuLySoNhay = function(khoiChaSelector, mucTieuSoSelector) {
    var $khoiCha = $(khoiChaSelector);
    
    // 1. Kiểm tra phần tử
    if ($khoiCha.length === 0) {
        console.error("[Số Nhảy] Lỗi: Không tìm thấy khối cha: " + khoiChaSelector);
        return;
    }

    var daKichHoat = false; // Biến cờ để đảm bảo hiệu ứng chỉ chạy 1 lần
    
    // 2. Định nghĩa hàm đếm
    var demSo = function($mucTieu, giaTriKetThuc, thoiGian) {
        $({ countNum: $mucTieu.text().replace(/\D/g, '') || 0 }).animate({ countNum: giaTriKetThuc }, {
            duration: thoiGian,
            easing: 'swing',
            step: function() {
                // Cập nhật giá trị hiển thị (dùng Math.floor để đảm bảo số nguyên)
                var giaTriMoi = Math.floor(this.countNum);
                
                // Giữ lại ký tự không phải số (ví dụ: "Tỷ", "+")
                var chuoiGoc = $mucTieu.data('chuoiGoc');
                if (!chuoiGoc) {
                    chuoiGoc = $mucTieu.text();
                    $mucTieu.data('chuoiGoc', chuoiGoc);
                }
                
                // Thay thế giá trị số trong chuỗi gốc (giữ lại dấu phẩy, đơn vị)
                var chuoiCuoi = chuoiGoc.replace(/[\d,]+/, giaTriMoi.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")); // Thêm dấu phẩy cho số lớn
                
                $mucTieu.text(chuoiCuoi);
            },
            complete: function() {
                // Đảm bảo giá trị cuối cùng chính xác và giữ lại định dạng gốc
                var chuoiGoc = $mucTieu.data('chuoiGoc');
                 if (chuoiGoc) {
                    $mucTieu.text(chuoiGoc);
                } else {
                    $mucTieu.text(giaTriKetThuc.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
                }
            }
        });
    };

    // 3. Xử lý sự kiện cuộn trang (Scroll Event)
    $(window).on('scroll', function() {
        // Kiểm tra nếu khối cha đã lọt vào viewport và chưa được kích hoạt
        if (!daKichHoat && ($khoiCha.offset().top - $(window).scrollTop() < $(window).height() - 100)) {
            daKichHoat = true; // Đánh dấu đã kích hoạt
            
            $khoiCha.find(mucTieuSoSelector).each(function() {
                var $mucTieu = $(this);
                // Lấy giá trị mục tiêu từ thuộc tính data-target (chỉ lấy số)
                var giaTriKetThuc = parseInt($mucTieu.data('target').replace(/\D/g, '')); 
                
                if (!isNaN(giaTriKetThuc)) {
                    demSo($mucTieu, giaTriKetThuc, 2000); // 2000ms là 2 giây đếm
                }
            });
        }
    }).trigger('scroll'); // Kích hoạt sự kiện cuộn một lần khi load trang
    
    console.log("[Số Nhảy] Đã khởi tạo chức năng đếm số cho: " + khoiChaSelector);
};


TienIchChung.xuLyStickyHeader = function(headerSelector, classSticky, nguongCuon) {
    var $header = $(headerSelector);
    var viTriBanDau;

    // 1. Kiểm tra phần tử
    if ($header.length === 0) {
        console.error("[Sticky Header] Lỗi: Không tìm thấy header theo selector: " + headerSelector);
        return;
    }

    // Lấy vị trí top ban đầu của header sau khi DOM đã sẵn sàng
    // Dùng setTimeout để đảm bảo các yếu tố khác đã tải xong
    setTimeout(function() {
        viTriBanDau = $header.offset().top; 
        console.log("[Sticky Header] Vị trí ban đầu được thiết lập ở: " + viTriBanDau + "px.");
    }, 100); 

    // 2. Xử lý sự kiện cuộn trang (Scroll Event)
    $(window).on('scroll', function() {
        // Lấy vị trí cuộn hiện tại của cửa sổ
        var viTriCuon = $(window).scrollTop(); 

        if (viTriCuon > nguongCuon) {
            // Kiểm tra và thêm class Sticky
            if (!$header.hasClass(classSticky)) {
                $header.addClass(classSticky);
                // Tùy chọn: Thêm padding-top vào body để tránh nội dung nhảy
                $('body').css('padding-top', $header.outerHeight() + 'px');
            }
        } else {
            // Kiểm tra và loại bỏ class Sticky
            if ($header.hasClass(classSticky)) {
                $header.removeClass(classSticky);
                // Loại bỏ padding-top
                $('body').css('padding-top', 0);
            }
        }
    }).trigger('scroll'); // Kích hoạt sự kiện cuộn một lần khi load trang để kiểm tra vị trí ban đầu

    console.log("[Sticky Header] Đã khởi tạo chức năng.");
};

var kiemTraEmail = function(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
};

TienIchChung.xuLyValidationForm = function(formSelector, quyTacValidation) {
    var $form = $(formSelector);

    if ($form.length === 0) {
        console.error("[Validation Form] Lỗi: Không tìm thấy form theo selector: " + formSelector);
        return;
    }

    $form.on('submit', function(e) {
        e.preventDefault();

        var hopLe = true;
        var $formHienTai = $(this);

        for (var inputSelector in quyTacValidation) {
            if(quyTacValidation.hasOwnProperty(inputSelector)){
                var $input = $formHienTai.find(inputSelector);
                var quyTac = quyTacValidation[inputSelector];
                var giaTri = $input.val().trim();
                var thongBao = quyTac.thongBao;
                
                $input.removeClass('error');
                $input.next('.thongBao').remove();

                if(quyTac.batBuoc && giaTri === ''){
                    hopLe = false;
                    hienThiLoi($input, thongBao);
                    continue;
                }

                if(quyTac.kieu === 'email' && !kiemTraEmail(giaTri)){
                    hopLe = false;
                    hienThiLoi($input, thongBao);
                    continue;
                }

                if(quyTac.kieu === 'so' && isNaN(giaTri)){
                    hopLe = false;
                    hienThiLoi($input, thongBao);
                    continue;
                }
            }
        }

        if(!hopLe){
            e.preventDefault();
            console.log("[Validation Form] Lỗi: Văn bản không hợp lệ.");
            return;
        }else{
            console.log("[Validation Form] Văn bản hợp lệ.");
        }
    });

    var hienThiLoi = function($input, thongBao) {
        var $thongBao = $('<div class="thongBao">' + thongBao + '</div>');
        $input.addClass('error');
        $input.after($thongBao);
    };
    console.log("[Validation Form] Đã khởi tạo chức năng.");
};

