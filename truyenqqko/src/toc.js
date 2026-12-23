load('config.js');
function execute(url) {
    let response = fetch(url);
    if (!response.ok) return null;

    let doc = response.html();
    let data = [];

    // Mục lục hiển thị mới nhất trước, đảo lại để cũ nhất trước
    doc.select('.list_chapter .works-chapter-item').forEach(e => {
        let a = e.select('.name-chap a').first();
        if (!a) return;
        data.push({
            name: a.text().trim(),
            url: BASE_URL + a.attr('href'),
            host: BASE_URL,
        });
    });

    data.reverse();
    return Response.success(data);
}