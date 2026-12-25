# Khai báo hỗ trợ AI

## Tuyên bố Assignment 3

Số hạng mục theo bản khai báo v1 của nhóm Cyberware. Nhật ký bên dưới ghi phạm vi mã nguồn và kiểm chứng của repo. [Khai báo toàn nhóm](https://github.com/Multition/multition-docs/blob/main/AI_ASSISTANCE.md)

| Hạng mục | Công cụ và mức | Đóng góp của AI | Người phụ trách và phần xác minh |
| --- | --- | --- | --- |
| 10. Hạ tầng, phát hành và giám sát | Codex — L1 | Soạn cấu hình build, triển khai và giám sát, hỗ trợ viết hướng dẫn vận hành và khôi phục. | Bảo Anh chọn môi trường, rà cấu hình và tổ chức phát hành. Nhóm xác nhận API chạy và APK nâng cấp, giữ phiên, tải dữ liệu trên Android 13. |
| 11. Landing page | Codex — L1 | Hỗ trợ bố cục, nội dung song ngữ, ảnh, hướng dẫn và link tải APK. | Bảo Anh chốt nội dung và triển khai. Nhóm kiểm tra bản dựng, trang công khai và đối chiếu APK được phân phối. |

## Nhật ký hỗ trợ theo đợt

Codex hỗ trợ xây bố cục landing page React, nội dung song ngữ, phần trình diễn prototype và hướng dẫn triển khai. Nội dung liên quan nằm trong `src/`, `index.html` và `README.md`. Ảnh giao diện xuất từ prototype của nhóm được lưu trong `public/images/`.

Trong đợt bàn giao Assignment 3, Codex xuất lại ảnh Home và Search từ Figma, cập nhật mô tả ảnh EN/VI và kiểm tra bản build. Bảo Anh phụ trách nội dung và phát hành landing page.

Trong đợt phát hành Android 0.1.1, Codex bổ sung chế độ build cho Cloudflare, liên kết tải APK, hướng dẫn cài đặt và kênh phản hồi. Ảnh minh họa được chụp từ APK đã ký trên Android 13 với dữ liệu pilot. Bảo Anh xác nhận định hướng phát hành và luồng đăng nhập Google của sản phẩm.

Với Android 0.1.2, Codex cập nhật hướng dẫn tải và sáu ảnh chụp từ bản APK đã ký trên Android 13. Bảo Anh duyệt giao diện mobile cuối cùng và chốt bản phát hành.

Với Android 0.1.3, Codex cập nhật link tải và chụp lại Trang chủ cùng danh mục Cuộc thi trên APK đã ký, sau khi cài đè trên Android 13 và kiểm tra dữ liệu từ API production.

Hạng mục 11 ghi phần Bảo Anh chốt nội dung, phát hành trang và cùng nhóm kiểm tra bản dựng, trang công khai, bản APK được phân phối. [Hosting và kiểm tra bản dựng](README.md#build-và-hosting)
