# Phần I. Game Design – Thiết kế luật chơi

## 1. Định hướng tổng thể

| Thuộc tính | Đề xuất ban đầu |
| --- | --- |
| Thể loại | Fantasy Strategy Card Game với nội dung và thiết kế độc lập |
| Nền tảng | Web Game |
| Hình thức | Online Multiplayer, 2–6 người chơi |
| Cơ chế | Turn-based, 3 AP mỗi lượt |
| Thời lượng mục tiêu | 30–60 phút |
| Bộ bài | Bộ bài chung |
| Yếu tố ngẫu nhiên | Xáo bài, tung xúc xắc |
| Yếu tố chiến thuật | Xây dựng đội hình, quản lý tài nguyên, combo và phản kháng |
| Phòng chơi | Tạo phòng, tham gia bằng mã |
| Thiết bị ưu tiên | PC, hỗ trợ mobile sau |

## 2. Thuật ngữ

| Thuật ngữ | Ý nghĩa |
| --- | --- |
| Match | Một trận đấu hoàn chỉnh |
| Round | Một vòng mà tất cả người chơi đã có lượt |
| Turn | Lượt chơi của một người |
| Action | Một hành động trong lượt |
| Action Point (AP) | Điểm dùng để thực hiện hành động |
| Effect | Hiệu ứng phát sinh từ thẻ bài hoặc hành động |
| Reaction | Hành động phản ứng với hành động của người khác |

## 3. Cơ chế điểm hành động (AP)

- Người chơi bắt đầu mỗi lượt với 3 AP. AP dư không chuyển sang lượt sau.
- Kiểm tra AP trước khi xử lý Action. Nếu thiếu AP, từ chối Action và giữ nguyên trạng thái.
- Với Action đã được chấp nhận, hệ thống trừ AP đúng một lần khi có kết quả cuối cùng, dù thành công hay thất bại, và thông báo cho người chơi.
- Trong khi có Action chờ xử lý, người chơi không thể bắt đầu Core Action khác.
- Khi AP bằng 0, hệ thống tự chuyển lượt sau khi toàn bộ Action và Effect đã hoàn tất. Ngoại lệ cho phép bấm **End** khi còn AP được quy định ở mục 4.1.

### Bảng hành động ban đầu

| Hành động | AP đề xuất | Trạng thái |
| --- | --- | --- |
| Bốc bài chung | 1 | Core |
| Triệu hồi nhân vật và sử dụng effect của Hero đó | 1 | Core |
| Tấn công quái | 2 | Core |
| Bỏ hết bài trên tay, bốc tối đa 5 lá theo mục 4.3 | 3 | Core |
| Sử dụng kỹ năng nhân vật | 1 | Giai đoạn sau |
| Sử dụng ma pháp | 1 | Giai đoạn sau |
| Gắn trang bị | 1 | Giai đoạn sau |
| Phản ứng ngoài lượt | Tùy hiệu ứng | Chưa chốt |

## 4. Vòng đời của một lượt chơi

### 4.1. Luồng core và điều kiện End

Khi chồng bài chung đã hết, người chơi phải tiếp tục lượt nếu có thể sử dụng effect của Hero đã triệu hồi hoặc tấn công quái. Mỗi lựa chọn phải đáp ứng chi phí AP và điều kiện tương ứng của Hero hoặc quái.

Người chơi chỉ có thể bấm **End** khi còn AP, không còn bất kỳ hành động hợp lệ nào và toàn bộ Action, Effect đang chờ đã hoàn tất. Khi người chơi bấm End, server kiểm tra lại các điều kiện trước khi chuyển sang người tiếp theo. Khi AP bằng 0, áp dụng quy tắc tự chuyển lượt ở mục 3.

### 4.2. Phân loại Core Action

Các nhóm xử lý gồm Direct Action, Challenge Action, Hero Effect Action và Attack Action. Bảng tổng hợp ở mục 4.8 ghi chi phí AP và các bước có thể áp dụng cho từng nhóm.

### 4.3. TH1 — Direct Action

Direct Action tự động thành công sau khi đáp ứng điều kiện hợp lệ và không mở Challenge hoặc Modifier.

| Hành động | Action Type | AP |
| --- | --- | --- |
| Bốc bài chung | `DRAW_CARD` | 1 |
| Bỏ hết bài trên tay và bốc tối đa 5 lá | `REFRESH_HAND` | 3 |
| Sử dụng effect Boss Hero | `ACTIVATE_LEADER_EFFECT` | Theo cấu hình |

#### Đổi bài (`REFRESH_HAND`)

Người chơi phải có đủ **3 AP** để đổi bài. Số lá còn trong chồng bài chung trước khi đổi quyết định số lá được bốc.

| Chồng bài chung | Xử lý bài trên tay | AP tiêu hao |
| --- | --- | --- |
| Từ 5 lá trở lên | Bỏ hết bài trên tay, sau đó bốc 5 lá. | 3 AP |
| Còn 1–4 lá | Bỏ hết bài trên tay, sau đó bốc toàn bộ số lá còn lại. | 3 AP |
| Còn 0 lá | Không thể chọn đổi bài. Giữ nguyên bài trên tay và xét các hành động còn hợp lệ theo mục 4.1. | 0 AP |

Ví dụ, người chơi có 3 AP, đang cầm 6 lá và chồng bài chung còn 2 lá. Khi đổi bài, người chơi bỏ cả 6 lá, bốc đúng 2 lá còn lại và tiêu hao đủ 3 AP. Hệ thống tự chuyển lượt khi toàn bộ Action và Effect đã hoàn tất.

#### Effect Boss Hero

Chỉ được kích hoạt khi Boss Hero có kỹ năng chủ động tương ứng và đáp ứng điều kiện kích hoạt.

### 4.4. TH2 — Challenge Action

Triệu hồi Hero, dùng Item và dùng Magic thuộc nhóm có Challenge. Trình tự Challenge và việc áp dụng Modifier trong Challenge còn TBD.

### 4.5. TH3 — Hero Effect Action

| Thuộc tính | Ý nghĩa |
| --- | --- |
| BaseRoll | Kết quả xúc xắc ban đầu |
| Modifiers | Danh sách các thay đổi kết quả |
| FinalRoll | Kết quả cuối cùng sau Modifier |
| RequiredRoll | Điều kiện kích hoạt effect |
| ActionResult | Success hoặc Fail |

Khi tung xúc xắc thành công, người chơi có quyền sử dụng hoặc bỏ qua effect của Hero. Quan hệ giữa effect đi kèm lần triệu hồi và lần kích hoạt Hero Effect riêng giá 1 AP còn TBD.

### 4.6. TH4 — Attack Action

| Nhóm | Tên kỹ thuật | Ví dụ |
| --- | --- | --- |
| Điều kiện được tấn công | Requirements | Có đủ số Hero hoặc tộc hệ cần thiết |
| Chi phí tấn công | AttackCost | Hi sinh Hero, bỏ bài |
| Điều kiện thành công | SuccessCondition | Đạt kết quả Roll yêu cầu |
| Hậu quả chiến đấu | CombatOutcome | Nhận thưởng khi thắng, chịu phạt khi thua |

### 4.8. Bảng tổng hợp Action Rules

| Action | Nhóm xử lý | Challenge | Modifier | AP |
| --- | --- | --- | --- | --- |
| Draw Card | Direct | Không | Không | 1 |
| Refresh Hand | Direct | Không | Không | 3 |
| Boss Hero Effect | Direct | Không | Không | Theo cấu hình |
| Summon Hero | Challenge | Có | Chưa chốt trong Challenge | 1 |
| Play Item | Challenge | Có | Chưa chốt trong Challenge | 1 |
| Play Magic | Challenge | Có | Chưa chốt trong Challenge | 1 |
| Hero Effect | Hero Effect | Không | Có | 1 |
| Attack Monster | Attack | Không | Có | 2 |
