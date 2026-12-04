# A Little Date for Us

Một hành trình sinh nhật 4 chương (tiếng Việt, giao diện "Midnight Sparkle & Warm Candlelight") dẫn tới lời mời đi ăn tối.
Next.js 14 · TypeScript · Tailwind · Framer Motion · static export (Vercel hoặc GitHub Pages).

## Hành trình
1. **Mật mã** → màn khoá kính mờ (`access.codes`).
2. **Chương 1** – bầu trời sao, bật nhạc, *giữ 2 giây* để thắp sáng.
3. **Chương 2** – ước một điều bên hai ngọn nến, *kéo dải ruy băng lên* (hoặc chạm) để mở hộp quà → tấm thiệp mời bay ra + pháo hoa + nhạc sinh nhật + lời chúc.
4. **Chương 3** – polaroid (chạm lật, lướt đổi), 3 hộp quà bí ẩn (mỗi hộp là một câu hỏi: chuyến du lịch, món đồ muốn mua, điều muốn thực hiện), thẻ cào bí mật (địa điểm / dress code / giờ đón).
5. **Chương 4** – lời mời: nút Từ chối / Để suy nghĩ trốn tay, nút Đồng ý to dần → chọn gu → **Birthday Golden Pass** (đếm ngược, tải PNG, thêm lịch).

## Chỉnh nội dung
- `src/config/site.ts` – ngày giờ, tên, **thông tin thẻ cào (`secret`)**, polaroid (`keepsakes`), mật mã, email nhận kết quả, nhạc (`music`). Mục có ✎ là nội dung mẫu cần sửa.
- `src/config/copy.ts` – toàn bộ lời thoại.
- Polaroid mặc định là cảnh hoạt hình chibi (`scene`); muốn dùng ảnh thật thì bỏ vào `public/memories/` rồi điền `src` trong `keepsakes`. Nhạc riêng: bỏ mp3 vào `public/music/` rồi thêm `{ title, src: "/music/ten.mp3" }` vào `music.tracks` (phát lần lượt, có nút chuyển bài). Mặc định là nhạc hộp tự tạo (Jingle Bells, Silent Night, We Wish You a Merry Christmas, Happy Birthday). Nhạc tự bật ở lần chạm đầu tiên vì trình duyệt không cho phát tiếng trước khi người dùng chạm.
- Chơi lại từ đầu trên máy anh: mở `/?key=<key>&reset=1` (xoá tiến trình đã lưu trên máy đó).
- Đổi `preview.key`, rồi mở `/?key=<key>` để thấy trạng thái gửi mail ở Golden Pass.

## Email
Câu trả lời + "bản năng đầu tiên" (nút em với tay trước, cách thổi nến, thứ tự mở hộp, số lần nút trốn…) gửi qua FormSubmit, tự thử lại âm thầm. Lần đầu cần bấm link kích hoạt trong mail.

## Chạy / deploy
```bash
npm install
npm run dev
GITHUB_PAGES= npx next build   # xuất ra out/
```
GitHub Pages: workflow `.github/workflows/deploy.yml` (Settings → Pages → Source: GitHub Actions). Vercel: import repo, không cần cấu hình.
