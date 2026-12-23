load('config.js');
function execute() {
    return Response.success([
        {title: "Truyện mới cập nhật", input: BASE_URL + "/truyen-moi-cap-nhat", script: "gen.js"},
        {title: "Truyện mới", input: BASE_URL + "/truyen-tranh-moi", script: "gen.js"},
        {title: "Top Ngày", input: BASE_URL + "/top-ngay", script: "gen.js"},
        {title: "Top Tuần", input: BASE_URL + "/top-tuan", script: "gen.js"},
        {title: "Top Tháng", input: BASE_URL + "/top-thang", script: "gen.js"},
        {title: "Truyện Full", input: BASE_URL + "/truyen-hoan-thanh", script: "gen.js"},
        {title: "Truyện Ngẫu Nhiên", input: BASE_URL + "/truyen-ngau-nhien", script: "gen.js"},
    ]);
}