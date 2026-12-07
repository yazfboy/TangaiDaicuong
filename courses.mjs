const thirtyDayFolder = "Tán đổ người mình thích trong 30 ngày-20261203T065045Z-1-001/Tán đổ người mình thích trong 30 ngày";
const thirtyDayLessonNumbers = ["00", "01", "02-1", "02-2", "03", "04", "05-1", "05-2", "06", "07", "08-1", "08-2", "09", "10"];

const artistFolder = "Trở thành nghệ sĩ tán gái bậc thầy-20261203T065107Z-1-002";
const artistVideoFolders = [
  [artistFolder, [
    "Bài 09 Để thành công hãy tránh xa thói quen xấu này.mp4",
    "Bài 16 Cảm xúc và tình dục của phái đẹp.mp4",
    "Bài 21 Bắt chuyện sáng tạo theo hoàn cảnh.mp4",
    "Bài 25 Tiếp cận khi nàng đi cùng gia đình.mp4",
    "Bài 38 Video lấy số điện thoại Hot girl trong 1 phút.mp4",
  ]],
  [`${artistFolder}/Trở thành nghệ sĩ tán gái bậc thầy`, [
    "Bài 01 Điều gì ở bạn cuốn hút phụ nữ nhất-.mp4",
    "Bài 02 Làm thế nào để có 1 ngoại hình hấp dẫn-.mp4",
    "Bài 03 Làm thế nào để có 1 phong thái hút hồn-.mp4",
    "Bài 04 Đừng mắc những lỗi thời trang này nếu muốn thu hút nàng.mp4",
    "Bài 05 Alpha male - Kiểu đàn ông cuốn hút phụ nữ nhất.mp4",
    "Bài 06 Out of Comfort zone - Bí quyết của sự thành công.mp4",
    "Bài 07 Thu hút nàng bằng năng lượng tích cực.mp4",
    "Bài 08 Mạo hiểm là chiến thắng.mp4",
    "Bài 10 Làm thế nào để vượt qua sự từ chối-.mp4",
    "Bài 11 Phụ nữ có thực sự phức tạp như 1 cuốn từ điển-.mp4",
    "Bài 12 Điều gì khiến nàng chọn bạn trong số hàng tá vệ tinh đang theo đuổi-.mp4",
    "Bài 13 Phân loại nhóm tính cách phụ nữ và chiến lược tiếp cận phù hợp (P1).mp4",
    "Bài 14 Phân loại nhóm tính cách phụ nữ và chiến lược tiếp cận phù hợp (P2).mp4",
    "Bài 15 Phân loại nhóm tính cách phụ nữ và chiến lược tiếp cận phù hợp (P3).mp4",
    "Bài 17 Bắt chuyện gián tiếp (indirect opener).mp4",
    "Bài 18 Bắt chuyện trực tiếp (direct opener).mp4",
    "Bài 19 Bắt chuyện nửa trực tiếp nửa gián tiếp (semi-direct Opener).mp4",
    "Bài 20 Bắt chuyện theo kiếu sốc độc lạ (Crazy Pickup).mp4",
    "Bài 22 Nhận biết môi trường phù hợp với cách tiếp cận.mp4",
    "Bài 23 Tiếp cận nàng trên xe buýt.mp4",
    "Bài 24 Tiếp cận nàng trong quán café.mp4",
    "Bài 26 Tiếp cận khi nàng đi cùng 1 cô bạn thân.mp4",
    "Bài 27 Tiếp cận khi nàng đi cùng 1 nhóm bạn thân.mp4",
    "Bài 28 Tiếp cận khi nàng đi cùng 1 chàng trai khác.mp4",
    "Bài 29 Bước 1- Gây sự chú ý và mở lời.mp4",
    "Bài 30 Bước 2- Phát triển câu chuyện (các chủ đề hấp dẫn nên nói).mp4",
    "Bài 31 Bước 3- Cách Lấy số điện thoại thông tin liên lạc.mp4",
    "Bài 32 Nguyên tắc 03 giây thần thánh.mp4",
    "Bài 33 Time Limit - Giới hạn thời gian hành động.mp4",
    "Bài 34 Hãy là một người lắng nghe tốt và đặt câu hỏi tuyệt vời.mp4",
    "Bài 35 Tránh hỏi nàng những câu hỏi phỏng vấn nhàm chán.mp4",
    "Bài 36 Ngôn ngữ cơ thể - vũ khí quyến rũ tối thượng.mp4",
    "Bài 37 Video tiếp cận Hot girl trong quán cafe.mp4",
    "Bài 39 Video tán gái hài hước- Ngồi xe lăn tán gái.mp4",
  ]],
];

export const videoReleaseTag = "videos-v1";

export function releaseAssetName(lesson) {
  const [, , courseId, lessonId] = lesson.url.split("/");
  return `${courseId}-${lessonId}.mp4`;
}

const artistLessons = artistVideoFolders
  .flatMap(([folder, files]) => files.map((file) => {
    const [, number, name] = /^Bài (\d{2}) (.+)\.mp4$/.exec(file);
    return {
      title: `Bài ${number} · ${name.replace(/-$/, "?")}`,
      url: `/video/nghe-si/bai-${number}`,
      source: `${folder}/${file}`,
    };
  }))
  .sort((first, second) => first.url.localeCompare(second.url));

export const courses = [
  {
    id: "30-ngay",
    title: "Tán đổ người mình thích trong 30 ngày",
    cover: "cover-peach",
    lessons: thirtyDayLessonNumbers.map((number) => ({
      title: `Bài ${number}`,
      url: `/video/30-ngay/bai-${number}`,
      source: `${thirtyDayFolder}/${number}.MP4`,
    })),
  },
  {
    id: "nghe-si",
    title: "Trở thành nghệ sĩ tán gái bậc thầy",
    cover: "cover-lilac",
    lessons: artistLessons,
  },
];
