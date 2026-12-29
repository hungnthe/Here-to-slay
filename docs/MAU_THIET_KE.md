# Phiếu thiết kế gameplay

Sao chép phần **Phiếu trống** cho mỗi luật, hành động hoặc lá bài bạn muốn thiết kế. Bạn có thể điền trực tiếp bằng tiếng Việt hoặc dán phiếu vào chat. Một câu mô tả luật và một tình huống có kết quả cụ thể là đủ để bắt đầu trao đổi. Với chi tiết bạn muốn quyết định sau, ghi **TBD**.

## Phiếu trống

| Mục | Bạn điền |
| --- | --- |
| Tên thiết kế | … |
| Trạng thái | Nháp / Cần thảo luận / Đã chốt |
| Phạm vi | Luật lượt / Hành động / Lá bài / Khác |
| Luật viết cho người chơi đọc | “Khi …, người chơi được / phải …, sau đó …” |
| Ai được làm và khi nào? | Người thực hiện, lượt hoặc thời điểm, điều kiện cần có. |
| Người chơi lựa chọn gì? | Bắt buộc hay tùy chọn? Ai chọn mục tiêu? Có thể bỏ qua bước nào? |
| Chi phí và kết quả | Tốn bao nhiêu AP hoặc tài nguyên khác? Thay đổi gì trên tay, trên bàn hoặc trong chồng bài? Nếu có thứ tự xử lý, ghi từng bước. |
| Ngoại lệ và câu hỏi còn mở | Trường hợp nào bị từ chối? Luật nào còn TBD? |
| Luật cũ liên quan, nếu có | Ghi tên hoặc mục trong tài liệu gốc. Nếu sửa luật, ghi rõ câu nào được thay thế. |
| Việc bạn muốn mình làm | Góp ý / Cập nhật tài liệu / Triển khai và viết test trong milestone đã chọn |

### Tình huống để kiểm tra luật

| Trước khi thực hiện | Người chơi làm gì? | Kết quả bạn muốn thấy |
| --- | --- | --- |
| Đến lượt ai? Có bao nhiêu AP, lá bài hoặc mục tiêu? | … | Mô tả trạng thái cuối bằng con số nếu có. |
| Thay đổi một điều kiện, chẳng hạn thiếu 1 AP. | … | Nếu bị từ chối, ghi rõ AP và bài còn lại. |

### Chi tiết riêng nếu thiết kế lá bài

| Mục | Bạn điền |
| --- | --- |
| Tên, loại và nội dung in trên lá | Tên tự đặt, loại lá, nguyên văn mô tả người chơi sẽ đọc. |
| Kích hoạt | Lá phải ở đâu? Sự kiện nào kích hoạt? Có giới hạn số lần dùng hay thời gian hiệu lực không? |
| Mục tiêu và hiệu ứng | Ai chọn? Có bao nhiêu mục tiêu hợp lệ? Điều gì xảy ra với từng mục tiêu và với chính lá này sau khi xử lý? |
| Tương tác, nếu có | Nếu cần tung xúc xắc, ghi điều kiện đạt và kết quả khi trượt. Nếu có Challenge hoặc Modifier, ghi ai được phản ứng và ở bước nào. |

## Ví dụ đã điền — Đổi bài khi chồng bài gần hết

| Mục | Nội dung mẫu |
| --- | --- |
| Tên và trạng thái | Đổi bài (`REFRESH_HAND`) · Đã chốt |
| Phạm vi | Hành động trong lượt của mình |
| Luật viết cho người chơi đọc | “Dùng 3 AP để bỏ toàn bộ bài trên tay, sau đó bốc 5 lá. Nếu chồng bài chỉ còn 1–4 lá, bốc hết số đó.” |
| Điều kiện và lựa chọn | Đủ 3 AP, chồng bài còn ít nhất 1 lá và không có Action đang chờ. Người chơi chọn đổi bài và phải bỏ cả tay. |
| Ngoại lệ | Chồng bài đã hết hoặc thiếu AP thì từ chối trước khi bỏ bài. |
| Luật liên quan | Mục 3 và 4.3 trong [Game Design](./GAME_DESIGN.md). |
| Việc cần làm | Ghi nhận vào tài liệu. |

| Trước khi thực hiện | Người chơi làm gì? | Kết quả mong đợi |
| --- | --- | --- |
| Đến lượt mình, có 3 AP, tay có 6 lá, chồng bài còn 2 lá. | Chọn đổi bài. | Bỏ cả 6 lá, bốc 2 lá. Tay còn 2 lá, chồng bài còn 0 lá, AP còn 0. Chuyển lượt khi mọi Action và Effect đã hoàn tất. |
| Cùng tình huống nhưng chỉ có 2 AP. | Chọn đổi bài. | Bị từ chối. Vẫn còn 2 AP, tay có 6 lá, chồng bài còn 2 lá. |
