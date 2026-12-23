load('config.js');
function execute(key, page) {
    if (!page) page = "1";

    let currentPage = parseInt(page);
    let requestUrl = BASE_URL;
    if (currentPage > 1) {
        requestUrl = BASE_URL + "page/" + currentPage + "/";
    }

    let response = fetch(requestUrl, {
        method: "GET",
        queries: {
            s: key
        }
    });
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    doc.select(".gridshow-grid-post").forEach(e => {
        let titleEl = e.select(".gridshow-grid-post-title a").first();
        if (!titleEl) return;
        let name = titleEl.text().trim();
        let link = titleEl.attr("href");
        if (!link) return;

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