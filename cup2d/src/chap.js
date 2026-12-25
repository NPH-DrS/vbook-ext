function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    doc.select(".entry-content a").forEach(a => {
        let href = a.attr("href");
        if (!href || href.indexOf("http") !== 0) return;
        let lower = href.toLowerCase();
        if (lower.indexOf(".jpg") < 0 && lower.indexOf(".jpeg") < 0 && lower.indexOf(".png") < 0
            && lower.indexOf(".webp") < 0 && lower.indexOf(".gif") < 0) return;
        data.push(href);
    });

    if (data.length === 0) {
        doc.select(".entry-content img").forEach(img => {
            let src = img.attr("data-lazy-src");
            if (!src || src.indexOf("http") !== 0) src = img.attr("src");
            if (!src || src.indexOf("http") !== 0) return;
            src = src.replace("/s320/", "/s2048/");
            data.push(src);
        });
    }

    return Response.success(data);
}