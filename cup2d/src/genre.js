load('config.js');
function execute() {
    let genres = [];

    // Lấy danh sách coser trong mục "Vietnamese" của menu Coser
    try {
        let response = fetch(BASE_URL + "tag/coser+vietnamese/");
        if (response.ok) {
            let doc = response.html();
            doc.select("a[href*='coser+vietnamese']").forEach(a => {
                if (genres.length > 0) return;
                let li = a.parent();
                if (!li) return;
                li.select("ul.sub-menu li a").forEach(sub => {
                    let href = sub.attr("href");
                    let name = sub.text().trim();
                    if (!href || !name) return;
                    genres.push({title: name, input: href, script: "gen.js"});
                });
            });
        }
    } catch (e) {
        genres = [];
    }

    return Response.success(genres);
}