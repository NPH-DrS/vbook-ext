load('config.js');
function execute() {
    let genres = [];
    let targetKeys = [
        "coser+vietnamese",
        "k-model",
        "c-model",
    ];

    let response = fetch(BASE_URL);
    if (response.ok) {
        let doc = response.html();
        doc.select("li").forEach(li => {
            if (li.select("ul.sub-menu").size() !== 1) return;

            let matchedLinks = targetKeys
                .map(key => li.select(`a[href*='${key}']`))
                .filter(els => els.size() === 1);

            if (matchedLinks.length !== 1) return;

            let parentLink = matchedLinks[0].first();
            let parentTitle = parentLink.text().trim();
            let parentHref = parentLink.attr("href");

            if (parentTitle) {
                genres.push({
                    title: `########## ${parentTitle} ##########`,
                    input: parentHref || "",
                    script: "gen.js"
                });
            }

            li.select("ul.sub-menu li a").forEach(sub => {
                let href = sub.attr("href");
                let name = sub.text().trim();
                if (!href || !name) return;
                genres.push({ title: name, input: href, script: "gen.js" });
            });
        });
    }

    return Response.success(genres);
}