function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    // Ảnh được bọc trong <a href="ảnh-full">, lọc theo đuôi ảnh để loại link quảng cáo
    doc.select(".entry-content a").forEach(a => {
        let href = a.attr("href");
        if (!href || href.indexOf("http") !== 0) return;
        let lower = href.toLowerCase();
        if (lower.indexOf(".jpg") < 0 && lower.indexOf(".jpeg") < 0 && lower.indexOf(".png") < 0
            && lower.indexOf(".webp") < 0 && lower.indexOf(".gif") < 0) return;
        data.push(href);
    });

    if (data.length === 0) {
        // Dự phòng: lấy từ ảnh lazy-load
        doc.select(".entry-content img").forEach(img => {
            let src = img.attr("data-lazy-src");
            if (!src || src.indexOf("http") !== 0) src = img.attr("src");
            if (!src || src.indexOf("http") !== 0) return;
            // Nâng độ phân giải ảnh blogger /s320/ -> /s2048/
            src = src.replace("/s320/", "/s2048/");
            data.push(src);
        });
    }

    return Response.success(data);
}