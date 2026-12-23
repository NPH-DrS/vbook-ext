load('config.js');
// Script dùng chung cho mọi trang danh sách (trang chủ, tag, thể loại...)
// Phân trang WordPress dạng /page/N/
function execute(url, page) {
    if (!page) page = "1";

    // url có thể là đường dẫn tương đối ("", "tag/coser+vietnamese/") hoặc URL tuyệt đối
    let baseUrl = url.indexOf("http") === 0 ? url : BASE_URL + url;
    if (baseUrl.charAt(baseUrl.length - 1) !== "/") baseUrl += "/";

    let currentPage = parseInt(page);
    let requestUrl = baseUrl;
    if (currentPage > 1) {
        requestUrl = baseUrl + "page/" + currentPage + "/";
    }

    let response = fetch(requestUrl);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    doc.select(".gridshow-grid-post").forEach(e => {
        let titleEl = e.select(".gridshow-grid-post-title a").first();
        if (!titleEl) return;
        let name = titleEl.text().trim();
        let link = titleEl.attr("href");
        if (!link) return;

        // Ảnh lazy-load: src là placeholder svg, ảnh thật nằm ở data-lazy-src
        let cover = "";
        let imgEl = e.select(".gridshow-grid-post-thumbnail img").first();
        if (imgEl) {
            cover = imgEl.attr("data-lazy-src");
            if (!cover || cover.indexOf("http") !== 0) cover = imgEl.attr("src");
            if (!cover || cover.indexOf("http") !== 0) cover = "";
        }

        data.push({
            name: name,
            link: link,
            cover: cover,
            host: BASE_URL,
        });
    });

    // Phát hiện trang kế tiếp qua .nav-links (link chứa page/<số>/)
    let next = "";
    let nextPage = (currentPage + 1).toString();
    doc.select(".nav-links a.page-numbers").forEach(a => {
        let href = a.attr("href");
        if (href && href.indexOf("page/" + nextPage + "/") >= 0) {
            next = nextPage;
        }
    });

    return Response.success(data, next);
}