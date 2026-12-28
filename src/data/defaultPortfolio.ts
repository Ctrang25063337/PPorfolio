import { PortfolioState } from '../types';

export const IMAGE_PATHS = {
  portrait: '/assets/aistudio/IMG_3320_f8c108b6.PNG',
  week1: '/assets/aistudio/IMG_4204_3fc85d4a.JPG', // Strength
  week2: '/assets/aistudio/IMG_4203_27e3c5ed.JPG', // The Sun
  week3: '/assets/aistudio/IMG_4205_1d770bf5.JPG', // The Fool
  week4: '/assets/aistudio/IMG_4208_d009d9b7.JPG', // The Magician
  week5: '/assets/aistudio/IMG_4206_c6379549.JPG', // The Death
  week6: '/assets/aistudio/IMG_4210_e0bfb557.JPG', // The Lovers
} as const;

export const DEFAULT_PORTFOLIO: PortfolioState = {
  profile: {
    name: 'Cao Thuỳ Trang',
    sealChar: 'TT',
    studentId: '25063337',
    major: 'Luật Kinh Tế',
    universityShort: 'Trường Đại học Luật, ĐHQGHN',
    universityFull: 'Trường Đại học Luật, Đại học Quốc gia Hà Nội',
    courseCode: 'VNU1001',
    courseName: 'Nhập môn Công nghệ số và Trí tuệ Nhân tạo',
    classCode: 'QHL 4',
    semester: 'Học kỳ I · Năm học 2026–2027',
    email: 'caothuytrang1401@gmail.com',
    portraitUrl: IMAGE_PATHS.portrait,
    welcomeLead:
      'Chào mừng bạn đến với Digital Portfolio của tôi. Đây là nơi tôi tập hợp lại toàn bộ sản phẩm của học phần **Nhập môn Công nghệ số và Trí tuệ Nhân tạo**, sắp xếp thành một tài liệu duy nhất để dễ xem lại và chia sẻ.',
    aboutParagraph:
      'Tôi là Cao Thuỳ Trang, sinh viên ngành Luật Kinh Tế tại Trường Đại học Luật, Đại học Quốc gia Hà Nội. Là sinh viên ngành Luật Kinh Tế, tôi quan tâm đến vấn đề Luật pháp và Kinh tế, các căn cứ pháp lí và cách công nghệ có thể hỗ trợ hai công việc đó. Ngoài giờ học, tôi thích đọc sách, chụp ảnh và làm các sản phẩm truyền thông như video, infographic, đây cũng là lý do tôi hứng thú với các công cụ số và trí tuệ nhân tạo.',
    learningGoalsIntro: 'Tôi đặt ra ba mục tiêu cụ thể cho học phần này:',
    learningGoals: [
      'Hiểu đúng cách một công cụ AI hoạt động để dùng nó có kiểm soát.',
      'Rèn thói quen tổ chức dữ liệu và tra cứu thông tin một cách có hệ thống.',
      'Biết đặt ra giới hạn cho bản thân khi dùng AI trong các bài tập.',
    ],
    longTermDirection:
      'Dùng thành thạo các công cụ số phục vụ việc học, sử dụng công cụ AI để tra cứu các văn bản pháp luật, nhưng luôn giữ vai trò người quyết định thay vì để công cụ làm thay.',
    portfolioPurposeParagraph:
      'Portfolio này được lập ra để thể hiện các kỹ năng số tôi đã học qua sáu bài thực hành, lưu trữ sản phẩm cá nhân ở một nơi cố định để dễ truy cập và chia sẻ, và ghi lại quá trình tiến bộ của bản thân. Mỗi bài tập đều trình bày đầy đủ mục tiêu, các bước thực hiện, sản phẩm cuối cùng và phần tự đánh giá, để người xem có thể theo dõi trọn vẹn cách tôi làm ra từng sản phẩm.',
  },
  projects: [
    {
      id: 'bai-1',
      week: 1,
      code: '1.4',
      zhLabel: '第一周',
      title: 'Tạo, đổi tên, sao chép, di chuyển và xóa tệp tin, thư mục',
      shortNavTitle: 'Thao tác cơ bản với tệp tin và thư mục',
      subtitle:
        'Báo cáo bài thực hành · Lớp QHL3 – QHL4 · Môn: Nhập môn công nghệ số và ứng dụng trí tuệ nhân tạo · Ngày thực hiện: 17/10/2026',
      shortCategory: 'Quản trị tệp tin',
      updatedDate: '17/10/2026',
      coverImage: IMAGE_PATHS.week1,
      coverCaption: '',
      objectives: [
        'Mở và làm quen với giao diện Windows File Explorer thông qua phím tắt và biểu tượng trên thanh tác vụ.',
        'Truy cập đúng ổ đĩa lưu trữ không phải ổ hệ thống (D:, E:) hoặc thư mục Documents, sau đó tạo và đổi tên tệp tin, thư mục con theo đúng quy tắc.',
        'Thành thạo các thao tác sao chép (Copy & Paste), di chuyển (Cut & Paste), xóa tạm vào Thùng rác, xóa vĩnh viễn (Shift + Delete) và khôi phục tệp tin từ Recycle Bin.',
      ],
      steps: [
        {
          id: 's1-1',
          number: '1',
          title: 'Mở File Explorer',
          description:
            'Nhấn tổ hợp phím **Windows + E** hoặc nhấp vào biểu tượng thư mục màu vàng trên thanh tác vụ.',
          evidenceImage: '/assets/aistudio/bai1_step1_explorer.png',
          evidenceCaption: 'Thanh tác vụ Windows với biểu tượng thư mục File Explorer màu vàng.',
        },
        {
          id: 's1-2',
          number: '2',
          title: 'Truy cập ổ đĩa/thư mục',
          description:
            'Ở cột bên trái, nhấp vào **This PC**, sau đó nhấp đúp vào một ổ đĩa không phải ổ hệ thống (ví dụ: **ổ D:** hoặc **E:**). Nếu chỉ có **ổ C:**, hãy vào thư mục **Documents**.',
          evidenceImage: '/assets/aistudio/bai1_step2_thispc.png',
          evidenceCaption:
            'Cột bên trái File Explorer hiển thị thư mục Documents, This PC và ổ Local Disk (C:).',
        },
        {
          id: 's1-3',
          number: '3',
          title: 'Tạo thư mục mới',
          description:
            'Nhấp chuột phải vào một khoảng trống -> chọn **New -> Folder**. Đặt tên thư mục là **ThucHanh_hotensinhvien** (ví dụ: **ThucHanh_NguyenVanA**). Nhấn **Enter**.',
          evidenceImage: '/assets/aistudio/bai1_step3_newfolder.png',
          evidenceCaption: 'Thư mục mới sau khi tạo và đặt tên theo quy tắc.',
        },
        {
          id: 's1-4',
          number: '4',
          title: 'Vào thư mục vừa tạo',
          description: 'Nhấp đúp vào thư mục **ThucHanh_NguyenVanA**.',
          evidenceImage: '/assets/aistudio/bai1_step4_openfolder.png',
          evidenceCaption: 'Mở vào bên trong thư mục vừa tạo (hiện đang trống).',
        },
        {
          id: 's1-5',
          number: '5',
          title: 'Tạo tệp tin văn bản',
          description:
            'Nhấp chuột phải vào khoảng trống -> **New -> Text Document**. Đặt tên là **GhiChu.txt**. Nhấn **Enter**.',
          evidenceImage: '/assets/aistudio/bai1_step5_create_txt.png',
          evidenceCaption: 'Tệp văn bản GhiChu.txt vừa được tạo.',
        },
        {
          id: 's1-6',
          number: '6',
          title: 'Đổi tên tệp tin',
          description:
            'Nhấp chuột phải vào tệp **GhiChu.txt** -> chọn **Rename**. Đổi tên thành **GhiChuQuanTrong.txt**. Nhấn **Enter**.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai1_step6_rename_menu.png',
              caption: 'Nhấp chuột phải vào GhiChu.txt và chọn Rename (F2).',
            },
            {
              src: '/assets/aistudio/bai1_step6_rename.png',
              caption: 'Kết quả sau khi đổi tên thành GhiChuQuanTrong.txt.',
            },
          ],
        },
        {
          id: 's1-7',
          number: '7',
          title: 'Tạo thư mục con',
          description:
            'Trong thư mục **ThucHanh_NguyenVanA**, nhấp chuột phải -> **New -> Folder**. Đặt tên là **TaiLieu**.',
          evidenceImage: '/assets/aistudio/bai1_step7_newfolder.png',
          evidenceCaption: 'Menu chuột phải chọn New -> Folder để tạo thư mục con TaiLieu.',
        },
        {
          id: 's1-8',
          number: '8',
          title: 'Sao chép tệp tin (Copy & Paste)',
          description:
            '- Nhấp chuột phải vào tệp **GhiChuQuanTrong.txt** -> chọn **Copy** (hoặc chọn tệp rồi nhấn **Ctrl + C**).\n- Nhấp đúp vào thư mục **TaiLieu**, nhấp chuột phải vào khoảng trống bên trong -> chọn **Paste** (hoặc nhấn **Ctrl + V**). Bây giờ bạn có một bản sao của tệp trong thư mục **TaiLieu**.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai1_step8_copy_menu.png',
              caption: 'Nhấp chuột phải vào GhiChuQuanTrong.txt và chọn Copy (Ctrl+C).',
            },
            {
              src: '/assets/aistudio/bai1_step8_paste_menu.png',
              caption: 'Nhấp chuột phải vào khoảng trống và chọn Paste (Ctrl+V).',
            },
            {
              src: '/assets/aistudio/bai1_step8_copy.png',
              caption: 'Bản sao tệp GhiChuQuanTrong.txt sau khi dán thành công.',
            },
          ],
        },
        {
          id: 's1-9',
          number: '9',
          title: 'Di chuyển tệp tin (Cut & Paste)',
          description:
            '- Quay lại thư mục **ThucHanh_NguyenVanA**. Tạo một tệp mới tên là **DiChuyen.txt**.\n- Nhấp chuột phải vào tệp **DiChuyen.txt** -> chọn **Cut** (hoặc chọn tệp rồi nhấn **Ctrl + X**).\n- Nhấp đúp vào thư mục **TaiLieu**, nhấp chuột phải vào khoảng trống -> chọn **Paste** (hoặc nhấn **Ctrl + V**). Tệp gốc đã biến mất khỏi vị trí cũ và chỉ còn ở vị trí mới.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai1_step9_dichuyen_row.png',
              caption: 'Mục DiChuyen.txt vừa được tạo trước khi di chuyển.',
            },
            {
              src: '/assets/aistudio/bai1_step9_cut.png',
              caption: 'Nhấp chuột phải vào DiChuyen.txt và chọn Cut (Ctrl+X).',
            },
            {
              src: '/assets/aistudio/bai1_step9_cut_result.png',
              caption: 'DiChuyen.txt xuất hiện tại vị trí mới sau khi dán.',
            },
            {
              src: '/assets/aistudio/bai1_step9_tailieu.png',
              caption: 'Kiểm tra thư mục thực hành và thư mục con TaiLieu sau thao tác di chuyển.',
            },
          ],
        },
        {
          id: 's1-10',
          number: '10',
          title: 'Xóa tệp tin',
          description:
            'Trong thư mục **TaiLieu**, nhấp chuột phải vào tệp **GhiChuQuanTrong.txt** -> chọn **Delete**. Tệp sẽ được chuyển vào Thùng rác (**Recycle Bin**).',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai1_step10_delete.png',
              caption: 'Nhấp chuột phải vào GhiChuQuanTrong.txt và chọn Delete.',
            },
            {
              src: '/assets/aistudio/bai1_step10_recyclebin.png',
              caption: 'Kiểm tra danh sách tệp sau khi thực hiện thao tác xóa vào Thùng rác.',
            },
          ],
        },
        {
          id: 's1-11',
          number: '11',
          title: 'Xóa vĩnh viễn',
          description:
            'Chọn tệp **DiChuyen.txt**, nhấn giữ phím **Shift** và nhấn phím **Delete**. Một cảnh báo sẽ hiện ra. Nếu đồng ý, tệp sẽ bị xóa vĩnh viễn mà không qua thùng rác.',
          evidenceImage: '/assets/aistudio/bai1_step11_permdelete.png',
          evidenceCaption: 'Hộp thoại xác nhận xóa vĩnh viễn (không qua Thùng rác) khi nhấn Shift + Delete.',
        },
        {
          id: 's1-12',
          number: '12',
          title: 'Khôi phục từ Thùng rác (Tùy chọn)',
          description:
            'Tìm biểu tượng **Recycle Bin** trên màn hình nền, nhấp đúp để mở. Tìm tệp **GhiChuQuanTrong.txt** đã xóa, nhấp chuột phải vào nó và chọn **Restore**. Tệp sẽ quay trở lại vị trí ban đầu.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai1_step12_restore.png',
              caption: 'Mở Recycle Bin, nhấp chuột phải vào GhiChuQuanTrong.txt và chọn khôi phục.',
            },
            {
              src: '/assets/aistudio/bai1_step12_restored_result.png',
              caption: 'Kết quả tệp GhiChuQuanTrong.txt quay trở lại thư mục Documents sau khi khôi phục.',
            },
          ],
        },
      ],
      conclusion:
        'Bài thực hành giúp tôi nắm vững toàn bộ các thao tác quản lý tệp tin và thư mục cơ bản trên Windows File Explorer: mở cửa sổ, truy cập ổ đĩa, tạo mới, đổi tên, sao chép, di chuyển, xóa vào Thùng rác, xóa vĩnh viễn và khôi phục dữ liệu an toàn.',
      toolsUsed: [
        'Windows File Explorer',
        'Phím tắt Windows + E',
        'Copy / Cut / Paste',
        'Shift + Delete & Recycle Bin',
      ],
    },
    {
      id: 'bai-2',
      week: 2,
      code: '2.4',
      zhLabel: '第二周',
      title: 'Tìm kiếm và đánh giá thông tin học thuật',
      shortNavTitle: 'Tìm kiếm và đánh giá thông tin học tập',
      subtitle:
        'Chủ đề: Ảnh hưởng của trí tuệ nhân tạo đến quyền riêng tư và bảo vệ dữ liệu cá nhân tại Việt Nam',
      shortCategory: 'Nghiên cứu thông tin',
      updatedDate: 'Tuần 02',
      coverImage: IMAGE_PATHS.week2,
      coverCaption: '',
      objectives: [
        'Xác định đúng chủ đề, câu hỏi định hướng và nhận diện rủi ro quyền riêng tư do trí tuệ nhân tạo (AI) tạo ra trong bối cảnh Việt Nam.',
        'Thực hành tìm kiếm định hướng bằng từ khóa song ngữ Việt – Anh, ưu tiên nguồn học thuật có DOI, văn bản pháp luật gốc và tài liệu của tổ chức quốc tế.',
        'Đánh giá độ tin cậy của từng nguồn tài liệu (ưu điểm, hạn chế) và lập danh mục tài liệu tham khảo chuẩn Harvard Style.',
      ],
      steps: [
        {
          id: 's2-1',
          number: '1',
          title: 'Giới thiệu',
          description:
            '**Tên đề tài:** Ảnh hưởng của trí tuệ nhân tạo đến quyền riêng tư và bảo vệ dữ liệu cá nhân tại Việt Nam.\n\nTrí tuệ nhân tạo (AI), đặc biệt là các hệ thống tạo sinh và phân tích dữ liệu quy mô lớn, có thể hỗ trợ dịch vụ công, giáo dục và kinh doanh nhưng cũng làm tăng nguy cơ thu thập quá mức, suy luận thông tin nhạy cảm, lập hồ sơ và đưa ra quyết định khó giải thích. Ở Việt Nam, **Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15** có hiệu lực từ ngày **01/01/2026**, cùng văn bản hướng dẫn thi hành, tạo cơ sở pháp lý quan trọng để xem xét các rủi ro này. Báo cáo tập trung vào quan hệ giữa AI, quyền riêng tư và cơ chế bảo vệ dữ liệu cá nhân tại Việt Nam; sử dụng nghiên cứu quốc tế về thuật toán và quản trị dữ liệu để nhận diện vấn đề áp dụng. Hai câu hỏi định hướng là: **AI tạo ra những rủi ro riêng tư nổi bật nào, và các nguồn pháp lý, học thuật hiện có hỗ trợ đánh giá khả năng bảo vệ cá nhân tại Việt Nam đến đâu?**',
        },
        {
          id: 's2-2',
          number: '2',
          title: 'Quy trình tìm kiếm và thu thập thông tin',
          description:
            'Tìm kiếm trên web theo các cụm từ tiếng Việt **“trí tuệ nhân tạo”**, **“bảo vệ dữ liệu cá nhân”**, **“quyền riêng tư Việt Nam”** và tiếng Anh **“AI and privacy”**, **“personal data protection Vietnam”**, **“algorithmic decision-making”**, **“data governance”**. Ưu tiên trang nhà xuất bản/tạp chí có **DOI**, cơ quan ban hành văn bản pháp luật và tổ chức quốc tế có tài liệu gốc. Chọn nguồn khi tiêu đề, tác giả/cơ quan, năm và nội dung liên quan có thể đối chiếu; loại nguồn thứ cấp không dẫn xuất xứ rõ, bản trùng và tài liệu chỉ đề cập AI hoặc riêng tư một cách chung chung. Sau sàng lọc, báo cáo giữ **11 nguồn**: **6 bài báo học thuật**, **2 văn bản pháp luật** và **3 tài liệu hướng dẫn/chính sách quốc tế**. Đây là tìm kiếm định hướng, không phải tổng quan hệ thống.',
        },
        {
          id: 's2-3',
          number: '3',
          title: 'Danh sách tài liệu thu thập',
          description:
            'Tổng hợp 11 nguồn tài liệu đã qua sàng lọc gồm tác giả/nguồn, năm công bố, tên tài liệu và loại nguồn:',
          table: {
            headers: ['STT', 'Tác giả / Nguồn', 'Năm', 'Tên tài liệu', 'Loại nguồn'],
            rows: [
              [
                '1',
                'Do, N.G. & Dao, K.T.',
                '2025',
                'More than just privacy: latent policies for the codification of Vietnamese personal data protection law',
                'Bài báo khoa học',
              ],
              [
                '2',
                'Hoang, T.T.P. & Do, T.L.A.',
                '2026',
                "Experimental hybridism within filtered legal transplantation: Vietnam's personal data protection law in comparative perspective",
                'Bài báo khoa học',
              ],
              [
                '3',
                'Mittelstadt, B.D., Allo, P., Taddeo, M., Wachter, S. & Floridi, L.',
                '2016',
                'The ethics of algorithms: Mapping the debate',
                'Bài báo khoa học',
              ],
              [
                '4',
                'OECD',
                '2024',
                'AI, data governance and privacy: Synergies and areas of international co-operation',
                'Báo cáo chính sách',
              ],
              [
                '5',
                'Quốc hội',
                '2025',
                'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15',
                'Văn bản pháp luật',
              ],
              ['6', 'Solove, D.J.', '2006', 'A Taxonomy of Privacy', 'Bài báo khoa học'],
              [
                '7',
                'Solove, D.J.',
                '2025',
                'Artificial Intelligence and Privacy',
                'Bài báo khoa học',
              ],
              [
                '8',
                'Tabassi, E. / NIST',
                '2023',
                'Artificial Intelligence Risk Management Framework (AI RMF 1.0)',
                'Khung hướng dẫn kỹ thuật',
              ],
              [
                '9',
                'UNESCO',
                '2021',
                'Recommendation on the Ethics of Artificial Intelligence',
                'Khuyến nghị quốc tế',
              ],
              [
                '10',
                'Wachter, S., Mittelstadt, B. & Floridi, L.',
                '2017',
                'Why a Right to Explanation of Automated Decision-Making Does Not Exist in the General Data Protection Regulation',
                'Bài báo khoa học',
              ],
              [
                '11',
                'Chính phủ',
                '2025',
                'Nghị định số 356/2025/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Bảo vệ dữ liệu cá nhân',
                'Văn bản pháp luật',
              ],
            ],
          },
        },
        {
          id: 's2-4',
          number: '4',
          title: 'Đánh giá độ tin cậy của nguồn',
          description:
            'Mức độ tin cậy được xác định theo **năm tiêu chí**: chuyên môn và khả năng truy nguyên tác giả; uy tín của tạp chí, nhà xuất bản hoặc cơ quan ban hành; mức độ minh bạch của phương pháp/bằng chứng; khả năng kiểm tra bản gốc qua **DOI** hoặc cổng chính thức; và tính cập nhật, phù hợp với câu hỏi nghiên cứu. **“Rất cao”** chỉ áp dụng cho bài báo học thuật có thông tin xuất bản rõ hoặc văn bản pháp luật gốc đối với việc xác định quy định; không đồng nghĩa mọi nhận định trong nguồn đều có giá trị pháp lý.',
          table: {
            headers: ['STT', 'Nguồn tài liệu', 'Loại tài liệu', 'Độ tin cậy', 'Ưu điểm', 'Hạn chế'],
            rows: [
              [
                '1',
                'Do, N.G. & Dao, K.T.',
                'Bài báo khoa học',
                'Cao',
                'Phân tích trực tiếp quá trình pháp điển hóa luật dữ liệu cá nhân Việt Nam.',
                'Trọng tâm là chính sách pháp luật; không đánh giá thực nghiệm việc triển khai AI.',
              ],
              [
                '2',
                'Hoang, T.T.P. & Do, T.L.A.',
                'Bài báo khoa học',
                'Cao',
                'Đặt luật Việt Nam trong so sánh pháp luật, hữu ích để nhận diện lựa chọn tiếp thu mô hình.',
                'Bài mới; cần theo dõi trích dẫn và thực tiễn áp dụng sau khi luật có hiệu lực.',
              ],
              [
                '3',
                'Mittelstadt, B.D., Allo, P., Taddeo, M., Wachter, S. & Floridi, L.',
                'Bài báo khoa học',
                'Rất cao',
                'Tổng quan có phản biện, hệ thống hóa các vấn đề đạo đức và trách nhiệm thuật toán.',
                'Phạm vi rộng về thuật toán, không riêng Việt Nam hay luật dữ liệu cá nhân.',
              ],
              [
                '4',
                'OECD',
                'Báo cáo chính sách',
                'Rất cao',
                'Kết nối nguyên tắc quản trị dữ liệu và AI; có đối chiếu chính sách quốc tế.',
                'Khuyến nghị chính sách không tự thân là quy phạm pháp luật bắt buộc tại Việt Nam.',
              ],
              [
                '5',
                'Quốc hội',
                'Văn bản pháp luật',
                'Rất cao',
                'Nguồn pháp lý gốc xác định nghĩa vụ và quyền theo luật Việt Nam.',
                'Không phải nghiên cứu đánh giá hiệu quả thực thi; cần đọc cùng văn bản hướng dẫn.',
              ],
              [
                '6',
                'Solove, D.J.',
                'Bài báo khoa học',
                'Rất cao',
                'Khung khái niệm phân loại các dạng tổn hại riêng tư, hữu ích khi xác định rủi ro AI.',
                'Bài nền tảng trước làn sóng AI tạo sinh; cần kết hợp nghiên cứu mới.',
              ],
              [
                '7',
                'Solove, D.J.',
                'Bài báo khoa học',
                'Cao',
                'Tập trung trực tiếp vào giao điểm AI–riêng tư và giới hạn của luật hiện hành.',
                'Phân tích học thuật chủ yếu theo bối cảnh Hoa Kỳ; không thể áp dụng nguyên trạng.',
              ],
              [
                '8',
                'Tabassi, E. / NIST',
                'Khung hướng dẫn kỹ thuật',
                'Cao',
                'Cung cấp quy trình quản trị rủi ro AI có thể chuyển thành kiểm soát tổ chức.',
                'Tự nguyện, không thay thế nghĩa vụ pháp luật Việt Nam.',
              ],
              [
                '9',
                'UNESCO',
                'Khuyến nghị quốc tế',
                'Cao',
                'Nêu nguyên tắc nhân quyền, minh bạch và quản trị AI có trách nhiệm.',
                'Là khuyến nghị chuẩn tắc, không phải điều ước tự động tạo nghĩa vụ trực tiếp.',
              ],
              [
                '10',
                'Wachter, S., Mittelstadt, B. & Floridi, L.',
                'Bài báo khoa học',
                'Rất cao',
                'Phân tích pháp lý chuyên sâu về minh bạch và giới hạn quyền giải thích quyết định tự động.',
                'Diễn giải GDPR trong bối cảnh EU; cần đối chiếu riêng với pháp luật Việt Nam.',
              ],
              [
                '11',
                'Chính phủ',
                'Văn bản pháp luật',
                'Rất cao',
                'Nguồn chính thức hướng dẫn thi hành Luật 91/2025/QH15, có hiệu lực cùng ngày 01/01/2026.',
                'Mới có hiệu lực nên thực tiễn giải thích và áp dụng còn cần theo dõi.',
              ],
            ],
          },
          tableNote:
            'Hai văn bản Việt Nam có giá trị cao nhất khi xác định quy tắc đang có hiệu lực, nhưng không chứng minh được hiệu quả thực thi. Các bài báo học thuật cung cấp khung phân tích và tranh luận pháp lý; nghiên cứu về Việt Nam sát bối cảnh hơn nhưng số lượng còn hạn chế. OECD, UNESCO và NIST hữu ích để thiết kế quản trị rủi ro, song chỉ mang tính tham chiếu. Khoảng trống nổi bật là bằng chứng thực tiễn tại Việt Nam về cách tổ chức dùng AI, cơ chế đánh giá tác động, xử lý dữ liệu đầu vào và khả năng khiếu nại quyết định tự động.',
        },
        {
          id: 's2-5',
          number: '5',
          title: 'Kết luận',
          description:
            'Nguồn được lựa chọn cho thấy AI không chỉ làm tăng quy mô xử lý dữ liệu mà còn có thể tạo ra suy luận nhạy cảm, phân loại con người và quyết định khó kiểm tra. Để đánh giá vấn đề tại Việt Nam cần kết hợp **ba lớp chứng cứ**: văn bản pháp luật hiện hành để xác định nghĩa vụ; nghiên cứu học thuật để phân tích tổn hại riêng tư và trách nhiệm thuật toán; cùng hướng dẫn quốc tế để tham khảo quy trình quản trị rủi ro. **Luật 91/2025/QH15** và **Nghị định 356/2025/NĐ-CP** là nền tảng pháp lý trực tiếp, nhưng việc đánh giá mức độ bảo vệ thực tế cần thêm nghiên cứu thực thi, án lệ, hướng dẫn chuyên ngành và dữ liệu về sự cố. Báo cáo này là tổng hợp tài liệu, không phải kết quả khảo sát độc lập.',
        },
        {
          id: 's2-6',
          number: '6',
          title: 'Danh mục tài liệu tham khảo (Harvard Style)',
          description:
            'Danh mục đầy đủ 11 nguồn tài liệu được trình bày theo chuẩn trích dẫn **Harvard Style**:',
          references: [
            "Chính phủ (2025) 'Nghị định số 356/2025/NĐ-CP quy định chi tiết một số điều và biện pháp thi hành Luật Bảo vệ dữ liệu cá nhân'. Available at: https://vanban.chinhphu.vn/?docid=216387&pageid=27160&typegroupid=4 (Accessed: 25 October 2026).",
            "Do, N.G. and Dao, K.T. (2025) 'More than just privacy: latent policies for the codification of Vietnamese personal data protection law', International Data Privacy Law, 15(3), pp. 268–281. https://doi.org/10.1093/idpl/ipaf013.",
            "Hoang, T.T.P. and Do, T.L.A. (2026) 'Experimental hybridism within filtered legal transplantation: Vietnam's personal data protection law in comparative perspective', International Data Privacy Law, 16(4), article ipag018. https://doi.org/10.1093/idpl/ipag018.",
            "Mittelstadt, B.D., Allo, P., Taddeo, M., Wachter, S. and Floridi, L. (2016) 'The ethics of algorithms: Mapping the debate', Big Data & Society, 3(2), pp. 1–21. https://doi.org/10.1177/2053951716679679.",
            'OECD (2024) AI, data governance and privacy: Synergies and areas of international co-operation. OECD Artificial Intelligence Papers, No. 22. Paris: OECD Publishing. https://doi.org/10.1787/2476b1a4-en.',
            "Quốc hội (2025) 'Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15'. Available at: https://vanban.chinhphu.vn/?docid=214590&pageid=27160&typegroupid=3 (Accessed: 25 October 2026).",
            "Solove, D.J. (2006) 'A Taxonomy of Privacy', University of Pennsylvania Law Review, 154(3), pp. 477–564. Available at: https://scholarship.law.gwu.edu/faculty_publications/921/ (Accessed: 25 October 2026).",
            "Solove, D.J. (2025) 'Artificial Intelligence and Privacy', Florida Law Review, 77(1), article 1. Available at: https://scholarship.law.ufl.edu/flr/vol77/iss1/1/ (Accessed: 25 October 2026).",
            'Tabassi, E. (2023) Artificial Intelligence Risk Management Framework (AI RMF 1.0). NIST AI 100-1. Gaithersburg, MD: National Institute of Standards and Technology. https://doi.org/10.6028/NIST.AI.100-1.',
            'UNESCO (2021) Recommendation on the Ethics of Artificial Intelligence. Adopted 23 November 2021. Available at: https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence (Accessed: 25 October 2026).',
            "Wachter, S., Mittelstadt, B. and Floridi, L. (2017) 'Why a Right to Explanation of Automated Decision-Making Does Not Exist in the General Data Protection Regulation', International Data Privacy Law, 7(2), pp. 76–99. https://doi.org/10.1093/idpl/ipx005.",
          ],
        },
      ],
      conclusion:
        'Qua bài thực hành này, tôi rèn luyện được quy trình tìm kiếm học thuật có kiểm soát: kết hợp từ khóa song ngữ, ưu tiên nguồn gốc có thể đối chiếu qua DOI hoặc cổng văn bản chính thức, phân tích rõ ưu – nhược điểm từng nguồn và chuẩn hóa trích dẫn theo Harvard Style.',
      toolsUsed: [
        'Cổng văn bản Chính phủ',
        'DOI / Tạp chí quốc tế',
        'OECD · UNESCO · NIST',
        'Trích dẫn Harvard Style',
      ],
    },
    {
      id: 'bai-3',
      week: 3,
      code: '3.4',
      zhLabel: '第三周',
      title: 'Viết prompt hiệu quả cho các tác vụ học tập',
      shortNavTitle: 'Viết prompt hiệu quả cho các tác vụ học tập',
      subtitle:
        'Thực hành xây dựng và thử nghiệm câu lệnh (Prompt) theo cấp độ với kiến thức môn Luật Dân sự (Bộ luật Dân sự năm 2015)',
      shortCategory: 'Trí tuệ nhân tạo',
      updatedDate: 'Tuần 03',
      coverImage: IMAGE_PATHS.week3,
      coverCaption: 'Lá bài The Fool — Minh họa chặng 03 về khám phá trí tuệ nhân tạo và viết prompt.',
      objectives: [
        'Lựa chọn và phân tích ba tác vụ học tập phổ biến (tóm tắt tài liệu học thuật, giải thích khái niệm phức tạp, tạo bộ câu hỏi ôn tập) gắn với kiến thức môn Luật Dân sự.',
        'Xây dựng các phiên bản prompt tăng dần từ Cơ bản, Cải tiến đến Nâng cao nhằm kiểm soát cấu trúc trình bày, căn cứ pháp lý và độ chính xác.',
        'Thử nghiệm thực tế với công cụ AI và lưu trữ ảnh minh chứng ở phần Phụ lục để đối chiếu kết quả.',
      ],
      steps: [
        {
          id: 's3-1',
          number: '1',
          title: 'I. Lựa chọn và phân tích tác vụ',
          description:
            'Báo cáo lựa chọn **ba tác vụ học tập phổ biến**, sử dụng kiến thức môn **Luật Dân sự** làm nội dung thử nghiệm:\n\n1. **Tóm tắt tài liệu học thuật:** Giúp hệ thống hóa kiến thức, xác định luận điểm và nội dung trọng tâm.\n2. **Giải thích khái niệm phức tạp:** Giúp hiểu bản chất khái niệm, phân biệt các thuật ngữ và vận dụng vào tình huống.\n3. **Tạo bộ câu hỏi ôn tập:** Giúp củng cố kiến thức, kiểm tra khả năng ghi nhớ, phân tích và vận dụng pháp luật.',
        },
        {
          id: 's3-2',
          number: '2',
          title: 'II.1. Xây dựng prompt — Tác vụ tóm tắt tài liệu',
          description:
            '**Chủ đề:** Chế định chiếm hữu trong Bộ luật Dân sự năm 2015.\n\n• **Cơ bản:** Hãy tóm tắt tài liệu sau về chế định chiếm hữu.\n• **Cải tiến:** Hãy tóm tắt tài liệu về chế định chiếm hữu theo các nội dung: khái niệm, hình thức chiếm hữu, chiếm hữu ngay tình và không ngay tình. Trình bày bằng gạch đầu dòng, giữ lại kiến thức quan trọng.\n• **Nâng cao:** Bạn là trợ lý nghiên cứu pháp luật. Hãy xác định luận điểm chính, phân loại kiến thức và căn cứ pháp lý trong tài liệu. Trình bày bằng bảng gồm nội dung, giải thích và căn cứ pháp lý. Cuối cùng, nêu 3 ý trọng tâm cần ghi nhớ. Không tự bổ sung thông tin ngoài tài liệu.',
        },
        {
          id: 's3-3',
          number: '3',
          title: 'II.2. Xây dựng prompt — Tác vụ giải thích khái niệm',
          description:
            '**Chủ đề:** Chiếm hữu ngay tình và không ngay tình.\n\n• **Cơ bản:** Giải thích chiếm hữu ngay tình và chiếm hữu không ngay tình.\n• **Cải tiến:** Giải thích hai khái niệm theo Bộ luật Dân sự năm 2015, nêu đặc điểm, căn cứ pháp lý, ví dụ và lập bảng so sánh.\n• **Nâng cao:** Bạn là giảng viên Luật Dân sự. Hãy giải thích hai khái niệm trên bằng ngôn ngữ dễ hiểu, phân tích căn cứ pháp lý và dấu hiệu nhận biết. Ví dụ: A mua xe từ B nhưng không biết B không phải chủ sở hữu. Hãy phân tích tình huống để xác định tính chất chiếm hữu. Sau đó đưa ra một tình huống tương tự để người học tự vận dụng.',
        },
        {
          id: 's3-4',
          number: '4',
          title: 'II.3. Xây dựng prompt — Tác vụ tạo câu hỏi ôn tập',
          description:
            '**Chủ đề:** Chế định đại diện trong Bộ luật Dân sự năm 2015.\n\n• **Cơ bản:** Tạo 10 câu hỏi ôn tập về chế định đại diện.\n• **Cải tiến:** Tạo 15 câu hỏi gồm trắc nghiệm, tự luận và tình huống pháp lý về chế định đại diện, kèm đáp án.',
        },
        {
          id: 's3-5',
          number: '5',
          title: 'Phụ lục: Ảnh minh chứng',
          description:
            'Kết quả thử nghiệm thực tế các phiên bản câu lệnh trên công cụ AI:\n\n• **Hình 1:** Thử nghiệm prompt tóm tắt tài liệu\n• **Hình 2:** Thử nghiệm prompt giải thích khái niệm\n• **Hình 3:** Thử nghiệm prompt tạo câu hỏi ôn tập',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai3_hinh1.png',
              caption: 'Hình 1: Thử nghiệm prompt tóm tắt tài liệu',
            },
            {
              src: '/assets/aistudio/bai3_hinh2.png',
              caption: 'Hình 2: Thử nghiệm prompt giải thích khái niệm',
            },
            {
              src: '/assets/aistudio/bai3_hinh3.png',
              caption: 'Hình 3: Thử nghiệm prompt tạo câu hỏi ôn tập',
            },
          ],
        },
      ],
      conclusion:
        'Qua ba tác vụ thử nghiệm với môn Luật Dân sự (Bộ luật Dân sự năm 2015), tôi nhận thấy câu lệnh càng nêu rõ vai trò, phạm vi nội dung, căn cứ pháp lý, định dạng trình bày và giới hạn nguồn thì phản hồi của AI càng bám sát nhu cầu học tập và dễ kiểm chứng hơn.',
      toolsUsed: [
        'ChatGPT / Generative AI',
        'Prompt Cơ bản – Cải tiến – Nâng cao',
        'Bộ luật Dân sự năm 2015',
      ],
    },
    {
      id: 'bai-4',
      week: 4,
      code: '4.4',
      zhLabel: '第四周',
      title: 'Thực hành sử dụng các công cụ hợp tác trực tuyến trong dự án nhóm',
      shortNavTitle: 'Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm',
      subtitle:
        'Báo cáo cá nhân · Dự án “Ứng dụng trí tuệ nhân tạo và công nghệ số trong lĩnh vực Kinh tế và Pháp luật”',
      shortCategory: 'Cộng tác số',
      updatedDate: 'Tuần 04',
      coverImage: IMAGE_PATHS.week4,
      coverCaption: 'Lá bài The Magician — Minh họa chặng 04 về giao tiếp và hợp tác trực tuyến.',
      objectives: [
        'Vận dụng hiệu quả các công cụ hợp tác trực tuyến (Trello, Google Docs, Google Drive, Zalo / Microsoft Teams) trong quy trình làm việc nhóm.',
        'Thực hành theo dõi tiến độ nhiệm vụ, chỉnh sửa tài liệu đồng thời bằng nhận xét và lịch sử phiên bản, tổ chức thư mục và phân quyền truy cập hợp lý.',
        'Đánh giá hiệu quả phối hợp, nhận diện khó khăn thực tế và đề xuất giải pháp khắc phục khi triển khai dự án trong một tuần.',
      ],
      steps: [
        {
          id: 's4-1',
          number: '1',
          title: 'I. Giới thiệu dự án và vai trò cá nhân',
          description:
            'Trong quá trình học tập, nhóm chúng tôi thực hiện dự án với chủ đề **“Ứng dụng trí tuệ nhân tạo và công nghệ số trong lĩnh vực Kinh tế và Pháp luật”**. Dự án nhằm tìm hiểu các ứng dụng của trí tuệ nhân tạo, đánh giá lợi ích, hạn chế và tác động của công nghệ đối với lĩnh vực kinh tế và pháp luật.\n\nTrong dự án, tôi tham gia với vai trò thành viên phụ trách nghiên cứu, tổng hợp và hoàn thiện nội dung được phân công. Công việc của tôi bao gồm tìm kiếm tài liệu, xây dựng nội dung, đóng góp ý kiến vào tài liệu chung, trao đổi với các thành viên và quản lý các tệp tài liệu cá nhân. Để thực hiện nhiệm vụ hiệu quả, tôi sử dụng bốn công cụ trực tuyến gồm **Trello**, **Google Docs**, **Google Drive** và **Microsoft Teams**.',
        },
        {
          id: 's4-2',
          number: '2',
          title: 'II.1. Trello – Công cụ quản lý dự án',
          description:
            'Tôi sử dụng **Trello** để theo dõi và quản lý các nhiệm vụ được phân công. Sau khi tham gia bảng làm việc chung của nhóm, tôi tạo và theo dõi các thẻ công việc, trong đó thể hiện nội dung nhiệm vụ, thời hạn hoàn thành và trạng thái thực hiện. Các công việc được phân loại thành ba trạng thái: **chưa thực hiện**, **đang thực hiện** và **đã hoàn thành**. Trong quá trình làm việc, tôi thường xuyên cập nhật tiến độ để các thành viên nắm bắt tình hình chung. Công cụ này giúp tôi chủ động sắp xếp thời gian, xác định mức độ ưu tiên và hạn chế bỏ sót nhiệm vụ.',
          evidenceImage: '/assets/aistudio/bai4_trello_home.png',
          evidenceCaption: 'Không gian làm việc Trello của nhóm.',
        },
        {
          id: 's4-3',
          number: '3',
          title: 'II.2. Google Docs – Công cụ soạn thảo tài liệu cộng tác',
          description:
            'Tôi sử dụng **Google Docs** để trực tiếp xây dựng và chỉnh sửa nội dung dự án trên tài liệu chung. Các hoạt động chính bao gồm bổ sung thông tin nghiên cứu, chỉnh sửa câu chữ, sắp xếp bố cục và đóng góp ý kiến thông qua chức năng nhận xét. Tôi cũng sử dụng **lịch sử phiên bản** để theo dõi những nội dung đã chỉnh sửa và xác định phần đóng góp của bản thân. Google Docs giúp các thành viên có thể làm việc đồng thời, hạn chế việc gửi nhiều phiên bản tài liệu riêng lẻ và tiết kiệm thời gian tổng hợp. Tuy nhiên, khi nhiều người cùng chỉnh sửa, nội dung đôi khi bị trùng lặp hoặc thiếu thống nhất. Tôi khắc phục bằng cách trao đổi với các thành viên trước khi điều chỉnh những phần nội dung liên quan.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai4_gdocs_history.png',
              caption: 'Theo dõi lịch sử phiên bản chỉnh sửa trên Google Docs.',
            },
            {
              src: '/assets/aistudio/bai4_gdocs_comments.png',
              caption: 'Trao đổi, góp ý và giao việc qua tính năng nhận xét (Comments).',
            },
          ],
        },
        {
          id: 's4-4',
          number: '4',
          title: 'II.3. Google Drive – Công cụ lưu trữ và chia sẻ tệp',
          description:
            'Tôi sử dụng **Google Drive** để lưu trữ tài liệu nghiên cứu, bản nháp và các nội dung phục vụ dự án. Để thuận tiện cho việc quản lý, tôi phân chia tài liệu thành các thư mục như tài liệu nghiên cứu, nội dung cá nhân, tài liệu chung và sản phẩm hoàn thiện. Các tệp được đặt tên theo nội dung và phiên bản nhằm tránh nhầm lẫn khi tìm kiếm. Bên cạnh đó, tôi chú ý thiết lập **quyền truy cập** phù hợp: cấp quyền chỉnh sửa cho những thành viên cần đóng góp và quyền xem đối với tài liệu đã hoàn thiện. Việc tổ chức tài liệu khoa học giúp hạn chế thất lạc dữ liệu và nâng cao hiệu quả chia sẻ thông tin.',
          evidenceImage: '/assets/aistudio/bai4_gdrive.png',
          evidenceCaption: 'Cấu trúc thư mục và quản lý quyền truy cập trên Google Drive.',
        },
        {
          id: 's4-5',
          number: '5',
          title: 'II.4. Zalo – Công cụ giao tiếp và trao đổi nhóm',
          description:
            '**Zalo** được sử dụng để duy trì liên lạc và trao đổi công việc giữa các thành viên. Tôi chủ động tham gia thảo luận, phản hồi thông báo, đặt câu hỏi khi chưa rõ nhiệm vụ và chia sẻ tài liệu nghiên cứu. Khi phát hiện nội dung chưa thống nhất, tôi trao đổi với các thành viên để cùng tìm phương án điều chỉnh. Đồng thời, tôi cập nhật tình hình hoàn thành nhiệm vụ để nhóm nắm bắt tiến độ. Công cụ này giúp thông tin trao đổi được tập trung, hạn chế bỏ sót thông báo và hỗ trợ giải quyết vấn đề nhanh chóng.',
          evidenceImage: '/assets/aistudio/bai4_zalo.png',
          evidenceCaption: 'Nhóm trao đổi công việc và gửi tài liệu qua Zalo.',
        },
        {
          id: 's4-6',
          number: '6',
          title: 'III. Nhật ký quá trình thực hiện nhiệm vụ trong một tuần',
          description:
            'Trong tuần thực hiện dự án, tôi triển khai công việc theo từng giai đoạn. **Ngày đầu tiên**, tôi tham gia không gian làm việc chung, tiếp nhận nhiệm vụ và theo dõi kế hoạch trên Trello. **Ngày thứ hai và thứ ba**, tôi tập trung tìm kiếm, chọn lọc tài liệu, lưu trữ thông tin trên Google Drive và bắt đầu xây dựng nội dung trên Google Docs. **Ngày thứ tư và thứ năm**, tôi tiếp tục chỉnh sửa nội dung, cập nhật tiến độ công việc và trao đổi với các thành viên thông qua Microsoft Teams. Trong **hai ngày cuối**, tôi rà soát phần nội dung cá nhân, tiếp nhận góp ý, sắp xếp tài liệu và phối hợp hoàn thiện sản phẩm chung.\n\nTrong suốt quá trình này, tôi chủ động cập nhật trạng thái nhiệm vụ ít nhất **ba lần trong tuần**, đồng thời duy trì trao đổi với các thành viên để kịp thời giải quyết những vấn đề phát sinh. Qua đó, tôi không chỉ hoàn thành phần việc được giao mà còn góp phần đảm bảo tiến độ chung của nhóm.',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai4_trello_board.png',
              caption: 'Bảng phân chia trạng thái To Do – Doing – Done – Completed trên Trello.',
            },
            {
              src: '/assets/aistudio/bai4_trello_card.png',
              caption: 'Chi tiết thẻ công việc kèm mô tả và ngày hết hạn.',
            },
          ],
        },
        {
          id: 's4-7',
          number: '7',
          title: 'IV. Đánh giá hiệu quả, khó khăn và giải pháp',
          description:
            'Việc kết hợp bốn công cụ trực tuyến mang lại hiệu quả tích cực đối với công việc cá nhân. **Trello** giúp quản lý nhiệm vụ và thời hạn; **Google Docs** hỗ trợ chỉnh sửa nội dung cộng tác; **Google Drive** giúp lưu trữ và chia sẻ tài liệu khoa học; **Microsoft Teams** tạo điều kiện trao đổi thông tin nhanh chóng. Sự kết hợp này giúp quá trình làm việc có tính hệ thống, tiết kiệm thời gian và nâng cao khả năng phối hợp giữa các thành viên.\n\nTuy nhiên, tôi cũng gặp phải một số khó khăn. **Thứ nhất**, thời gian cá nhân của các thành viên khác nhau nên đôi khi việc thống nhất tiến độ gặp trở ngại. Tôi khắc phục bằng cách theo dõi deadline trên Trello, chủ động cập nhật công việc và thông báo sớm khi có nguy cơ chậm tiến độ. **Thứ hai**, việc nhiều người cùng chỉnh sửa tài liệu có thể dẫn đến trùng lặp nội dung hoặc bất đồng về cách diễn đạt. Tôi giải quyết bằng cách sử dụng chức năng nhận xét trên Google Docs và trao đổi trước khi thống nhất nội dung. **Thứ ba**, số lượng tài liệu nghiên cứu tương đối nhiều khiến việc tìm kiếm mất thời gian. Tôi khắc phục bằng cách phân chia thư mục trên Google Drive, đặt tên tệp thống nhất và phân biệt rõ bản nháp với bản hoàn thiện.\n\nQua quá trình thực hiện, tôi nhận thấy hiệu quả làm việc nhóm không chỉ phụ thuộc vào công cụ mà còn phụ thuộc vào **tinh thần trách nhiệm** và **sự chủ động** của mỗi thành viên. Việc thường xuyên cập nhật tiến độ, giao tiếp rõ ràng và tổ chức tài liệu khoa học là những yếu tố quan trọng để đảm bảo chất lượng dự án.',
        },
        {
          id: 's4-8',
          number: '8',
          title: 'V. Kết luận',
          description:
            'Thông qua dự án, tôi đã có cơ hội vận dụng các công cụ hợp tác trực tuyến vào hoạt động học tập và làm việc nhóm. Việc sử dụng **Trello**, **Google Docs**, **Google Drive** và **Microsoft Teams** giúp tôi cải thiện kỹ năng quản lý nhiệm vụ, soạn thảo cộng tác, lưu trữ dữ liệu và giao tiếp nhóm hiệu quả hơn.',
        },
      ],
      conclusion:
        'Kết hợp đồng bộ giữa quản lý tiến độ (Trello), soạn thảo cộng tác (Google Docs), lưu trữ có phân quyền (Google Drive) và trao đổi kịp thời (Zalo / Microsoft Teams) cùng tinh thần chủ động của từng thành viên là yếu tố quyết định giúp dự án nhóm hoàn thành đúng hạn và mạch lạc.',
      toolsUsed: [
        'Trello',
        'Google Docs (Nhận xét & Lịch sử phiên bản)',
        'Google Drive',
        'Zalo / Microsoft Teams',
      ],
    },
    {
      id: 'bai-5',
      week: 5,
      code: '5.4',
      zhLabel: '第五周',
      title: 'Sử dụng công cụ AI tạo sinh trong sáng tạo nội dung số',
      shortNavTitle: 'Lập kế hoạch và sáng tạo nội dung số đa phương tiện',
      subtitle:
        'Báo cáo dự án thiết kế infographic “How AI Helps Students Learn English” (AI giúp học sinh học tiếng Anh như thế nào)',
      shortCategory: 'Sáng tạo nội dung',
      updatedDate: 'Tuần 05',
      coverImage: IMAGE_PATHS.week5,
      coverCaption: 'Lá bài The Death — Minh họa chặng 05 về sáng tạo và đổi mới nội dung số.',
      objectives: [
        'Kết hợp có trình tự ba nhóm công cụ AI tạo sinh: ChatGPT (nội dung văn bản), DALL·E / Canva AI Image Generator (hình minh họa) và Canva AI Magic Design (gợi ý bố cục).',
        'Thiết kế infographic “How AI Helps Students Learn English” ngắn gọn, trực quan và phù hợp với học sinh trung học phổ thông.',
        'Đánh giá, chọn lọc và chỉnh sửa đầu ra của AI; so sánh điểm mạnh – hạn chế của từng công cụ và nhìn nhận đúng vai trò hỗ trợ của AI trong sáng tạo.',
      ],
      steps: [
        {
          id: 's5-1',
          number: '1',
          title: 'I. Giới thiệu dự án',
          description:
            'Trong bối cảnh công nghệ số ngày càng phát triển, trí tuệ nhân tạo (AI) đang được ứng dụng trong nhiều hoạt động học tập, trong đó có việc học ngoại ngữ. Đối với môn tiếng Anh, AI có thể hỗ trợ học sinh nhận biết lỗi ngữ pháp, luyện phát âm, bổ sung từ vựng và cải thiện cách diễn đạt khi viết. Những hình thức hỗ trợ này tạo điều kiện để người học chủ động thực hành và nhận được gợi ý ngay trong quá trình học. Tuy nhiên, để sử dụng công cụ một cách hiệu quả, học sinh cần hiểu rõ AI có thể hỗ trợ ở những khía cạnh nào và đâu là những việc vẫn phải tự mình thực hiện.\n\nXuất phát từ nội dung trên, em lựa chọn thực hiện dự án thiết kế infographic với chủ đề **“How AI Helps Students Learn English”** (AI giúp học sinh học tiếng Anh như thế nào). Sản phẩm hướng đến học sinh trung học phổ thông, vì vậy em ưu tiên cách truyền đạt đơn giản, dễ theo dõi và có hình ảnh minh họa phù hợp. Infographic tập trung giới thiệu năm cách AI hỗ trợ việc học tiếng Anh: sửa lỗi ngữ pháp, cải thiện kỹ năng viết, luyện nói và phát âm, mở rộng vốn từ vựng, đồng thời gợi ý kế hoạch học tập phù hợp. Mục tiêu của dự án không chỉ là tạo ra một thiết kế trực quan mà còn giúp người xem hiểu rằng **AI nên được sử dụng như một công cụ hỗ trợ, không thay thế sự chủ động và nỗ lực của bản thân**.',
          evidenceImage: '/assets/aistudio/bai5_infographic_main.png',
          evidenceCaption:
            'Sản phẩm infographic “How AI Helps Students Learn English” — 5 cách AI hỗ trợ học sinh học tiếng Anh.',
        },
        {
          id: 's5-2',
          number: '2',
          title: 'II.1. Công cụ AI tạo văn bản: ChatGPT',
          description:
            'Trong quá trình triển khai, em kết hợp ba nhóm công cụ AI tạo sinh: **ChatGPT** (nội dung văn bản), **DALL·E / Canva AI Image Generator** (hình minh họa) và **Canva AI (Magic Design)** (bố cục và cách trình bày). Ở giai đoạn đầu, **ChatGPT** được sử dụng để:\n\n- Gợi ý những nội dung tiêu biểu về cách AI hỗ trợ học tiếng Anh, xác định các nhóm thông tin nên xuất hiện.\n- Diễn đạt các ý chính thành câu ngắn, dùng từ dễ hiểu, phù hợp với đối tượng học sinh.\n- Tóm tắt, chọn lọc và sắp xếp thông tin để mỗi phần của infographic có một thông điệp rõ ràng, tránh nhiều chữ.\n\n**Prompt 1:** *“Hãy gợi ý 5 cách AI giúp học sinh học tiếng Anh hiệu quả hơn.”*\n\nTừ yêu cầu ban đầu, ChatGPT đề xuất năm hướng hỗ trợ chính: **Sửa lỗi ngữ pháp**, **Luyện phát âm**, **Hỗ trợ viết tiếng Anh**, **Học từ vựng**, và **Cá nhân hóa việc học**. Sau đó em rà soát để năm nội dung không bị trùng nhau và tiếp tục sử dụng **Prompt 2** để có phiên bản ngắn gọn hơn:\n\n**Prompt 2:** *“Viết nội dung ngắn gọn cho infographic về AI hỗ trợ học tiếng Anh.”*',
          evidenceImages: [
            {
              src: '/assets/aistudio/bai5_chatgpt_p1.png',
              caption: 'Kết quả ChatGPT cho Prompt 1 — gợi ý 5 cách AI hỗ trợ học tiếng Anh.',
            },
            {
              src: '/assets/aistudio/bai5_chatgpt_p2.png',
              caption: 'Kết quả ChatGPT cho Prompt 2 — rút gọn nội dung cho infographic.',
            },
          ],
        },
        {
          id: 's5-3',
          number: '3',
          title: 'II.2. Công cụ AI tạo hình ảnh: DALL·E / Canva AI Image Generator',
          description:
            'Sau khi xác định nội dung, em sử dụng công cụ AI tạo hình ảnh để bổ sung phần minh họa cho chủ đề học tiếng Anh cùng công nghệ AI. Vì đối tượng hướng tới là học sinh, em định hướng hình ảnh theo phong cách giáo dục hiện đại, dễ quan sát và có các chi tiết gắn với việc học ngoại ngữ như sách, tai nghe, chatbot, từ vựng và luyện nói.\n\n**Prompt sử dụng:** *“Create a modern educational illustration about students learning English with AI, including books, headphones, chatbot, vocabulary learning, and speaking practice.”*\n\n**Kết quả nhận được:** Hình minh họa có phong cách hiện đại, màu sắc trẻ trung, giúp infographic bớt khô khan và có điểm nhấn thị giác đồng bộ. Tuy vậy, đầu ra không phải lúc nào cũng phù hợp hoàn toàn với ý tưởng ban đầu nên em vẫn chọn lọc, cân nhắc bố cục và điều chỉnh vị trí để hình ảnh hỗ trợ truyền đạt thông tin thay vì gây phân tán.',
          evidenceImage: '/assets/aistudio/bai5_ai_illustration.png',
          evidenceCaption:
            'Hình minh họa “English Learning with AI” do công cụ AI tạo hình ảnh đề xuất.',
        },
        {
          id: 's5-4',
          number: '4',
          title: 'II.3. Công cụ AI hỗ trợ thiết kế: Canva AI (Magic Design)',
          description:
            'Sau khi có nội dung và hình minh họa, em sử dụng **Canva AI (Magic Design)** để tìm phương án trình bày phù hợp:\n\n- Gợi ý các mẫu infographic có cách chia phần rõ ràng, thuận tiện trình bày năm nội dung chính.\n- Đề xuất cách sắp xếp tiêu đề, nội dung ngắn và hình minh họa để người xem dễ theo dõi từng mục.\n- Gợi ý màu sắc và biểu tượng phù hợp với chủ đề học tiếng Anh.\n\n**Prompt sử dụng:** *“Create a modern infographic design about how AI helps students learn English.”*\n\nTừ các phương án đề xuất, em ưu tiên mẫu đơn giản, tiêu đề nổi bật, năm phần phân biệt rõ, chữ dễ đọc và màu sắc không rối mắt; sau đó tự điều chỉnh lại màu sắc, phông chữ và vị trí nội dung.',
          evidenceImage: '/assets/aistudio/bai5_canva_design.png',
          evidenceCaption:
            'Mẫu bố cục infographic do Canva AI (Magic Design) gợi ý cho chủ đề học tiếng Anh.',
        },
        {
          id: 's5-5',
          number: '5',
          title: 'III. Quá trình chỉnh sửa và tích hợp đầu ra của AI',
          description:
            'Em không sử dụng trực tiếp toàn bộ đầu ra của AI mà chọn lọc và chỉnh sửa để phù hợp với mục tiêu infographic, đối tượng học sinh THPT và yêu cầu trình bày ngắn gọn, dễ hiểu:\n\n• **ChatGPT:** Giữ lại 5 ý chính, rút gọn câu chữ và loại bỏ nội dung trùng lặp.\n• **AI tạo ảnh:** Lựa chọn hình minh họa phù hợp, điều chỉnh kích thước và vị trí để hỗ trợ nội dung.\n• **Canva AI:** Tham khảo bố cục, sau đó tự điều chỉnh màu sắc, phông chữ, biểu tượng và cách sắp xếp.\n\nQua đó, em nhận thấy **AI chỉ đóng vai trò hỗ trợ**, còn việc lựa chọn, chỉnh sửa và thống nhất sản phẩm vẫn do em thực hiện.',
        },
        {
          id: 's5-6',
          number: '6',
          title: 'IV. So sánh kết quả từ các công cụ AI khác nhau',
          description:
            'Bảng đối chiếu điểm mạnh và hạn chế của ba công cụ AI tạo sinh đã sử dụng trong dự án:',
          table: {
            headers: ['Công cụ', 'Điểm mạnh', 'Hạn chế'],
            rows: [
              [
                'ChatGPT',
                'Gợi ý ý tưởng, xây dựng và rút gọn nội dung nhanh.',
                'Nội dung đôi khi dài, khái quát, cần biên tập.',
              ],
              [
                'DALL·E / Canva AI Image',
                'Tạo hình minh họa sinh động, trực quan.',
                'Hình ảnh đôi khi chưa sát yêu cầu.',
              ],
              [
                'Canva AI',
                'Gợi ý bố cục, màu sắc và cách trình bày.',
                'Mẫu có sẵn chưa phù hợp hoàn toàn, cần điều chỉnh.',
              ],
            ],
          },
          tableNote:
            'Ba công cụ có thế mạnh riêng, vì vậy việc kết hợp chúng theo từng giai đoạn giúp quá trình thực hiện hiệu quả hơn. Tuy nhiên, em vẫn cần kiểm tra và chọn lọc đầu ra trước khi sử dụng.',
        },
        {
          id: 's5-7',
          number: '7',
          title: 'V. Vai trò của AI trong quá trình sáng tạo',
          description:
            '**1. Những phần AI làm tốt:**\n• Gợi ý ý tưởng và nội dung nhanh chóng.\n• Hỗ trợ diễn đạt, rút gọn văn bản.\n• Tạo hình minh họa trực quan.\n• Đề xuất bố cục và cách trình bày.\nNhờ đó, em tiết kiệm thời gian và có thêm phương án để lựa chọn, hoàn thiện sản phẩm.\n\n**2. Những hạn chế của AI:**\n• Nội dung có thể dài, chung chung hoặc chưa chính xác.\n• Hình ảnh đôi khi chưa đúng với yêu cầu.\n• Bố cục gợi ý chưa phù hợp hoàn toàn với đối tượng và mục tiêu.\nVì vậy, em cần kiểm tra, chọn lọc và chỉnh sửa đầu ra thay vì sử dụng một cách máy móc.\n\n**3. AI thay đổi quy trình sáng tạo như thế nào:**\nAI giúp quá trình sáng tạo chuyển từ việc tự xây dựng mọi thứ từ đầu sang việc đặt yêu cầu, đánh giá và điều chỉnh các phương án được gợi ý. Em chủ động định hướng nội dung, lựa chọn kết quả phù hợp và chịu trách nhiệm về sản phẩm cuối cùng.\n\n**4. Các vấn đề đạo đức cần cân nhắc:**\nKhi sáng tạo với AI, cần kiểm tra độ chính xác thông tin, lưu ý vấn đề bản quyền đối với hình ảnh/mẫu thiết kế và minh bạch vai trò hỗ trợ của công cụ AI.',
        },
      ],
      conclusion:
        'Kết hợp có chọn lọc giữa ChatGPT, DALL·E / Canva AI Image Generator và Canva AI (Magic Design) giúp rút ngắn thời gian lên ý tưởng và trực quan hóa sản phẩm, nhưng chất lượng cuối cùng của infographic vẫn phụ thuộc vào khả năng biên tập, thẩm mỹ và trách nhiệm của người thực hiện.',
      toolsUsed: [
        'ChatGPT',
        'DALL·E / Canva AI Image Generator',
        'Canva AI (Magic Design)',
        'Infographic tiếng Anh THPT',
      ],
    },
    {
      id: 'bai-6',
      week: 6,
      code: '6.4',
      zhLabel: '第六周',
      title: 'Sử dụng AI có trách nhiệm và đạo đức trong học tập, nghiên cứu',
      shortNavTitle: 'Sử dụng AI có trách nhiệm trong học tập và nghiên cứu',
      subtitle:
        'Báo cáo bài tập · Phân tích chính sách, nhật ký dùng AI, đạo đức học thuật và bộ sáu nguyên tắc cá nhân',
      shortCategory: 'An toàn & Đạo đức',
      updatedDate: 'Tuần 06',
      coverImage: IMAGE_PATHS.week6,
      coverCaption: 'Lá bài The Lovers — Minh họa chặng 06 về an toàn và liêm chính học thuật.',
      hasCustomSvgPlate: false,
      objectives: [
        'Phân tích và đối chiếu chính sách sử dụng AI của Trường ĐH Mở TP.HCM (QĐ 623/QĐ-ĐHM), dự thảo Quy chế đào tạo đại học của Bộ GD&ĐT và hướng dẫn của UNESCO (2023).',
        'Thực hiện nhiệm vụ học tập có sự hỗ trợ của AI kèm nhật ký prompt minh bạch, kiểm chứng nguồn gốc và chỉnh sửa độc lập.',
        'Xây dựng bộ sáu nguyên tắc cá nhân và infographic tổng hợp về ranh giới giữa hỗ trợ hợp lý – gian lận, sở hữu trí tuệ và phát triển kỹ năng.',
      ],
      steps: [
        {
          id: 's6-1',
          number: '1',
          title: 'Phân tích chính sách về sử dụng AI trong học tập và nghiên cứu',
          description:
            'Báo cáo lấy **Trường Đại học Mở TP. Hồ Chí Minh** làm trường tham chiếu chính vì đây là cơ sở đã ban hành quy định cụ thể với ngưỡng định lượng, đồng thời đối chiếu với dự thảo của **Bộ Giáo dục và Đào tạo** và hướng dẫn của **UNESCO**. (**Bảng 1.** Tóm tắt và nhận định một số chính sách về AI trong giáo dục đại học):',
          table: {
            headers: ['Nguồn chính sách', 'Điểm chính', 'Nhận định'],
            rows: [
              [
                'ĐH Mở TP.HCM — QĐ 623/QĐ-ĐHM (04/4/2025)',
                'Không được dùng AI tạo sinh để làm thay toàn bộ bài tập, bài thi, luận văn, luận án; nội dung do AI tạo ra không vượt quá 20% bài làm. Văn bản áp dụng cho chương trình thạc sĩ, tiến sĩ.',
                'Ngưỡng rõ ràng, dễ thực thi. Tuy nhiên tỷ lệ phần trăm khó đo chính xác và chưa phản ánh phần AI đóng góp là cốt lõi hay chỉ là phụ trợ.',
              ],
              [
                'Bộ GD&ĐT — Dự thảo Quy chế đào tạo đại học (thay TT 08/2021)',
                'Lần đầu đưa thuật ngữ “trí tuệ nhân tạo” vào văn bản quy phạm với các nguyên tắc minh bạch, công bằng trong đánh giá và liêm chính học thuật. Hiện mới là dự thảo, chưa có hiệu lực.',
                'Đúng hướng nhưng còn thiếu tiêu chí định lượng và chế tài chung, khiến các trường tự diễn giải khác nhau.',
              ],
              [
                'UNESCO — Hướng dẫn về AI tạo sinh trong giáo dục và nghiên cứu (2023)',
                'Khuyến nghị tiếp cận lấy con người làm trung tâm; khẳng định việc tìm hiểu thế giới thực qua nghiên cứu không được suy giảm vì dùng công cụ AI.',
                'Là khung nguyên tắc chung, cần được trường cụ thể hóa thành quy định áp dụng được.',
              ],
            ],
          },
          tableNote:
            'Nhận định cá nhân: Theo Lê Thị Hồng Hạnh (2026), Đại học Bách khoa Hà Nội và Đại học Quốc gia Hà Nội cũng đang xây dựng khung năng lực số và tiêu chí liêm chính học thuật tạm thời; cùng một hành vi dùng AI có thể bị xử lý khác nhau tùy trường. Tôi cho rằng cách tiếp cận “cho dùng có kiểm soát, bắt buộc khai báo” hợp lý hơn lệnh cấm, vì cấm hoàn toàn vừa khó thực thi vừa làm mất cơ hội học tập. Do quy định chưa thống nhất, tôi chọn áp dụng chuẩn cao nhất: khai báo mọi lần dùng AI và luôn hỏi giảng viên khi chưa rõ.',
        },
        {
          id: 's6-2',
          number: '2',
          title: 'Thực hiện nhiệm vụ học tập với sự hỗ trợ của AI',
          description:
            '**Nhiệm vụ:** tổng hợp tài liệu về chính sách sử dụng AI của các trường đại học Việt Nam (phục vụ Mục 1).\n**Công cụ:** **Claude (Anthropic)**, mô hình **Claude Sonnet 5.5**, sử dụng ngày **04/12/2026**.\n\n**Bảng 2.** Nhật ký prompt, đầu ra và cách xử lý:',
          table: {
            headers: ['Lượt', 'Prompt đã dùng', 'Đầu ra của AI (tóm tắt)', 'Đánh giá, chỉnh sửa và tích hợp'],
            rows: [
              [
                '1',
                'Gửi nguyên văn đề bài và yêu cầu: “Viết báo cáo và chèn ảnh minh hoạ”.',
                'AI tìm kiếm web, đọc bài nghiên cứu của Lê Thị Hồng Hạnh (2026), tổng hợp QĐ 623/QĐ-ĐHM, dự thảo Quy chế đào tạo và hướng dẫn UNESCO; soạn bản nháp báo cáo và infographic.',
                'Đối chiếu từng thông tin với nguồn; giữ lại thông tin có nguồn truy xuất được, loại các tài liệu không rõ xuất xứ (như bài tập của sinh viên khác).',
              ],
              [
                '2',
                '“QĐ 623 áp dụng cho đối tượng nào? Phần nào là quy định có hiệu lực, phần nào mới là dự thảo?”',
                'AI xác nhận QĐ 623 áp dụng cho thạc sĩ, tiến sĩ; Quy chế đào tạo đại học mới ở mức dự thảo.',
                'Sửa lại Bảng 1 để không áp dụng ngưỡng 20% cho sinh viên đại học; ghi rõ tình trạng pháp lý từng văn bản.',
              ],
              [
                '3',
                '“Gợi ý ví dụ minh hoạ cho ba vấn đề đạo đức trong học thuật.”',
                'AI đưa ba tình huống mẫu (nhờ viết cả bài, trích dẫn bịa, tóm tắt thay đọc).',
                'Chọn và viết lại ví dụ theo trải nghiệm của bản thân; bổ sung phân tích liên kết giữa các vấn đề ở Mục 3.',
              ],
            ],
          },
          tableNote:
            'Cách đánh giá và tích hợp: Tôi xem đầu ra của AI là bản nháp cần kiểm tra theo bốn bước: (1) kiểm chứng nguồn gốc, ưu tiên văn bản gốc hơn tài liệu thứ cấp; (2) kiểm tra phạm vi áp dụng và tình trạng hiệu lực; (3) viết lại bằng lập luận và văn phong của mình; (4) tự quyết định khung phân tích, nhận định và nguyên tắc cá nhân. AI giúp tôi tiết kiệm thời gian tìm và tổng hợp tài liệu, còn phần đánh giá và kết luận là của tôi.',
        },
        {
          id: 's6-3',
          number: '3',
          title: 'Phân tích các vấn đề đạo đức trong sử dụng AI ở môi trường học thuật',
          description:
            '**3.1. Ranh giới giữa hỗ trợ hợp lý và gian lận học thuật**\nTôi dùng bốn câu hỏi để xác định ranh giới: Ai là người tư duy và quyết định nội dung? Việc dùng AI có được khai báo không? Quy định của trường và giảng viên có cho phép không? Bài tập này đang đánh giá năng lực nào? Ví dụ, nhờ AI sửa lỗi ngữ pháp cho đoạn văn tự viết là **hỗ trợ**; nhờ AI viết cả tiểu luận rồi chỉnh vài từ là **gian lận** vì sản phẩm không còn phản ánh năng lực của người nộp. Ngưỡng 20% của ĐH Mở TP.HCM giúp định lượng, nhưng một đoạn AI chiếm 10% mà là phần lập luận chính vẫn có thể là vi phạm; vì vậy ranh giới cần xét cả **bản chất đóng góp**, không chỉ tỷ lệ.\n\n**3.2. Quyền sở hữu trí tuệ và trích dẫn**\nAI có thể “bịa” tài liệu tham khảo hoặc tổng hợp nội dung từ các tác phẩm có bản quyền mà không nêu nguồn. Nếu tôi chép nguyên một trích dẫn không tồn tại vào bài, tôi vi phạm cả tính trung thực lẫn quyền tác giả của nguồn thật. Theo Lê Thị Hồng Hạnh (2026), pháp luật sở hữu trí tuệ Việt Nam chưa quy định rõ quyền tác giả đối với sản phẩm có AI tham gia, nên trách nhiệm trước mắt thuộc về người dùng: kiểm chứng nguồn gốc, trích dẫn tác giả thật, khai báo việc dùng AI và không đưa dữ liệu cá nhân hay tài liệu chưa công bố vào công cụ AI. Vấn đề này gắn với 3.1 vì khai báo minh bạch chính là điều kiện để việc dùng AI không bị coi là gian lận.\n\n**3.3. Tác động đến quá trình học tập và phát triển kỹ năng**\nAI giúp giải thích khái niệm theo nhịp riêng và phản hồi tức thì, nhưng các nghiên cứu cũng cảnh báo nguy cơ suy giảm tư duy độc lập khi lạm dụng. Ví dụ, nếu luôn nhờ AI tóm tắt thay vì tự đọc, điểm bài tập có thể vẫn tốt nhưng kỹ năng đọc phản biện sẽ yếu đi và lộ ra khi thi vấn đáp hay bảo vệ dự án, những hình thức mà nhà trường đang có xu hướng tăng cường. Ba vấn đề liên kết với nhau: gian lận làm mất giá trị đánh giá (**3.1**), nguồn không kiểm chứng làm hỏng nền tảng tri thức (**3.2**), và cả hai cùng làm thui chột kỹ năng mà bằng cấp phải chứng nhận (**3.3**).',
        },
        {
          id: 's6-4',
          number: '4',
          title: 'Bộ nguyên tắc cá nhân về sử dụng AI có trách nhiệm',
          description:
            '**Bảng 3.** Sáu nguyên tắc cá nhân và liên hệ với các vấn đề đạo đức:',
          table: {
            headers: ['Nguyên tắc', 'Cách áp dụng cụ thể', 'Liên hệ mục'],
            rows: [
              [
                '1. Tôi là tác giả',
                'Tự xây dựng lập luận và kết luận; không nộp nội dung mà tôi không giải thích được bằng lời của mình.',
                '3.1, 3.3',
              ],
              [
                '2. Đọc quy định trước',
                'Kiểm tra quy định của trường và yêu cầu của từng môn trước khi dùng AI; chưa rõ thì hỏi giảng viên.',
                '3.1',
              ],
              [
                '3. Khai báo minh bạch',
                'Ghi rõ công cụ, ngày dùng, mục đích và phần đã dùng trong mỗi bài nộp.',
                '3.1, 3.2',
              ],
              [
                '4. Kiểm chứng mọi thông tin',
                'Tra lại số liệu và tài liệu từ nguồn gốc; không dùng trích dẫn AI đưa ra nếu chưa mở được nguồn thật.',
                '3.2',
              ],
              [
                '5. Tự làm trước, hỏi AI sau',
                'Tự nháp ý tưởng hoặc lời giải trước; dùng AI để phản biện, giải thích, không để né việc học.',
                '3.3',
              ],
              [
                '6. Bảo vệ dữ liệu và bản quyền',
                'Không đưa thông tin cá nhân, tài liệu mật hay tài liệu có bản quyền toàn văn vào công cụ AI.',
                '3.2',
              ],
            ],
          },
        },
        {
          id: 's6-5',
          number: '5',
          title: 'Infographic: “Sử dụng AI có trách nhiệm trong học thuật”',
          description:
            'Infographic tổng hợp ranh giới giữa hỗ trợ hợp lý – vùng xám – gian lận, ba vấn đề đạo đức cốt lõi, sáu nguyên tắc cá nhân và quy trình 4 bước (*Hỏi → Kiểm chứng → Viết lại → Khai báo*):',
          evidenceImage: '/assets/aistudio/bai6_infographic.png',
          evidenceCaption:
            'Hình 1. Infographic tổng hợp ranh giới, vấn đề đạo đức và nguyên tắc sử dụng AI',
        },
        {
          id: 's6-6',
          number: '6',
          title: 'Kết luận',
          description:
            'Qua bài tập, tôi nhận ra AI có giá trị lớn khi được dùng như công cụ hỗ trợ tìm kiếm, tổng hợp và phản biện, nhưng giá trị của bài học vẫn nằm ở **quá trình tư duy của chính mình**. Ba vấn đề đạo đức (liêm chính học thuật, sở hữu trí tuệ, kỹ năng học tập) là cơ sở để tôi xây dựng **sáu nguyên tắc** ở trên và sẽ áp dụng chúng ở các môn học tiếp theo.',
        },
        {
          id: 's6-7',
          number: '7',
          title: 'Tài liệu tham khảo',
          description: 'Danh mục nguồn tài liệu được tham chiếu trong báo cáo:',
          references: [
            'Anthropic (2026). Claude Sonnet 5.5 [Mô hình ngôn ngữ lớn]. https://claude.ai',
            'Bộ Giáo dục và Đào tạo (2026). Dự thảo Thông tư ban hành Quy chế đào tạo trình độ đại học.',
            'Lê Thị Hồng Hạnh (2026). Quản lý nhà nước đối với ứng dụng trí tuệ nhân tạo trong giáo dục đại học ở Việt Nam. Tạp chí Quản lý nhà nước, 29/07/2026. https://quanlynhanuoc.vn',
            'Trường Đại học Mở TP. Hồ Chí Minh (2025). Quyết định số 623/QĐ-ĐHM ngày 04/4/2025 ban hành Quy định sử dụng các công cụ AI tạo sinh trong học tập và nghiên cứu khoa học (trình độ thạc sĩ, tiến sĩ).',
            'UNESCO (2023). Hướng dẫn về AI tạo sinh trong giáo dục và nghiên cứu. https://unesdoc.unesco.org/ark:/48223/pf0000393269',
          ],
        },
      ],
      conclusion:
        'Sử dụng AI có trách nhiệm không phải là tránh xa công nghệ mà là luôn giữ vai trò tác giả: hiểu quy định, tự tư duy trước, kiểm chứng mọi nguồn trích dẫn và khai báo minh bạch trong từng sản phẩm học tập.',
      toolsUsed: [
        'Claude (Anthropic) · Sonnet 5.5',
        'QĐ 623/QĐ-ĐHM & UNESCO (2023)',
        'Bộ 6 nguyên tắc đạo đức AI',
        'Infographic học thuật',
      ],
    },
  ],
  reflection: {
    experienceParagraphs: [
      'Khi mới bắt đầu dựng portfolio cho học phần Nhập môn Công nghệ số và Trí tuệ Nhân tạo, tôi từng loay hoay giữa việc làm một bản trình bày thật đơn giản hay dành thời gian xây dựng một không gian đọc thực sự mang dấu ấn riêng. Sau sáu tuần lần lượt hoàn thiện từng bài tập từ 1.4 đến 6.4, tôi chọn cách trình bày mọi thứ như một cuốn hồ sơ học tập gọn gàng — chậm rãi, rõ ràng và tôn trọng người xem.',
      'Quá trình biên tập lại sáu tuần học giúp tôi nhìn thấy những mảnh ghép tưởng chừng rời rạc hóa ra lại nối tiếp rất chặt chẽ: bắt đầu từ kỷ luật sắp xếp máy tính, tiến tới năng lực tra cứu và kiểm chứng nguồn tin, học cách dùng AI có giới hạn và cộng tác văn minh, trau chuốt kỹ năng làm sản phẩm truyền thông số, và khép lại bằng sự tỉnh táo trong an toàn và liêm chính học thuật.',
    ],
    favoriteHighlightTitle: 'Khoảnh khắc mọi nguyên lý hội tụ trong một sản phẩm thật',
    favoriteHighlightBody:
      'Điểm tôi tâm đắc nhất không nằm ở một bài tập riêng lẻ, mà ở việc chính cuốn Digital Portfolio này trở thành bài kiểm tra tổng hợp cho mọi điều mình đã học: đặt tên tệp gọn gàng, trích dẫn trung thực, tiết chế màu sắc theo quy tắc 60–30–10 và luôn giữ vai trò người quyết định trong từng bước thực hiện.',
    keySkills: [
      {
        id: 'ks-1',
        weekCode: '1.4',
        skill: 'Kỷ luật tổ chức dữ liệu',
        insight: 'Xây dựng cây thư mục phân tầng rõ ràng và thói quen sao lưu định kỳ giúp tránh thất lạc tài liệu.',
      },
      {
        id: 'ks-2',
        weekCode: '2.4',
        skill: 'Tư duy kiểm chứng nguồn tin',
        insight: 'Sử dụng toán tử tìm kiếm kết hợp khung CRAAP để phân biệt dữ liệu pháp lí đáng tin với thông tin nhiễu.',
      },
      {
        id: 'ks-3',
        weekCode: '3.4',
        skill: 'Đặt câu lệnh & phản biện AI',
        insight: 'Biết cách dẫn dắt ngữ cảnh rõ ràng và luôn kiểm tra lại sự thật thay vì phụ thuộc hoàn toàn.',
      },
      {
        id: 'ks-4',
        weekCode: '4.4',
        skill: 'Cộng tác văn minh trên đám mây',
        insight: 'Phân quyền tệp cẩn trọng, dùng chế độ Suggesting và giao tiếp rõ ràng trong email học thuật.',
      },
      {
        id: 'ks-5',
        weekCode: '5.4',
        skill: 'Thẩm mỹ trình bày tối giản',
        insight: 'Sử dụng khoảng trắng, độ tương phản và phân cấp chữ để dẫn dắt ánh mắt người đọc nhẹ nhàng.',
      },
      {
        id: 'ks-6',
        weekCode: '6.4',
        skill: 'Ý thức bảo mật & liêm chính',
        insight: 'Chủ động bảo vệ tài khoản bằng 2FA, tôn trọng quyền riêng tư và ghi nguồn minh bạch.',
      },
    ],
    challenges: [
      {
        id: 'ch-1',
        challenge: 'Sắp xếp lại minh chứng từ 6 tuần rải rác',
        solution:
          'Dành một buổi rà soát toàn bộ ảnh chụp màn hình và đường link theo đúng cấu trúc 1.4 → 6.4, đổi tên thống nhất trước khi đưa lên portfolio.',
      },
      {
        id: 'ch-2',
        challenge: 'Cân bằng yếu tố thẩm mỹ Adventure Time để vừa sinh động vừa chuyên nghiệp',
        solution:
          'Áp dụng nghiêm ngặt nguyên tắc tiết chế: giữ tối thiểu 40% khoảng trống, dùng đường kẻ mảnh 1px và chỉ nhấn sắc đỏ ở các điểm nhấn và nút chính.',
      },
      {
        id: 'ch-3',
        challenge: 'Kiểm soát chất lượng thông tin khi tham khảo công cụ số',
        solution:
          'Luôn đọc lại từng câu chữ, đối chiếu với hướng dẫn gốc trên LMS và tự biên tập bằng giọng văn chân thực của bản thân.',
      },
    ],
    futureDirection:
      'Trong các học kỳ tới tại Trường Đại học Luật, ĐHQGHN, tôi dự định tiếp tục cập nhật hồ sơ này như một thư viện học tập sống — bổ sung thêm các tiểu luận Luật Kinh Tế, sản phẩm truyền thông (video, infographic) và ghi chép phản tư sau mỗi cột mốc mới.',
  },
};
