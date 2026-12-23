load('config.js');
function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();

    let author = "cup2d";
    let authorEl = doc.select(".gridshow-entry-meta-single-author a").first();
    if (authorEl && authorEl.text().trim()) author = authorEl.text().trim();

    let genres = [];
    // Tags của album (Booty, Coser, tên coser...)
    doc.select(".gridshow-tags-links a").forEach(a => {
        let href = a.attr("href");
        let name = a.text().trim();
        if (!href || !name) return;
        genres.push({title: name, input: href, script: "gen.js"});
    });
    // Chuyên mục (Vietnamese, Korean...)
    doc.select(".gridshow-entry-meta-single-cats a").forEach(a => {
        let href = a.attr("href");
        let name = a.text().trim();
        if (!href || !name) return;
        genres.push({title: name, input: href, script: "gen.js"});
    });

    // Cover: ảnh đầu tiên của album (ảnh thật nằm ở data-lazy-src)
    let cover = "";
    let imgEl = doc.select(".entry-content img").first();
    if (imgEl) {
        cover = imgEl.attr("data-lazy-src");
        if (!cover || cover.indexOf("http") !== 0) cover = imgEl.attr("src");
        if (!cover || cover.indexOf("http") !== 0) cover = "";
    }

    return Response.success({
        name: doc.select(".entry-title").first().text().trim(),
        cover: cover,
        author: author,
        host: BASE_URL,
        genres: genres,
    });
}