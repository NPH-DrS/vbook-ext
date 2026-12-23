load('config.js');
function execute() {
    let genres = [];

    // Lấy danh sách coser con trong mục "Vietnamese" của menu Coser
    // (menu có trên mọi trang; scrape từ trang chủ để tránh phải fetch URL chứa dấu '+')
    let response = fetch(BASE_URL);
    if (response.ok) {
        let doc = response.html();
        doc.select("li").forEach(li => {
            if (genres.length > 0) return;
            // li "Vietnamese": chứa đúng 1 link coser+vietnamese và chỉ có 1 submenu riêng
            // (loại li "Coser" cha vì nó chứa submenu của tất cả các ethnicity con)
            if (li.select("a[href*='coser+vietnamese']").size() !== 1) return;
            if (li.select("ul.sub-menu").size() !== 1) return;
            li.select("ul.sub-menu li a").forEach(sub => {
                let href = sub.attr("href");
                let name = sub.text().trim();
                if (!href || !name) return;
                genres.push({title: name, input: href, script: "gen.js"});
            });
        });
    }

    return Response.success(genres);
}