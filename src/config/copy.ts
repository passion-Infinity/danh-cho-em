/**
 * Toàn bộ lời thoại tiếng Việt. Sửa thoải mái.
 * Tên/biệt danh: để trống trong siteConfig.names thì dùng "em" / "anh".
 */
export const copy = {
  music: { on: "Tắt nhạc", off: "Bật nhạc" },
  lock: {
    eyebrow: "Dành riêng cho một người",
    headline: "Lá thư này cần một mật mã",
    sub: "Mật mã anh đã nhắn riêng cho em.",
    placeholder: "Nhập mật mã",
    button: "Mở khóa",
    hint: "Gợi ý: ngày anh xin được làm tài xế của em (ngày và tháng, bốn số).",
    wrong: [
      "Chưa đúng rồi, em thử lại nhé.",
      "Gần đúng rồi đó, em thử thêm một lần nữa nhé.",
      "Anh cho em xin một gợi ý nhé.",
      "Gợi ý nằm ngay bên dưới.",
    ],
    success: "Đã mở khóa.",
  },
  ritual: {
    envTitle: "Gửi Huê — Một lá thư đến sớm trước giờ G",
    envFrom: "Người gửi: Anh Danh",
    envHint: "Chạm vào con dấu sáp để mở thư",
    sealLabel: "Mở thư",
    postmark: "GỬI RIÊNG CHO HUÊ",
    greeting: "Huê thương,",
    message: {
      before: [
        "Cảm ơn em vì đã có mặt trên đời, đã lớn lên thật dịu dàng, rạng rỡ và chọn bước vào cuộc đời anh.",
        "Mấy ngày nay anh cứ đếm thầm từng nhịp để chờ đón tuổi mới cùng em. Lá thư này anh gửi trước một bước, để em biết rằng phía trước ngưỡng cửa tuổi mới, đã có anh đứng chờ sẵn ở đó rồi.",
        "Mọi điều em mong ước trong tuổi mới này, anh đều muốn ở bên và cùng em biến thành hiện thực. Còn bây giờ, đi cùng anh thêm một bước nhỏ nữa nha.",
      ],
      today: [
        "Cảm ơn em vì đã có mặt trên đời, đã lớn lên thật dịu dàng, rạng rỡ và chọn bước vào cuộc đời anh.",
        "Mấy ngày nay anh cứ đếm thầm từng nhịp, và hôm nay anh được đón tuổi mới cùng em rồi. Lá thư này anh trao tận tay, để em biết rằng phía trước ngưỡng cửa tuổi mới, đã có anh đứng chờ sẵn ở đó.",
        "Mọi điều em mong ước trong tuổi mới này, anh đều muốn ở bên và cùng em biến thành hiện thực. Còn bây giờ, đi cùng anh thêm một bước nhỏ nữa nha.",
      ],
      after: [
        "Cảm ơn em vì đã có mặt trên đời, đã lớn lên thật dịu dàng, rạng rỡ và chọn bước vào cuộc đời anh.",
        "Lá thư này đến muộn một bước, nhưng điều anh muốn nói thì vẫn nguyên: phía trước ngưỡng cửa tuổi mới, đã có anh đứng chờ sẵn ở đó rồi.",
        "Mọi điều em mong ước trong tuổi mới này, anh đều muốn ở bên và cùng em biến thành hiện thực. Còn bây giờ, đi cùng anh thêm một bước nhỏ nữa nha.",
      ],
    },
    next: "Mở tiếp phần bí mật",
  },
  game: {
    eyebrow: "Phần bí mật",
    title: "Anh lo hết rồi, em chọn cho vui",
    intro:
      "Thật ra mọi thứ cho ngày đặc biệt sắp tới, anh đã âm thầm chuẩn bị và chốt lịch hết rồi. Nhưng trước khi mở tấm vé cuối cùng, anh muốn thử xem hai đứa mình có hiểu ý nhau không. Em cứ chọn cho vui theo đúng ý thích của em lúc này nha.",
    start: "Bắt đầu",
    step: (i: number, n: number) => `${i} / ${n}`,
    next: "Tiếp theo",
    lock: "Mở tấm vé dành riêng cho em",
    needPick: "Em chọn một điều, hoặc tự viết, rồi mình qua tiếp nha.",
    pickHint: "Chọn tối đa hai, hoặc tự viết",
  },
  ticket: {
    eyebrow: "Tấm vé cuối cùng",
    stamp: "DÀNH RIÊNG CHO HUÊ",
    kicker: "Thư mời",
    title: "Một buổi hẹn mừng tuổi mới của Huê",
    when: "Thời gian",
    where: "Điểm hẹn",
    dress: "Trang phục",
    confirm: "Em đồng ý, hẹn gặp anh Danh",
    confirmHint: "Chạm để giữ chỗ cho tấm vé này",
    stamped: "ĐÃ XÁC NHẬN",
    done: "Tấm vé đã được giữ chỗ. Anh Danh sẽ qua đón Huê đúng giờ nhé.",
    countdown: "Còn lại đến buổi hẹn",
    started: "Đến giờ rồi. Anh đang đứng chờ em trước cửa.",
    copyMsg: "Sao chép lời nhắn gửi anh",
    copied: "Đã sao chép. Em dán vào tin nhắn gửi anh nhé.",
    copyFail: "Máy không cho sao chép, em giữ chặt dòng chữ này để chép nhé:",
    reply: "Anh Danh ơi, em đồng ý. Hẹn gặp anh đúng giờ nhé.",
    download: "Lưu tấm vé",
    calendar: "Thêm vào lịch",
    saved: "Đã lưu. Em xem trong mục tải xuống nhé.",
    storageWarning: "Máy này không nhớ được lựa chọn của em, em chụp màn hình giữ lại nhé.",
  },
  calendarEvent: {
    title: "Buổi hẹn mừng tuổi mới cùng anh Danh",
    alarm: "Tối nay là buổi hẹn của mình",
  },
} as const;
