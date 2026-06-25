// src/locales/translations.ts

export const translations = {
  en: {
    nav: {
      features: "Features",
      faq: "FAQ",
      download: "Download",
      privacy: "Privacy Policy",
      terms: "Terms of Service"
    },
    hero: {
      title: "Identify Colors, Freeze the Moment.",
      subtitle: "Color Scan is a premium, lightweight utility app that captures real-world colors instantly. Turn your smartphone camera into a smart color scanner, identify closest matching color names locally, copy multi-format codes, and calculate complementary palettes.",
      downloadApk: "Download APK",
      googlePlay: "Get it on Google Play",
      playstoreSubtitle: "Requires Android 7.0+",
      apkSubtitle: "Direct download (v1.0.0)"
    },
    features: {
      title: "Powerful Color Scanner In Your Pocket",
      subtitle: "Stop struggling with shaky hands and dynamic color changes. Color Scan strips away complex architecture to deliver a fast, offline color analyzer.",
      list: [
        {
          title: "Real-time Scanning with Target",
          desc: "Aim the central crosshair at any surface. The app converts camera frames (YUV_420_888) to RGB and HEX formats dynamically in real-time."
        },
        {
          title: "Anti-Shake Shutter Freeze",
          desc: "Press the shutter button to 'freeze' the frame. Hand shakes won't shift your colors, giving you a steady view to save or copy."
        },
        {
          title: "Local Euclid Color Matcher",
          desc: "Calculates colors.json coordinates to find the nearest matching color name using 3D Euclidean distance vector math entirely offline."
        },
        {
          title: "Complementary Colors & Room DB",
          desc: "Generate contrast palettes, input HEX/RGB codes manually, and store histories safely on Room DB with sorting support."
        }
      ]
    },
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Have questions about Color Scan? Check our answers below. For further support, contact our team.",
      list: [
        {
          q: "Does Color Scan require an internet connection?",
          a: "No! Color Scan operates entirely offline. The color matching engine reads a local dictionary, and Room database runs directly on your device. No internet is needed to scan or save colors."
        },
        {
          q: "Why does the app require Camera permission?",
          a: "The camera permission is strictly used to display the real-time preview and analyze pixels at the center of the crosshair. We do not record video, take photos, or upload any camera data to our servers."
        },
        {
          q: "How does the Shutter/Freeze button help?",
          a: "When holding a phone, slight hand tremors can cause the camera focus and lighting to shift, causing the color codes to bounce around. Freezing locks the frame, letting you copy or save the exact color without rush."
        },
        {
          q: "What data does the app collect?",
          a: "None. Color Scan is built on indie privacy-first values. Your scanned colors are stored in a local SQLite file managed by Room Database. No personal information, telemetry, or file logs are shared."
        }
      ]
    },
    footer: {
      desc: "An elegant, lightning-fast offline color capture tool with anti-shake shutter freeze and local matching engine.",
      links: "Quick Links",
      legal: "Legal Info",
      rights: "All rights reserved."
    },
    privacy: {
      title: "Privacy Policy",
      lastUpdated: "Last updated: June 25, 2026",
      introduction: "Color Scan (referred to as \"we\", \"our\", or \"the App\") values your privacy. This policy outlines how the application handles device hardware permissions and local database assets.",
      sections: [
        {
          heading: "1. Information We Collect",
          content: "Color Scan does not collect personal identifiers, email addresses, names, locations, or hardware tracking codes (such as IMEI). It is designed to work completely offline without user registration."
        },
        {
          heading: "2. Camera Access Permissions",
          content: "The App requests standard Camera access to show the preview stream and analyze central pixels. This image stream is analyzed frame-by-frame entirely on device RAM. No photo files are saved, and no media assets are uploaded."
        },
        {
          heading: "3. Local Database & Room Storage",
          content: "Scanned color codes, RGB parameters, and localized names are stored on your device in a Room SQLite database. This storage is localized to the application's sandbox and is deleted when you uninstall the app."
        },
        {
          heading: "4. AdMob Advertisements",
          content: "We integrate AdMob SDK to show banner ads and interstitial advertisements. These services may collect basic telemetry required for ad target delivery, in compliance with Google Play Developer policies. Advertisements do not access your local color history."
        },
        {
          heading: "5. Children's Privacy",
          content: "Because Color Scan collects zero personally identifiable information, the App complies with child protection guidelines and is safe for users of all ages."
        },
        {
          heading: "6. Policy Changes",
          content: "We may update this policy occasionally to support new platform capabilities. Changes are posted instantly on this landing page."
        },
        {
          heading: "7. Contact Us",
          content: "If you have questions about offline database structures or code details, contact us at support@colorscan.com."
        }
      ]
    },
    terms: {
      title: "Terms of Service",
      lastUpdated: "Last updated: June 25, 2026",
      introduction: "By installing or using the Color Scan application, you agree to these Terms of Service. Please read them carefully before using the scanner.",
      sections: [
        {
          heading: "1. License Grant",
          content: "We grant you a personal, non-exclusive, non-transferable, revocable license to run the Color Scan app on compatible Android devices for personal, utility purposes."
        },
        {
          heading: "2. Captured Content Responsibility",
          content: "You are responsible for color codes and palettes saved in the application history. Color Scan does not verify color accuracy for industrial print runs or safety-critical engineering, and is provided as a creative helper."
        },
        {
          heading: "3. Intellectual Property Rights",
          content: "All app icons, animations, code components, assets (like colors.json containing translated names), and layout files are the intellectual property of our development team. Re-compiling or re-publishing the binary is prohibited."
        },
        {
          heading: "4. Monetization & AdMob Integration",
          content: "AdMob advertisements are shown inside the App to support maintenance. Users acknowledge ads might appear on color copy/save events and agree not to use modified binaries that bypass advertising views."
        },
        {
          heading: "5. Disclaimer of Warranties",
          content: "COLOR SCAN IS PROVIDED \"AS IS\" WITHOUT ANY EXPLICIT OR IMPLIED WARRANTY. WE DO NOT GUARANTEE PERFECT COLOR ACCURACY ACROSS DIFFERENT DEVICE CAMERA SENSORS, LENS COATINGS, OR AMBIENT LIGHTING CONDITIONS."
        },
        {
          heading: "6. Limitation of Liability",
          content: "WE ARE NOT LIABLE FOR ANY LOSS, DEVICE SHUTDOWNS, OR DESIGN DISCREPANCIES RESULTING FROM THE USE OF THE APP. COLOR REPRESENTATIONS MIGHT VARY SIGNIFICANTLY ON UNCALIBRATED SCREEN PANELS."
        },
        {
          heading: "7. Contact Details",
          content: "For enquiries about commercial utilization or code extensions, please reach out to legal@colorscan.com."
        }
      ]
    }
  },
  vi: {
    nav: {
      features: "Tính năng",
      faq: "FAQ",
      download: "Tải ứng dụng",
      privacy: "Chính sách bảo mật",
      terms: "Điều khoản sử dụng"
    },
    hero: {
      title: "Nhận diện màu sắc, Đóng băng khung hình.",
      subtitle: "Color Scan là ứng dụng tiện ích cao cấp, siêu nhẹ giúp nhận diện màu sắc thực tế ngay lập tức. Biến camera điện thoại thành máy quét màu thông minh, tìm tên màu tiếng Việt ngoại tuyến, sao chép mã đa định dạng và tính toán phối màu tương tương bổ.",
      downloadApk: "Tải xuống APK",
      googlePlay: "Tải trên Google Play",
      playstoreSubtitle: "Yêu cầu Android 7.0+",
      apkSubtitle: "Tải trực tiếp (v1.0.0)"
    },
    features: {
      title: "Máy Quét Màu Mạnh Mẽ Trong Tầm Tay",
      subtitle: "Không còn lo lắng việc rung tay làm lệch tâm ngắm hay màu sắc thay đổi liên tục dưới ánh đèn. Color Scan tinh giản kiến trúc để mang lại trải nghiệm quét màu offline siêu tốc.",
      list: [
        {
          title: "Quét thời gian thực với tâm ngắm",
          desc: "Hướng tâm ngắm cố định vào bất kỳ vật thể nào. Hệ thống tự động chuyển đổi luồng ảnh (YUV_420_888) sang hệ màu RGB và mã HEX trực tiếp."
        },
        {
          title: "Đóng băng khung hình chống rung",
          desc: "Nhấn nút Capture dạng Shutter để khóa cứng hình ảnh. Rung tay sẽ không làm nhảy màu, giúp bạn thong thả xem, lưu trữ hoặc sao chép."
        },
        {
          title: "Khớp tên màu Euclid cục bộ",
          desc: "Đối chiếu mã màu với bảng colors.json gồm hàng ngàn mã màu chuẩn Việt qua thuật toán khoảng cách vector Euclid 3D hoàn toàn offline."
        },
        {
          title: "Màu bổ túc & Lịch sử Room DB",
          desc: "Tự động gợi ý màu tương tương tương phản, hỗ trợ nhập tay mã màu thủ công và lưu trữ lịch sử quét bền vững với Room SQLite tiện lợi."
        }
      ]
    },
    faq: {
      title: "Các Câu Hỏi Thường Gặp",
      subtitle: "Bạn có câu hỏi về Color Scan? Dưới đây là các giải đáp chi tiết. Nếu cần hỗ trợ thêm, hãy liên hệ với chúng tôi.",
      list: [
        {
          q: "Color Scan có cần kết nối mạng không?",
          a: "Hoàn toàn không! Color Scan hoạt động ngoại tuyến 100%. Bộ công cụ khớp tên màu đọc file colors.json lưu trong bộ nhớ và Room database lưu trực tiếp trên thiết bị của bạn."
        },
        {
          q: "Tại sao ứng dụng cần quyền truy cập Camera?",
          a: "Quyền camera chỉ được sử dụng duy nhất để hiển thị hình ảnh xem trước và lấy pixel màu ở chính giữa tâm ngắm. Chúng tôi không quay video, không chụp ảnh và không gửi bất kỳ hình ảnh nào lên máy chủ."
        },
        {
          q: "Nút Capture/Freeze hoạt động như thế nào?",
          a: "Trong thực tế khi cầm điện thoại quét màu, tay bị rung sẽ làm lệch tâm ngắm khiến mã màu nhảy liên tục. Khi bấm Capture, camera sẽ đóng băng giúp khóa kết quả hiện tại để bạn rảnh tay sao chép hoặc lưu lại."
        },
        {
          q: "Ứng dụng có thu thập dữ liệu cá nhân không?",
          a: "Không. Color Scan được xây dựng theo tiêu chuẩn bảo mật dữ liệu tuyệt đối. Lịch sử quét màu của bạn được lưu cục bộ trong máy qua Room DB. Không có thông tin đo lường hay dữ liệu cá nhân nào bị thu thập."
        }
      ]
    },
    footer: {
      desc: "Trình quét màu ngoại tuyến thanh lịch, siêu nhanh với chế độ đóng băng camera chống rung tay và bộ khớp tên màu tiếng Việt cục bộ.",
      links: "Liên kết nhanh",
      legal: "Thông tin pháp lý",
      rights: "Bảo lưu mọi quyền."
    },
    privacy: {
      title: "Chính sách bảo mật",
      lastUpdated: "Cập nhật lần cuối: Ngày 25 tháng 6 năm 2026",
      introduction: "Color Scan (gọi tắt là \"chúng tôi\", hoặc \"Ứng dụng\") cam kết bảo vệ quyền riêng tư của bạn. Chính sách này quy định cách chúng tôi xử lý các quyền phần cứng và lưu trữ cục bộ.",
      sections: [
        {
          heading: "1. Thông tin thu thập",
          content: "Color Scan không yêu cầu đăng ký tài khoản, không thu thập địa chỉ email, tên, vị trí hoặc mã định danh thiết bị (IMEI). Ứng dụng chạy hoàn toàn độc lập."
        },
        {
          heading: "2. Quyền truy cập Camera",
          content: "Ứng dụng xin quyền Camera để hiển thị luồng hình ảnh quét màu. Luồng ảnh này được xử lý frame-by-frame trực tiếp trên RAM của thiết bị. Không có tệp hình ảnh nào được ghi lại hay gửi qua mạng."
        },
        {
          heading: "3. Cơ sở dữ liệu Room cục bộ",
          content: "Lịch sử quét màu của bạn (HEX, RGB, tên màu và thời gian) được lưu trữ trực tiếp trong bộ nhớ cục bộ bằng Room Database. Dữ liệu này nằm trong vùng an toàn của ứng dụng và sẽ mất khi gỡ ứng dụng."
        },
        {
          heading: "4. Quảng cáo AdMob",
          content: "Ứng dụng tích hợp SDK quảng cáo Google AdMob. Dịch vụ này có thể thu thập thông tin cơ bản về hành vi phân phát để hiển thị quảng cáo phù hợp, tuân thủ chính sách của Google Play. Quảng cáo không truy cập vào lịch sử quét màu của bạn."
        },
        {
          heading: "5. Quyền riêng tư trẻ em",
          content: "Vì Color Scan không thu thập bất kỳ thông tin cá nhân nào, ứng dụng hoàn toàn an toàn và tuân thủ các quy chuẩn bảo vệ trẻ em ở mọi độ tuổi."
        },
        {
          heading: "6. Thay đổi chính sách",
          content: "Chúng tôi có thể cập nhật chính sách bảo mật này để phù hợp với những tính năng mới. Các thay đổi có hiệu lực ngay khi được cập nhật lên website."
        },
        {
          heading: "7. Liên hệ",
          content: "Nếu bạn có câu hỏi về cấu trúc dữ liệu hoặc mã nguồn của ứng dụng, hãy liên hệ qua email support@colorscan.com."
        }
      ]
    },
    terms: {
      title: "Điều khoản sử dụng",
      lastUpdated: "Cập nhật lần cuối: Ngày 25 tháng 6 năm 2026",
      introduction: "Bằng việc cài đặt và sử dụng ứng dụng di động Color Scan, bạn đồng ý chịu ràng buộc bởi các Điều khoản dịch vụ này. Vui lòng đọc kỹ trước khi bắt đầu quét màu.",
      sections: [
        {
          heading: "1. Cấp phép bản quyền",
          content: "Chúng tôi cấp cho bạn một giấy phép cá nhân, không độc quyền, có thể hủy bỏ để tải xuống và cài đặt Color Scan trên thiết bị chạy Android cho các nhu cầu sáng tạo cá nhân."
        },
        {
          heading: "2. Trách nhiệm đối với màu sắc đã chọn",
          content: "Bạn chịu hoàn toàn trách nhiệm đối với các mã màu và bảng phối màu lưu trong ứng dụng. Color Scan không chịu trách nhiệm đối với các sai số màu sắc khi in ấn công nghiệp hoặc thi công kỹ thuật, ứng dụng chỉ đóng vai trò hỗ trợ sáng tạo."
        },
        {
          heading: "3. Sở hữu trí tuệ",
          content: "Tất cả các tài nguyên bao gồm logo ứng dụng, mã nguồn, tệp màu sắc colors.json (chứa tên màu tiếng Việt) và giao diện thiết kế đều thuộc bản quyền của đội ngũ phát triển. Nghiêm cấm mọi hành vi dịch ngược hay phân phối lại mã nguồn."
        },
        {
          heading: "4. Quảng cáo và tích hợp AdMob",
          content: "Quảng cáo AdMob hiển thị trong ứng dụng để duy trì dự án. Bạn đồng ý rằng quảng cáo có thể xuất hiện khi thực hiện sao chép hoặc lưu màu và cam kết không sử dụng các bản mod chặn quảng cáo trái phép."
        },
        {
          heading: "5. Miễn trừ bảo đảm",
          content: "ỨNG DỤNG ĐƯỢC CUNG CẤP \"NHƯ HIỆN CÓ\" MÀ KHÔNG CÓ BẤT KỲ BẢO ĐẢM NÀO. CHÚNG TÔI KHÔNG ĐẢM BẢO ĐỘ CHÍNH XÁC MÀU TUYỆT ĐỐI DO SỰ KHÁC BIỆT GIỮA CẢM BIẾN CAMERA, LỚP PHỦ ỐNG KÍNH VÀ ÁNH SÁNG MÔI TRƯỜNG."
        },
        {
          heading: "6. Giới hạn trách nhiệm pháp lý",
          content: "CHÚNG TÔI KHÔNG CHỊU TRÁCH NHIỆM CHO BẤT KỲ THIỆT HẠI, SỰ CỐ ĐIỆN THOẠI HOẶC SAI LỆCH THIẾT KẾ NÀO PHÁT SINH TỪ VIỆC SỬ DỤNG ỨNG DỤNG. MÀU TRÊN MÀN HÌNH CHƯA ĐƯỢC CÂN CHỈNH CÓ THỂ SAI KHÁC VỚI THỰC TẾ."
        },
        {
          heading: "7. Liên hệ",
          content: "Mọi yêu cầu sử dụng thương mại hoặc tích hợp tính năng xin vui lòng liên hệ trực tiếp qua email legal@colorscan.com."
        }
      ]
    }
  }
};
export type Language = "en" | "vi";
