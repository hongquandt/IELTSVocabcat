# VocaCat

Mở `dist/index.html` bằng trình duyệt để học ngay. Tệp này chứa cả React, dữ liệu, phông chữ và hình minh họa.

Chọn chủ đề và band trước khi vào **Flashcard**. Để ôn riêng các từ đã đánh dấu, mở **Đã lưu** rồi chuyển sang **Flashcard**. Nút **…** trên mỗi dòng cho phép xóa hoặc đánh dấu đã thuộc.

Thay đổi và tiến độ được lưu bằng localStorage. Dùng cùng trình duyệt, hồ sơ và đường dẫn để tiếp tục học. Bản mở trực tiếp và bản chạy qua Vite có vùng lưu trữ riêng. Nút loa sử dụng giọng tiếng Anh của thiết bị.

## Reading

Trong **Reading**, chọn một trong 27 bài theo ba mức độ, với tổng cộng 207 câu. Bài đọc sử dụng tình huống giả định. Chỉ dùng nội dung trong bài để trả lời.

- **True / False / Not Given** gồm 15 bài với 138 câu. Bạn có thể đánh dấu câu làm căn cứ cho từng nhận định. Với Not Given, phần tô sáng chỉ dẫn tới thông tin liên quan. Lời giải chỉ ra dữ kiện còn thiếu.
- **Matching Headings** gồm 12 bài với 69 đoạn. Chọn ý chính cho từng đoạn. Mỗi bài có hai tiêu đề thừa. Chạm lại vào tiêu đề đang chọn để trả nó về danh sách.

Chạy `node --test tests/reading.test.js` để kiểm tra cấu trúc dữ liệu và các mốc đáp án. Khi biên tập vẫn cần đọc lại toàn bài để loại cách hiểu mơ hồ, đặc biệt với Not Given và các tiêu đề gần nghĩa.

Chọn đủ đáp án rồi bấm **Chấm bài**. Mỗi đáp án đúng được một điểm. Phần đánh dấu chỉ giúp bạn đối chiếu lý do. Bấm số câu hoặc chữ cái của đoạn để đọc lời giải. **Ôn câu sai** chỉ chấm các câu cần ôn. Điểm lần đầu và điểm tốt nhất tính trên các lượt làm trọn bài. Trình duyệt lưu riêng tiến độ từng bài.

Bài đọc và lời giải được biên soạn cho VocaCat, tham khảo [định dạng IELTS Academic](https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading/) và [bài mẫu British Council](https://takeielts.britishcouncil.org/prepare/ielts-free-practice-mock-tests/academic/reading).

## Phát triển

Trên Windows, mở PowerShell trong thư mục `IELTSVocabulary` và chạy lệnh sau để dùng Node.js có sẵn trong workspace.

```powershell
.\dev.cmd
```

Mở địa chỉ `Local` mà Vite in ra và giữ cửa sổ PowerShell mở. Nhấn `Ctrl+C` để dừng. Tệp `dev.cmd` tự cài các gói khi thiếu Vite và chỉ thiết lập PATH trong lúc chạy.

Để dùng các lệnh npm khác trong cùng cửa sổ PowerShell, thêm Node.js vào PATH của phiên hiện tại. Ví dụ để tạo lại bản mở trực tiếp, chạy hai dòng sau.

```powershell
$env:Path = 'D:\AJOB\codeRepo\TASK\.vnlp-local\tools\node-v20.20.2-win-x64;' + $env:Path
npm.cmd run build
```

## Học liệu

Thư viện có 1.008 từ và cụm từ thuộc 21 chủ đề. Mỗi chủ đề có 12 mục cho từng mức 5.0, 6.0, 7.0 và 8.0+. Band là mức luyện tập gợi ý.

[vocabulary.js](src/vocabulary.js) ghép 128 mục ban đầu với [880 mục bổ sung](src/additionalWords.js). Mục **Nguồn từ vựng** dẫn tới tài liệu của IDP IELTS, IELTS Jacky, British Council, IELTS Liz và Academic Word List của Averil Coxhead. Nghĩa và ví dụ được biên soạn cho ứng dụng. Phiên âm mới được tạo bằng [Phonemizer.js và eSpeak NG](https://github.com/xenova/phonemizer.js), đối chiếu thêm với [ipa-dict](https://github.com/open-dict-data/ipa-dict) và hiệu chỉnh thủ công.

## Minh họa

[reading-cat.png](src/reading-cat.png) được tạo bằng ImageGen tích hợp với lời nhắc sau.

> Create a wide landscape transparent PNG spot illustration for the right of a friendly education web app banner. 3:1 panoramic composition, transparent background. One adorable chubby orange striped tabby cat with tiny dot eyes and little smile, wearing large round dark ink spectacles, looking down reading an open teal hardcover book with its paws resting on the pages, tail curved up on the right. Stack of 3 colorful textbooks on the left, small leafy sage green plant in terracotta pot at the right. Little cream folded paper plane with a looping dotted swoosh far left, tiny golden sparkle star doodles near ears. All one coherent scene with shared baseline, very wide and low. Professional charming Japanese kawaii editorial illustration, warm flat fills, clean slightly imperfect bold dark navy outlines, simple shapes, no gradients, restrained palette orange, mint teal, navy, ochre, cream. Crisp iconic legible at small size. No text, no letters, no background, no frame. Subject fills canvas with thin transparent margin, no cropping.
