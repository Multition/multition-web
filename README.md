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

Trang sử dụng React, TypeScript và Vite. Assignment 3 dự kiến phát hành bản build tĩnh bằng Cloudflare Workers Static Assets.

- Build command: `npm ci && npm run build`
- Thư mục assets công khai: `dist/`
- Không cần backend hoặc biến môi trường cho landing page.
- Nếu host dưới thư mục con, build bằng `npm run build -- --base=/ten-thu-muc/`.

## Thiết kế và nguồn tham khảo

Giữ nhận diện Multition: Inter, navy `#12263A`, teal `#087E78`, mint `#EAF6F3` và logo bắt tay. Ảnh giao diện lấy từ [Figma Multition](https://www.figma.com/design/ENZdffcHP6mCAMzyCR0hgQ/Multition-Figma-Prototype). Cờ Việt Nam và Vương quốc Anh lấy từ [FlagCDN](https://flagcdn.com/).

Tham khảo các trang [Partiful](https://partiful.com/) và [Luma](https://luma.com/) để đưa thông tin sản phẩm lên đầu. [Riverside trên Mobbin](https://mobbin.com/sites/sections/601ce269-1efe-407c-9fb5-7272f7504f43) là mẫu trình bày nhiều thiết bị trong hero. [App-ify](https://www.framer.com/marketplace/templates/app-ify/) và [Portelle](https://www.framer.com/marketplace/templates/portelle/) gợi ý cách chuyển màn hình khi cuộn.

## Git và bản phát hành

Trần Nhật Bảo Anh phụ trách nội dung landing page và phát hành bản Assignment 3. [Phân công Assignment 3](https://github.com/Multition/multition-docs/blob/main/development/assignment-3-handoff.md)

Bản giới thiệu dùng prototype hiện có tại [Multition trên Vercel](https://multition-web.vercel.app/). Bản phát hành Assignment 3 dự kiến dùng Cloudflare Workers Static Assets và lấy `dist/` từ nhánh `main` đã qua CI. Khi có APK đã kiểm chứng, cập nhật link GitHub Release, ảnh chụp app thực tế, hướng dẫn cài và kênh phản hồi.
