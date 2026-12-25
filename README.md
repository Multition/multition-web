# Multition Web

Landing page của Multition: giúp học sinh, sinh viên khám phá cuộc thi và tìm đồng đội qua kỹ năng, mục tiêu, lịch rảnh và hồ sơ năng lực.

**WE connect, YOU collab**

Trang giới thiệu Multition mặc định bằng tiếng Anh. Nút EN/VI chuyển ngôn ngữ và lưu lựa chọn trong trình duyệt. Trên desktop, ảnh prototype thay đổi theo mục tính năng đang đọc. Trên mobile, mỗi tính năng có ảnh riêng. “Try the demo” mở prototype Figma.

## Chạy local

Yêu cầu Node.js 22 trở lên.

```bash
npm ci
npm run dev
```

Landing page chạy độc lập, không cần API hay file `.env`.

```bash
npm run typecheck
npm run lint
npm run build
npm run preview
```

## Chỉnh nội dung

- `src/content.ts`: nội dung VI/EN và lưu ngôn ngữ.
- `src/App.tsx`: bố cục, điều hướng và hỏi đáp.
- `src/components/Showcase.tsx`: hành trình qua năm màn hình prototype.
- `src/site.ts`: URL Figma, prototype, GitHub và Behance.
- `src/index.css`: typography, màu sắc, focus và reduced motion.
- `src/App.css`: bố cục responsive và hiệu ứng.
- `public/images/`: ảnh màn hình xuất từ prototype Figma của nhóm.
- `public/multition-logo.svg`: logo bắt tay đã được nhóm duyệt.

Footer dẫn đến [case study Multition trên Behance](https://www.behance.net/gallery/258713943/Multition-Mobile-UIUX-case-study). URL được cấu hình tại `links.behance` trong `src/site.ts`.

## Build và hosting

Landing page Android được phát hành từ `dist/` bằng Cloudflare Workers Static Assets. Trang dẫn đến bản APK, hướng dẫn cài đặt và kênh phản hồi của nhóm. [Multition trên Cloudflare](https://multition-web.trannhatbaoanhtnba.workers.dev/) · [Bản phát hành Android](https://github.com/Multition/multition-mobile/releases/tag/v0.1.3)

Sau khi Wrangler đã đăng nhập vào tài khoản Cloudflare của nhóm, dùng các lệnh dưới đây để build và phát hành lại Worker `multition-web`. Cấu hình nằm trong `wrangler.jsonc`.

```bash
npm ci
npm run deploy
```

`npm run build:release` tạo bản Android để kiểm tra trước khi deploy. `npm run build` tạo bản prototype dành cho Vercel.

## Thiết kế và nguồn tham khảo

Landing page sử dụng Inter, màu navy, teal, mint và logo bắt tay. Bản Cloudflare dùng ảnh chụp ứng dụng Android. Ảnh Trang chủ và Tìm kiếm → Cuộc thi được cập nhật từ APK 0.1.3 trên Android 13. Bản prototype dùng ảnh từ [Figma Multition](https://www.figma.com/design/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype). Cờ Việt Nam và Vương quốc Anh lấy từ [FlagCDN](https://flagcdn.com/).

Tham khảo các trang [Partiful](https://partiful.com/) và [Luma](https://luma.com/) để đưa thông tin sản phẩm lên đầu. [Riverside trên Mobbin](https://mobbin.com/sites/sections/601ce269-1efe-407c-9fb5-7272f7504f43) là mẫu trình bày nhiều thiết bị trong hero. [App-ify](https://www.framer.com/marketplace/templates/app-ify/) và [Portelle](https://www.framer.com/marketplace/templates/portelle/) gợi ý cách chuyển màn hình khi cuộn.

## Git và bản phát hành

Trần Nhật Bảo Anh phụ trách nội dung landing page và phát hành bản Assignment 3. [Phân công Assignment 3](https://github.com/Multition/multition-docs/blob/main/development/assignment-3-handoff.md) · [Khai báo AI của landing page](AI_ASSISTANCE.md)

Bản prototype của Assignment 2 được lưu tại [Multition trên Vercel](https://multition-web.vercel.app/).
